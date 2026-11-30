import { Injectable, Logger } from '@nestjs/common';
import { Prisma, type DuelQueue } from '@prisma/client';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { SETTING_KEYS, SettingsService } from '../../infra/settings/settings.service';
import { DUEL_BOTS_ENABLED_DEFAULT, DUEL_RULES } from './duel.config';
import {
  botAcceptsInvite,
  botAwake,
  botDue,
  botInviteReplyMs,
  botPick,
  botSkill,
  botWaitMs,
} from './duel-bot.logic';
import { DuelEngineService } from './duel-engine.service';
import { DuelQuestionsService, type DuelScope } from './duel-questions.service';

const tekilIhlal = (err: unknown) =>
  err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002';

/** Davete verilecek cevap; uygulaması `DuelService.respondAsBot`'tadır (çevrimsel bağımlılık olmasın). */
export interface BotInviteDecision {
  invitationId: string;
  botId: string;
  accept: boolean;
}

/**
 * Ev sahibi oyuncu (Doc 59 §14): rakip bulunamayınca devreye giren SUNUCU oyuncusu.
 *
 * İlke: bot motorun gözünde sıradan bir oyuncudur. Maça `engine.create` ile girer, cevabını
 * `engine.answer` ile verir; puan, süre ve kapanış kuralları insanla AYNIDIR. Bot doğru şıkkı
 * bilerek seçer ya da seçmez — bu, soru setini zaten bilen sunucunun kararıdır, istemciye sızmaz.
 * Ayrıştığı yerler başka dosyalardadır: XP yazılmaz ve rozet verilmez (motor), sıralamada görünmez
 * (servis), günlük haktan düşmez (ayar).
 */
@Injectable()
export class DuelBotService {
  private readonly logger = new Logger(DuelBotService.name);
  /** Bu ana kadar sık tur atılır (bot maçta ya da davet bekliyor). Kaçarsa seyrek tur yakalar. */
  private hotUntil = 0;

  constructor(
    private readonly prisma: PrismaService,
    private readonly settings: SettingsService,
    private readonly engine: DuelEngineService,
    private readonly questions: DuelQuestionsService,
  ) {}

  /** Anahtar açık ve botlar uyanık mı? */
  async available(now: Date): Promise<boolean> {
    // Yerel sınama: saat penceresini beklemeden denemek için (canlıda tanımlı değildir).
    if (process.env.DUEL_BOT_ALWAYS_AWAKE !== '1' && !botAwake(now)) return false;
    return this.settings.getBool(SETTING_KEYS.duelBotsEnabled, DUEL_BOTS_ENABLED_DEFAULT);
  }

  isHot(now: Date): boolean {
    return now.getTime() < this.hotUntil;
  }

  private heat(now: Date, ms = 45_000): void {
    this.hotUntil = Math.max(this.hotUntil, now.getTime() + ms);
  }

  /** Davet gönderildi: cevap gecikmesi saniyelerle ölçülür, sık tura geç. */
  noteInvite(now: Date): void {
    this.heat(now, 15_000);
  }

  /**
   * Bekleme süresi dolan adaya boştaki bir botu rakip yapar; maç kimliğini döner. Adayın SON
   * maçındaki bot ve son `repeatWindowMs` içinde oynadığı botlar ona çıkmaz (kesin kural): uygun
   * bot yoksa arama olağan akışında sürer.
   * İnsan eşleşmesiyle aynı kuyruk kilidi altında çalışır: aday bu arada bir insanla eşleştiyse
   * (kuyruk kaydı gitmiştir) hiçbir şey yapmaz. Son kapı yine "kullanıcı başına tek aktif maç" indeksi.
   */
  async tryMatch(q: DuelQueue, now: Date): Promise<string | null> {
    if (now.getTime() - q.enqueuedAt.getTime() < botWaitMs(q.userId, q.enqueuedAt)) return null;
    if (!(await this.available(now))) return null;

    // Boştaki botlar; bu adayla en uzun süredir oynamamış olan önce (hep aynı rakip çıkmasın).
    const adaylar = await this.prisma.$queryRaw<{ user_id: string }[]>(Prisma.sql`
      SELECT b.user_id
      FROM duel_bots b
      JOIN users u ON u.id = b.user_id AND u.deleted_at IS NULL AND u.status = 'active'
      WHERE b.enabled
        AND NOT EXISTS (SELECT 1 FROM duel_participants p WHERE p.user_id = b.user_id AND p.active)
        AND NOT EXISTS (
          SELECT 1 FROM user_blocks k
          WHERE (k.blocker_id = b.user_id AND k.blocked_id = ${q.userId}::uuid)
             OR (k.blocker_id = ${q.userId}::uuid AND k.blocked_id = b.user_id))
        -- art arda değil: adayın son maçında bu bot yok
        AND NOT EXISTS (
          SELECT 1 FROM duel_participants x
          WHERE x.user_id = b.user_id AND x.match_id = (
            SELECT l.match_id FROM duel_participants l
            WHERE l.user_id = ${q.userId}::uuid ORDER BY l.joined_at DESC LIMIT 1))
        -- yakın zamanda değil: pencere içinde bu adayla oynamamış
        AND NOT EXISTS (
          SELECT 1 FROM duel_participants x
          JOIN duel_participants y ON y.match_id = x.match_id AND y.user_id = ${q.userId}::uuid
          WHERE x.user_id = b.user_id AND x.joined_at > ${new Date(now.getTime() - DUEL_RULES.bot.repeatWindowMs)})
      ORDER BY (
        SELECT max(mine.joined_at) FROM duel_participants mine
        JOIN duel_participants theirs ON theirs.match_id = mine.match_id AND theirs.user_id = ${q.userId}::uuid
        WHERE mine.user_id = b.user_id) ASC NULLS FIRST, random()
      LIMIT 3`);
    if (adaylar.length === 0) return null;

    const scope: DuelScope = { kind: q.scopeKind as DuelScope['kind'], id: q.scopeId };
    const sorular = await this.questions.pick(q.moduleId, scope, DUEL_RULES.duel.questionCount);

    for (const { user_id: botId } of adaylar) {
      try {
        const matchId = await this.prisma.$transaction(async (tx) => {
          await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${'duel-queue:' + q.moduleId}))`;
          const hala = await tx.duelQueue.findUnique({ where: { userId: q.userId } });
          if (!hala) return null; // bu arada bir insanla eşleşti ya da aramayı bıraktı
          await tx.user.update({ where: { id: botId }, data: { duelSeenAt: now } });
          const match = await this.engine.create(
            tx,
            {
              kind: 'duel',
              moduleId: q.moduleId,
              scope,
              questions: sorular,
              secondsPerQuestion: DUEL_RULES.duel.secondsPerQuestion,
              maxPlayers: DUEL_RULES.duel.players,
              playerIds: [botId, q.userId],
              startNow: true,
            },
            now,
          );
          return match.id;
        });
        if (!matchId) return null;
        this.heat(now);
        await this.engine.notifyUsers([q.userId], 'matched', { matchId });
        return matchId;
      } catch (err) {
        if (!tekilIhlal(err)) throw err; // bot (ya da aday) bu arada başka maça girdi: sıradaki bot
      }
    }
    return null;
  }

  /**
   * Maçtaki botların sırası gelen cevaplarını verir. Tek sorgu; sonuç boşsa başka sorgu yok.
   * Verilen cevap sayısını döner.
   */
  async playTurns(now: Date): Promise<number> {
    const rows = await this.prisma.$queryRaw<
      {
        match_id: string;
        phase: string;
        idx: number;
        started: Date | null;
        seconds: number;
        bot_id: string;
        skill: number;
        answered: boolean;
        opp_at: Date | null;
        opp_rating: number | null;
      }[]
    >(Prisma.sql`
      SELECT m.id AS match_id, m.phase::text AS phase, m.current_index AS idx,
             m.phase_started_at AS started, m.seconds_per_question AS seconds,
             p.user_id AS bot_id, b.skill,
             EXISTS (SELECT 1 FROM duel_answers a
                     WHERE a.match_id = m.id AND a.index = m.current_index AND a.user_id = p.user_id) AS answered,
             (SELECT min(a.answered_at) FROM duel_answers a
               WHERE a.match_id = m.id AND a.index = m.current_index AND a.user_id <> p.user_id) AS opp_at,
             (SELECT max(COALESCE(s.rating, ${DUEL_RULES.rating.start}))::int FROM duel_participants o
               LEFT JOIN duel_stats s ON s.user_id = o.user_id
               WHERE o.match_id = m.id AND o.user_id <> p.user_id) AS opp_rating
      FROM duel_participants p
      JOIN duel_bots b ON b.user_id = p.user_id
      JOIN duel_matches m ON m.id = p.match_id
      WHERE p.active AND p.left_at IS NULL AND p.kicked_at IS NULL
        AND m.phase IN ('countdown', 'question', 'reveal')`);
    if (rows.length === 0) return 0;
    this.heat(now);

    let verilen = 0;
    for (const r of rows) {
      if (r.phase !== 'question' || r.answered || !r.started) continue;
      const anahtar = { matchId: r.match_id, index: r.idx, botId: r.bot_id, seconds: r.seconds };
      const gecen = now.getTime() - r.started.getTime();
      const rakip = r.opp_at ? r.opp_at.getTime() - r.started.getTime() : null;
      if (!botDue(anahtar, gecen, rakip)) continue;
      try {
        const soru = await this.prisma.duelMatchQuestion.findUnique({
          where: { matchId_index: { matchId: r.match_id, index: r.idx } },
          select: {
            correctOptionId: true,
            version: { select: { options: { select: { id: true } } } },
          },
        });
        if (!soru) continue;
        const sik = botPick(
          anahtar,
          botSkill(r.skill, r.opp_rating),
          soru.correctOptionId,
          soru.version.options.map((o) => o.id),
        );
        await this.engine.answer(r.match_id, r.bot_id, r.idx, sik);
        verilen++;
      } catch (err) {
        // Süre o anda dolmuş ya da soru kapanmış olabilir: maç bozulmaz, sonraki soruda devam.
        this.logger.debug(
          `Bot cevabı atlandı: ${err instanceof Error ? err.message : String(err)}`,
        );
      }
    }
    return verilen;
  }

  /** Uyanık botları çevrimiçi gösterir (en çok 30 sn'de bir yazar). Kapalı/uyurken dokunmaz. */
  async keepOnline(now: Date): Promise<void> {
    if (!(await this.available(now))) return;
    await this.prisma.$executeRaw`
      UPDATE users SET duel_seen_at = ${now}
      WHERE id IN (SELECT user_id FROM duel_bots WHERE enabled)
        AND deleted_at IS NULL
        AND (duel_seen_at IS NULL OR duel_seen_at < ${new Date(now.getTime() - 30_000)})`;
  }

  /**
   * Botlara gelmiş, cevap vakti dolmuş davetler ve kararları. 1'e 1 davet, bot boşta ve uyanıksa
   * kabul edilir; salon daveti ve meşgul/uykudaki bota gelen davet reddedilir. Rövanş (pencere
   * içinde aynı adayla maç) her zaman kabul edilmez: bkz. `botAcceptsInvite`.
   */
  async dueInvites(now: Date): Promise<BotInviteDecision[]> {
    const rows = await this.prisma.$queryRaw<
      {
        id: string;
        bot_id: string;
        created_at: Date;
        room: boolean;
        busy: boolean;
        recent: number;
      }[]
    >(Prisma.sql`
      SELECT i.id, i.to_user_id AS bot_id, i.created_at, (i.match_id IS NOT NULL) AS room,
             EXISTS (SELECT 1 FROM duel_participants p WHERE p.user_id = b.user_id AND p.active) AS busy,
             (SELECT count(*)::int FROM duel_participants x
               JOIN duel_participants y ON y.match_id = x.match_id AND y.user_id = i.from_user_id
               WHERE x.user_id = b.user_id
                 AND x.joined_at > ${new Date(now.getTime() - DUEL_RULES.bot.repeatWindowMs)}) AS recent
      FROM duel_invitations i
      JOIN duel_bots b ON b.user_id = i.to_user_id
      WHERE i.status = 'pending' AND i.expires_at > ${now}`);
    if (rows.length === 0) return [];
    this.heat(now, 15_000);
    const acik = await this.available(now);
    return rows
      .filter((r) => now.getTime() - r.created_at.getTime() >= botInviteReplyMs(r.id))
      .map((r) => ({
        invitationId: r.id,
        botId: r.bot_id,
        accept: acik && !r.room && !r.busy && botAcceptsInvite(r.id, Number(r.recent)),
      }));
  }

  /** Bot maça girdi (davet kabulü): sık tura geç. */
  noteMatch(now: Date): void {
    this.heat(now);
  }
}
