import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { randomBytes } from 'node:crypto';
import { gunBaslangici, haftaBaslangici } from '../../common/gun';
import { publicName } from '../../common/kisi-adi';
import { uygunsuzAd } from '../../common/uygunsuz-ad';
import { PrismaService } from '../../infra/prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { SETTING_KEYS, SettingsService } from '../../infra/settings/settings.service';
import type { AuthenticatedUser } from '../auth/auth.types';
import {
  DUEL_BOT_COUNTS_DAILY_DEFAULT,
  DUEL_ENABLED_DEFAULT,
  DUEL_FREE_DAILY_LIMIT_DEFAULT,
  DUEL_RULES,
  duelAcik,
} from './duel.config';
import { DuelBotService } from './duel-bot.service';
import { DuelEngineService } from './duel-engine.service';
import { DuelQuestionsService, type DuelScope } from './duel-questions.service';
import { codeFromBytes, normalizeCode } from './duel.logic';

/** Tekil indeks ihlalini (yarışı veritabanı kazandı) anlaşılır bir 409'a çevirir. */
function tekilIhlal(err: unknown): boolean {
  return err instanceof Prisma.PrismaClientKnownRequestError && err.code === 'P2002';
}

/**
 * Düello giriş kapıları: merkez ekranı, hızlı eşleşme kuyruğu, kodla özel düello, davet.
 * Maçın kendisi `DuelEngineService`'te yaşar. Yetki (bayrak, premium, günlük hak, kurum)
 * her girişte SUNUCUDA doğrulanır; istemcinin gönderdiği hiçbir hak/puan bilgisine bakılmaz.
 */
@Injectable()
export class DuelService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly settings: SettingsService,
    private readonly engine: DuelEngineService,
    private readonly questions: DuelQuestionsService,
    private readonly notifications: NotificationsService,
    private readonly bots: DuelBotService,
  ) {}

  // ── Yetki ────────────────────────────────────────────────────────────────

  private async assertEnabled(user: AuthenticatedUser): Promise<void> {
    const anahtar = await this.settings.getBool(SETTING_KEYS.duelEnabled, DUEL_ENABLED_DEFAULT);
    if (!duelAcik(anahtar, user.roles)) throw new NotFoundException('Düello henüz açık değil.');
  }

  private async moduleOf(userId: string): Promise<string> {
    const u = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { preferredModuleId: true },
    });
    if (!u?.preferredModuleId) {
      throw new BadRequestException('Düello için önce hedef sınavını seç.');
    }
    return u.preferredModuleId;
  }

  private async daily(user: AuthenticatedUser, now: Date) {
    const limit = user.isPremium
      ? 0
      : await this.settings.getInt(SETTING_KEYS.duelFreeDailyLimit, DUEL_FREE_DAILY_LIMIT_DEFAULT);
    // Ev sahibi oyuncuyla oynanan maç haktan düşmez (ayar kapalıyken): aday bot olduğunu bilmediği
    // rakibe sınırlı hakkını harcamaz.
    const botSayilir = await this.settings.getBool(
      SETTING_KEYS.duelBotCountsDaily,
      DUEL_BOT_COUNTS_DAILY_DEFAULT,
    );
    const used = await this.prisma.duelParticipant.count({
      where: {
        userId: user.id,
        match: {
          startedAt: { gte: gunBaslangici(now) },
          ...(botSayilir ? {} : { participants: { none: { user: { duelBot: { isNot: null } } } } }),
        },
      },
    });
    // limit 0 = sınırsız (premium ya da panelden kapatılmış sınır)
    return { limit, used, remaining: limit === 0 ? null : Math.max(0, limit - used) };
  }

  /** Yeni maça girebilir mi? Modül kimliğini döner. */
  private async assertCanPlay(user: AuthenticatedUser, now: Date): Promise<string> {
    await this.assertEnabled(user);
    const moduleId = await this.moduleOf(user.id);
    const hak = await this.daily(user, now);
    if (hak.remaining === 0) {
      throw new ForbiddenException({
        code: 'duel_daily_limit',
        message: `Bugünkü ${hak.limit} ücretsiz maç hakkın doldu. Premium ile sınırsız oynarsın.`,
      });
    }
    return moduleId;
  }

  private async activeMatchId(userId: string): Promise<string | null> {
    const p = await this.prisma.duelParticipant.findFirst({
      where: { userId, active: true },
      select: { matchId: true },
    });
    return p?.matchId ?? null;
  }

  private parseScope(kind?: string, id?: string | null): DuelScope {
    if (!kind || kind === 'mixed') return { kind: 'mixed', id: null };
    if ((kind === 'course' || kind === 'topic') && id) return { kind, id };
    throw new BadRequestException('Geçersiz konu seçimi.');
  }

  // ── Merkez ───────────────────────────────────────────────────────────────

  /** Düello ana ekranı: hak, istatistik, aktif maç, bekleyen davetler, kurallar. */
  async hub(user: AuthenticatedUser, now: Date = new Date()) {
    await this.assertEnabled(user);
    await this.touch(user.id, now);
    // Önce aktif maç: süresi dolmuşsa burada kapanır, istatistik güncel okunur.
    const matchId = (await this.active(user))?.matchId ?? null;
    const [hak, stats, davetler, ben, istekSayisi] = await Promise.all([
      this.daily(user, now),
      this.prisma.duelStats.findUnique({ where: { userId: user.id } }),
      this.invitations(user.id, now),
      this.prisma.user.findUnique({ where: { id: user.id }, select: { duelDiscoverable: true } }),
      this.prisma.friendship.count({
        where: {
          status: 'pending',
          requestedById: { not: user.id },
          OR: [{ userAId: user.id }, { userBId: user.id }],
        },
      }),
    ]);
    const oynanan = stats ? stats.wins + stats.losses + stats.draws : 0;
    const ligMac = (stats?.duels ?? 0) + (stats?.rooms ?? 0);
    const ligGalibiyet = (stats?.wins ?? 0) + (stats?.roomWins ?? 0);
    return {
      /** Ortak lig kartı: 1'e 1 ve salon birlikte (salonda galibiyet = birincilik). */
      league: {
        rating: stats?.rating ?? DUEL_RULES.rating.start,
        played: ligMac,
        wins: ligGalibiyet,
        winRate: ligMac > 0 ? Math.round((ligGalibiyet / ligMac) * 100) : null,
      },
      daily: { ...hak, isPremium: user.isPremium },
      settings: { discoverable: ben?.duelDiscoverable ?? true },
      friendRequestCount: istekSayisi,
      activeMatchId: matchId,
      invitations: davetler,
      stats: {
        duels: stats?.duels ?? 0,
        wins: stats?.wins ?? 0,
        losses: stats?.losses ?? 0,
        draws: stats?.draws ?? 0,
        winRate: oynanan > 0 ? Math.round(((stats?.wins ?? 0) / oynanan) * 100) : null,
        currentStreak: stats?.currentStreak ?? 0,
        bestStreak: stats?.bestStreak ?? 0,
        rating: stats?.rating ?? DUEL_RULES.rating.start,
        rooms: stats?.rooms ?? 0,
        roomWins: stats?.roomWins ?? 0,
        // Eski istemci alanı: salon puanı artık ortak lig puanıdır.
        roomRating: stats?.rating ?? DUEL_RULES.rating.start,
        correctTotal: stats?.correctTotal ?? 0,
        avgAnswerMs:
          stats && stats.answersTotal > 0
            ? Math.round(Number(stats.answerMsTotal) / stats.answersTotal)
            : null,
        xpEarned: stats?.xpEarned ?? 0,
      },
      rules: {
        duel: DUEL_RULES.duel,
        room: DUEL_RULES.room,
        xp: DUEL_RULES.xp,
        searchTimeoutMs: DUEL_RULES.queue.searchTimeoutMs,
      },
    };
  }

  /**
   * Yeniden bağlanma: süren maçın durumu. Okuma maçı sunucu saatine taşır; kimse bakmazken
   * bitmiş maç burada kapanır ve "aktif maç yok" döner (bayat kayıt oyuncuyu kilitlemez).
   */
  async active(user: AuthenticatedUser) {
    const matchId = await this.activeMatchId(user.id);
    if (!matchId) return null;
    const s = await this.engine.state(matchId, user.id);
    return s.phase === 'finished' || s.phase === 'cancelled' ? null : s;
  }

  // ── Hızlı eşleşme ────────────────────────────────────────────────────────

  /**
   * Kuyruğa girer ya da bekleyen uygun rakiple HEMEN eşleşir.
   *
   * Yarış koşulu: modül başına danışma kilidi (pg_advisory_xact_lock) eşleşme kararını
   * sıraya sokar — iki oyuncu aynı anda başlatırsa biri kuyruğa yazar, öteki onu bulur;
   * üç oyuncu aynı anda gelirse aynı rakip iki maça verilemez. Son kapı, katılımcı
   * tablosundaki "kullanıcı başına tek aktif maç" kısmi tekil indeksidir.
   */
  async enqueue(user: AuthenticatedUser, scopeKind?: string, scopeId?: string | null) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    const scope = this.parseScope(scopeKind, scopeId);
    await this.questions.scopeLabel(moduleId, scope);

    const mevcut = (await this.active(user))?.matchId;
    if (mevcut) return { status: 'matched' as const, matchId: mevcut };

    // Soru seti kilit DIŞINDA seçilir (kilit kısa kalsın); yeterli soru yoksa burada 409 döner.
    const sorular = await this.questions.pick(moduleId, scope, DUEL_RULES.duel.questionCount);
    const stats = await this.prisma.duelStats.findUnique({
      where: { userId: user.id },
      select: { rating: true },
    });
    const rating = stats?.rating ?? DUEL_RULES.rating.start;

    let sonuc: { matchId: string; rakipId: string } | null;
    try {
      sonuc = await this.prisma.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${'duel-queue:' + moduleId}))`;
        await tx.duelQueue.deleteMany({ where: { expiresAt: { lt: now } } });

        const aday = await tx.$queryRaw<{ user_id: string }[]>(Prisma.sql`
          SELECT q.user_id
          FROM duel_queue q
          WHERE q.module_id = ${moduleId}::uuid
            AND q.scope_kind = ${scope.kind}
            AND q.scope_id IS NOT DISTINCT FROM ${scope.id}::uuid
            AND q.user_id <> ${user.id}::uuid
            AND q.expires_at > ${now}
            -- Kuyruğa girdikten sonra sınav değiştiren aday eşleşmez (kayıt anındaki modül yetmez).
            AND EXISTS (
              SELECT 1 FROM users u
              WHERE u.id = q.user_id AND u.preferred_module_id = q.module_id AND u.deleted_at IS NULL)
            AND NOT EXISTS (
              SELECT 1 FROM duel_participants p WHERE p.user_id = q.user_id AND p.active)
            AND NOT EXISTS (
              SELECT 1 FROM user_blocks b
              WHERE (b.blocker_id = q.user_id AND b.blocked_id = ${user.id}::uuid)
                 OR (b.blocker_id = ${user.id}::uuid AND b.blocked_id = q.user_id))
          ORDER BY abs(q.rating - ${rating}), q.enqueued_at
          LIMIT 1`);

        if (aday.length === 0) {
          const expiresAt = new Date(now.getTime() + DUEL_RULES.queue.heartbeatMs * 2);
          await tx.duelQueue.upsert({
            where: { userId: user.id },
            create: {
              userId: user.id,
              moduleId,
              scopeKind: scope.kind,
              scopeId: scope.id,
              rating,
              enqueuedAt: now,
              expiresAt,
            },
            update: {
              moduleId,
              scopeKind: scope.kind,
              scopeId: scope.id,
              rating,
              enqueuedAt: now,
              expiresAt,
            },
          });
          return null;
        }

        const rakipId = aday[0].user_id;
        const match = await this.engine.create(
          tx,
          {
            kind: 'duel',
            moduleId,
            scope,
            questions: sorular,
            secondsPerQuestion: DUEL_RULES.duel.secondsPerQuestion,
            maxPlayers: DUEL_RULES.duel.players,
            playerIds: [rakipId, user.id],
            startNow: true,
          },
          now,
        );
        return { matchId: match.id, rakipId };
      });
    } catch (err) {
      if (tekilIhlal(err)) throw new ConflictException('Zaten başka bir maçtasın.');
      throw err;
    }

    if (!sonuc) {
      return {
        status: 'searching' as const,
        since: now.toISOString(),
        timeoutAt: new Date(now.getTime() + DUEL_RULES.queue.searchTimeoutMs).toISOString(),
      };
    }
    await this.engine.notifyUsers([sonuc.rakipId, user.id], 'matched', { matchId: sonuc.matchId });
    return { status: 'matched' as const, matchId: sonuc.matchId };
  }

  /** Arama ekranının yoklaması: kaydı canlı tutar; eşleştiyse maçı, süre dolduysa bunu söyler. */
  async queueStatus(user: AuthenticatedUser) {
    const now = new Date();
    const matchId = (await this.active(user))?.matchId;
    if (matchId) return { status: 'matched' as const, matchId };
    const q = await this.prisma.duelQueue.findUnique({ where: { userId: user.id } });
    if (!q) return { status: 'idle' as const };
    const timeoutAt = new Date(q.enqueuedAt.getTime() + DUEL_RULES.queue.searchTimeoutMs);
    if (now >= timeoutAt) {
      await this.prisma.duelQueue.deleteMany({ where: { userId: user.id } });
      return { status: 'timeout' as const };
    }
    await this.prisma.duelQueue.updateMany({
      where: { userId: user.id },
      data: { expiresAt: new Date(now.getTime() + DUEL_RULES.queue.heartbeatMs * 2) },
    });
    // İnsan rakip çıkmadı: bekleme eşiği dolduysa ev sahibi oyuncu devreye girer (Doc 59 §14).
    // Bot yolu bozulursa arama olağan akışında sürer; aday bunu görmez.
    const botMac = await this.bots.tryMatch(q, now).catch(() => null);
    if (botMac) return { status: 'matched' as const, matchId: botMac };
    return {
      status: 'searching' as const,
      since: q.enqueuedAt.toISOString(),
      timeoutAt: timeoutAt.toISOString(),
    };
  }

  async cancelQueue(user: AuthenticatedUser) {
    await this.prisma.duelQueue.deleteMany({ where: { userId: user.id } });
    return { status: 'idle' as const };
  }

  // ── Kodla özel düello ────────────────────────────────────────────────────

  async createWithCode(user: AuthenticatedUser, scopeKind?: string, scopeId?: string | null) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    const scope = this.parseScope(scopeKind, scopeId);
    await this.questions.scopeLabel(moduleId, scope);
    const sorular = await this.questions.pick(moduleId, scope, DUEL_RULES.duel.questionCount);

    for (let deneme = 0; deneme < 4; deneme++) {
      const code = codeFromBytes(randomBytes(DUEL_RULES.code.length));
      try {
        const match = await this.prisma.$transaction((tx) =>
          this.engine.create(
            tx,
            {
              kind: 'duel',
              moduleId,
              scope,
              questions: sorular,
              secondsPerQuestion: DUEL_RULES.duel.secondsPerQuestion,
              maxPlayers: DUEL_RULES.duel.players,
              playerIds: [user.id],
              hostId: user.id,
              code,
              codeExpiresAt: new Date(now.getTime() + DUEL_RULES.code.ttlMs),
              startNow: false,
            },
            now,
          ),
        );
        return this.engine.state(match.id, user.id);
      } catch (err) {
        if (!tekilIhlal(err)) throw err;
        // kod çakışması ise yeniden dene; aktif maç ihlaliyse kullanıcıya söyle
        if (await this.activeMatchId(user.id)) {
          throw new ConflictException('Zaten başka bir maçtasın.');
        }
      }
    }
    throw new ConflictException('Kod üretilemedi, tekrar dene.');
  }

  /** Yanlış, süresi dolmuş ve kullanılmış kod AYNI cevabı alır (kod yoklamasına ipucu verilmez). */
  async joinWithCode(user: AuthenticatedUser, raw: string) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    const code = normalizeCode(raw);
    const match =
      code.length === DUEL_RULES.code.length
        ? await this.prisma.duelMatch.findFirst({
            where: { code, phase: 'lobby', codeExpiresAt: { gt: now } },
            select: { id: true },
          })
        : null;
    if (!match) throw new NotFoundException('Kod geçersiz ya da süresi dolmuş.');
    try {
      return await this.engine.join(match.id, user.id, moduleId);
    } catch (err) {
      if (tekilIhlal(err)) throw new ConflictException('Zaten başka bir maçtasın.');
      throw err;
    }
  }

  // ── Davet ────────────────────────────────────────────────────────────────

  private async invitations(userId: string, now: Date) {
    const rows = await this.prisma.duelInvitation.findMany({
      where: {
        status: 'pending',
        expiresAt: { gt: now },
        OR: [{ toUserId: userId }, { fromUserId: userId }],
      },
      orderBy: { createdAt: 'desc' },
      include: {
        from: { select: { displayName: true, avatarUrl: true } },
        to: { select: { displayName: true, avatarUrl: true } },
      },
    });
    const gorunum = (r: (typeof rows)[number], gelen: boolean) => ({
      id: r.id,
      userId: gelen ? r.fromUserId : r.toUserId,
      name: publicName((gelen ? r.from : r.to).displayName),
      avatarUrl: (gelen ? r.from : r.to).avatarUrl,
      scope: { kind: r.scopeKind, id: r.scopeId },
      /** Doluysa salon davetidir: kabul edince o salonun bekleme odasına girilir. */
      roomId: r.matchId,
      expiresAt: r.expiresAt.toISOString(),
    });
    return {
      incoming: rows.filter((r) => r.toUserId === userId).map((r) => gorunum(r, true)),
      outgoing: rows.filter((r) => r.fromUserId === userId).map((r) => gorunum(r, false)),
    };
  }

  async listInvitations(user: AuthenticatedUser) {
    await this.assertEnabled(user);
    return this.invitations(user.id, new Date());
  }

  /** 1'e 1 düello daveti. Tekrarlı davet veritabanında reddedilir (çift başına tek bekleyen). */
  async invite(
    user: AuthenticatedUser,
    toUserId: string,
    scopeKind?: string,
    scopeId?: string | null,
  ) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    if (toUserId === user.id) throw new BadRequestException('Kendine davet gönderemezsin.');
    const scope = this.parseScope(scopeKind, scopeId);
    await this.questions.scopeLabel(moduleId, scope);

    const hedef = await this.prisma.user.findFirst({
      where: { id: toUserId, deletedAt: null, status: 'active' },
      select: { preferredModuleId: true, duelSeenAt: true, duelBot: { select: { enabled: true } } },
    });
    // Engel, başka sınav, düellosu olmayan sürüm ve olmayan kullanıcı aynı cevabı alır.
    const ulasilamaz = new ForbiddenException('Bu kişiye şu an davet gönderilemiyor.');
    // Ev sahibi oyuncu sınava bağlı değildir: her sınavın adayı davet edebilir.
    const bot = hedef?.duelBot?.enabled === true;
    if (!hedef || (!bot && hedef.preferredModuleId !== moduleId) || !hedef.duelSeenAt)
      throw ulasilamaz;
    const cevrimici = hedef.duelSeenAt >= this.onlineSince(now);
    if (await this.engine.blocked(this.prisma, user.id, toUserId)) throw ulasilamaz;

    // Süresi geçmiş bekleyenler kapanır ki tekil indeks yeni davete yer açsın.
    await this.prisma.duelInvitation.updateMany({
      where: { status: 'pending', expiresAt: { lte: now }, fromUserId: user.id },
      data: { status: 'expired' },
    });
    const sonDakika = await this.prisma.duelInvitation.count({
      where: { fromUserId: user.id, createdAt: { gte: new Date(now.getTime() - 60_000) } },
    });
    if (sonDakika >= 6) throw new ConflictException('Çok fazla davet gönderdin. Biraz bekle.');

    let davet;
    try {
      davet = await this.prisma.duelInvitation.create({
        data: {
          fromUserId: user.id,
          toUserId,
          scopeKind: scope.kind,
          scopeId: scope.id,
          expiresAt: new Date(
            now.getTime() + (cevrimici ? DUEL_RULES.invite.ttlMs : DUEL_RULES.invite.offlineTtlMs),
          ),
        },
      });
    } catch (err) {
      if (tekilIhlal(err)) throw new ConflictException('Bu kişiye bekleyen bir davetin var.');
      throw err;
    }
    if (bot) {
      this.bots.noteInvite(now); // cevabı zamanlayıcı verir; bildirim gönderilmez
    } else {
      await this.engine.notifyUsers([toUserId], 'invite', { invitationId: davet.id });
      if (!cevrimici) await this.invitePush(user.id, toUserId, davet.id, false);
    }
    return { id: davet.id, expiresAt: davet.expiresAt.toISOString() };
  }

  /** Daveti kabul et / reddet. Kabulde maç iki oyuncuyla geri sayımda kurulur. */
  async respond(user: AuthenticatedUser, invitationId: string, accept: boolean) {
    const now = new Date();
    const on = await this.prisma.duelInvitation.findUnique({ where: { id: invitationId } });
    if (!on || on.toUserId !== user.id) throw new NotFoundException('Davet bulunamadı.');

    if (!accept) {
      await this.prisma.duelInvitation.updateMany({
        where: { id: invitationId, status: 'pending' },
        data: { status: 'declined', respondedAt: now },
      });
      await this.engine.notifyUsers([on.fromUserId], 'invite_declined', { invitationId });
      return { status: 'declined' as const };
    }

    if (on.matchId) return this.respondRoomInvite(user, on.id, on.matchId, on.fromUserId, now);

    const moduleId = await this.assertCanPlay(user, now);
    // Sınav KABUL anında yeniden karşılaştırılır: davet ile kabul arasında biri sınav değiştirmiş olabilir.
    const gonderen = await this.prisma.user.findFirst({
      where: { id: on.fromUserId, deletedAt: null, status: 'active' },
      select: { preferredModuleId: true },
    });
    if (gonderen?.preferredModuleId !== moduleId) {
      await this.prisma.duelInvitation.updateMany({
        where: { id: invitationId, status: 'pending' },
        data: { status: 'cancelled', respondedAt: now },
      });
      await this.engine.notifyUsers([on.fromUserId], 'invite_cancelled', { invitationId });
      throw new ConflictException(
        'Bu davet artık geçerli değil: düello yalnız aynı sınava hazırlanan adaylar arasında oynanır.',
      );
    }
    return this.acceptDuel(on, user.id, moduleId, now);
  }

  /**
   * Ev sahibi oyuncunun davet cevabı (Doc 59 §14); zamanlayıcı çağırır. Bot sınava bağlı
   * olmadığından maç daveti GÖNDERENİN sınavında kurulur; hak ve bayrak denetimi bota uygulanmaz.
   */
  async respondAsBot(botId: string, invitationId: string, accept: boolean) {
    const now = new Date();
    const on = await this.prisma.duelInvitation.findUnique({ where: { id: invitationId } });
    if (!on || on.toUserId !== botId) throw new NotFoundException('Davet bulunamadı.');
    const gonderen = accept
      ? await this.prisma.user.findFirst({
          where: { id: on.fromUserId, deletedAt: null, status: 'active' },
          select: { preferredModuleId: true },
        })
      : null;
    if (!accept || on.matchId || !gonderen?.preferredModuleId) {
      await this.prisma.duelInvitation.updateMany({
        where: { id: invitationId, status: 'pending' },
        data: { status: 'declined', respondedAt: now },
      });
      await this.engine.notifyUsers([on.fromUserId], 'invite_declined', { invitationId });
      return { status: 'declined' as const };
    }
    await this.prisma.user.update({ where: { id: botId }, data: { duelSeenAt: now } });
    return this.acceptDuel(on, botId, gonderen.preferredModuleId, now);
  }

  /** 1'e 1 davetin kabulü: maç iki oyuncuyla geri sayımda kurulur. Yetki ÇAĞIRANDA denetlenir. */
  private async acceptDuel(
    on: { id: string; fromUserId: string; scopeKind: string; scopeId: string | null },
    accepterId: string,
    moduleId: string,
    now: Date,
  ) {
    const scope = this.parseScope(on.scopeKind, on.scopeId);
    const sorular = await this.questions.pick(moduleId, scope, DUEL_RULES.duel.questionCount);

    let matchId: string;
    try {
      matchId = await this.prisma.$transaction(async (tx) => {
        // Satır kilidi: aynı davete iki "kabul" isteği sıraya girer, ikincisi pending bulamaz.
        const kilitli = await tx.$queryRaw<{ status: string; expires_at: Date }[]>`
          SELECT status::text, expires_at FROM duel_invitations
          WHERE id = ${on.id}::uuid FOR UPDATE`;
        if (kilitli[0]?.status !== 'pending')
          throw new ConflictException('Bu davet artık geçerli değil.');
        if (kilitli[0].expires_at <= now) {
          await tx.duelInvitation.update({
            where: { id: on.id },
            data: { status: 'expired' },
          });
          return '';
        }
        const match = await this.engine.create(
          tx,
          {
            kind: 'duel',
            moduleId,
            scope,
            questions: sorular,
            secondsPerQuestion: DUEL_RULES.duel.secondsPerQuestion,
            maxPlayers: DUEL_RULES.duel.players,
            playerIds: [on.fromUserId, accepterId],
            startNow: true,
          },
          now,
        );
        await tx.duelInvitation.update({
          where: { id: on.id },
          data: { status: 'accepted', respondedAt: now, matchId: match.id },
        });
        return match.id;
      });
    } catch (err) {
      if (tekilIhlal(err)) {
        throw new ConflictException(
          'İkinizden biri şu an başka bir maçta. Biraz sonra tekrar dene.',
        );
      }
      throw err;
    }
    if (!matchId) throw new ConflictException('Davetin süresi doldu.');
    await this.engine.notifyUsers([on.fromUserId, accepterId], 'matched', {
      matchId,
      invitationId: on.id,
    });
    return { status: 'accepted' as const, matchId };
  }

  async cancelInvitation(user: AuthenticatedUser, invitationId: string) {
    const r = await this.prisma.duelInvitation.updateMany({
      where: { id: invitationId, fromUserId: user.id, status: 'pending' },
      data: { status: 'cancelled', respondedAt: new Date() },
    });
    if (r.count > 0) {
      const d = await this.prisma.duelInvitation.findUnique({
        where: { id: invitationId },
        select: { toUserId: true },
      });
      if (d) await this.engine.notifyUsers([d.toUserId], 'invite_cancelled', { invitationId });
    }
    return { cancelled: r.count > 0 };
  }

  // ── Salon ────────────────────────────────────────────────────────────────

  private roomOptions(dto: {
    questionCount?: number;
    secondsPerQuestion?: number;
    maxPlayers?: number;
  }) {
    const r = DUEL_RULES.room;
    const questionCount = dto.questionCount ?? r.quick.questionCount;
    const secondsPerQuestion = dto.secondsPerQuestion ?? r.quick.secondsPerQuestion;
    const maxPlayers = dto.maxPlayers ?? r.maxPlayers;
    if (!(r.questionCounts as readonly number[]).includes(questionCount)) {
      throw new BadRequestException(`Soru sayısı ${r.questionCounts.join(', ')} olabilir.`);
    }
    if (!(r.secondsOptions as readonly number[]).includes(secondsPerQuestion)) {
      throw new BadRequestException(`Süre ${r.secondsOptions.join(', ')} saniye olabilir.`);
    }
    if (!Number.isInteger(maxPlayers) || maxPlayers < r.minPlayers || maxPlayers > r.maxPlayers) {
      throw new BadRequestException(`Oyuncu sınırı ${r.minPlayers}–${r.maxPlayers} olabilir.`);
    }
    return { questionCount, secondsPerQuestion, maxPlayers };
  }

  private roomName(raw?: string): string {
    const ad = (raw ?? '').replace(/\s+/g, ' ').trim();
    if (ad.length < 3 || ad.length > 24)
      throw new BadRequestException('Salon adı 3–24 karakter olmalı.');
    if (uygunsuzAd(ad))
      throw new BadRequestException('Bu salon adı kullanılamıyor. Başka bir ad dene.');
    return ad;
  }

  /** Lobi kurar ve tekil davet kodu atar (çakışırsa yeniden dener). */
  private async createLobby(
    userId: string,
    now: Date,
    build: (code: string, codeExpiresAt: Date) => Parameters<DuelEngineService['create']>[1],
    ttlMs: number,
  ): Promise<string> {
    for (let deneme = 0; deneme < 4; deneme++) {
      const code = codeFromBytes(randomBytes(DUEL_RULES.code.length));
      try {
        const match = await this.prisma.$transaction((tx) =>
          this.engine.create(tx, build(code, new Date(now.getTime() + ttlMs)), now),
        );
        return match.id;
      } catch (err) {
        if (!tekilIhlal(err)) throw err;
        if (await this.activeMatchId(userId))
          throw new ConflictException('Zaten başka bir maçtasın.');
      }
    }
    throw new ConflictException('Kod üretilemedi, tekrar dene.');
  }

  /** Salon kur, başkan ol. Kod herkese açık salonda da üretilir (paylaşmak için). */
  async createRoom(
    user: AuthenticatedUser,
    dto: {
      name?: string;
      isPublic?: boolean;
      scopeKind?: string;
      scopeId?: string | null;
      questionCount?: number;
      secondsPerQuestion?: number;
      maxPlayers?: number;
    },
  ) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    const name = this.roomName(dto.name);
    const opt = this.roomOptions(dto);
    const scope = this.parseScope(dto.scopeKind, dto.scopeId);
    await this.questions.scopeLabel(moduleId, scope);
    const sorular = await this.questions.pick(
      moduleId,
      scope,
      opt.questionCount,
      opt.secondsPerQuestion,
    );
    const matchId = await this.createLobby(
      user.id,
      now,
      (code, codeExpiresAt) => ({
        kind: 'room',
        moduleId,
        scope,
        questions: sorular,
        secondsPerQuestion: opt.secondsPerQuestion,
        maxPlayers: opt.maxPlayers,
        playerIds: [user.id],
        hostId: user.id,
        name,
        isPublic: dto.isPublic ?? true,
        code,
        codeExpiresAt,
        startNow: false,
      }),
      DUEL_RULES.lobbyTtlMs,
    );
    return this.engine.state(matchId, user.id);
  }

  async updateRoom(
    user: AuthenticatedUser,
    matchId: string,
    dto: {
      name?: string;
      isPublic?: boolean;
      scopeKind?: string;
      scopeId?: string | null;
      questionCount?: number;
      secondsPerQuestion?: number;
      maxPlayers?: number;
    },
  ) {
    const moduleId = await this.moduleOf(user.id);
    const opt = this.roomOptions(dto);
    const scope = this.parseScope(dto.scopeKind, dto.scopeId);
    await this.questions.scopeLabel(moduleId, scope);
    const sorular = await this.questions.pick(
      moduleId,
      scope,
      opt.questionCount,
      opt.secondsPerQuestion,
    );
    await this.engine.reconfigure(matchId, user.id, {
      name: dto.name == null ? undefined : this.roomName(dto.name),
      isPublic: dto.isPublic,
      scope,
      secondsPerQuestion: opt.secondsPerQuestion,
      maxPlayers: opt.maxPlayers,
      questions: sorular,
    });
    return this.engine.state(matchId, user.id);
  }

  private async openRoomRows(moduleId: string, quickOnly: boolean) {
    const rows = await this.prisma.duelMatch.findMany({
      where: {
        kind: 'room',
        phase: 'lobby',
        isPublic: true,
        moduleId,
        ...(quickOnly ? { name: null } : {}),
      },
      orderBy: { createdAt: 'asc' },
      take: 30,
      select: {
        id: true,
        name: true,
        hostId: true,
        scopeKind: true,
        scopeId: true,
        questionCount: true,
        secondsPerQuestion: true,
        maxPlayers: true,
        _count: { select: { participants: { where: { leftAt: null, kickedAt: null } } } },
      },
    });
    return rows
      .map((r) => ({ ...r, players: r._count.participants }))
      .filter((r) => r.players > 0 && r.players < r.maxPlayers);
  }

  /** Kurumumdaki katılıma açık salonlar (dolu olanlar listelenmez). */
  async openRooms(user: AuthenticatedUser) {
    await this.assertEnabled(user);
    const moduleId = await this.moduleOf(user.id);
    const rows = await this.openRoomRows(moduleId, false);
    const dersIds = rows
      .filter((r) => r.scopeKind === 'course' && r.scopeId)
      .map((r) => r.scopeId!);
    const konuIds = rows.filter((r) => r.scopeKind === 'topic' && r.scopeId).map((r) => r.scopeId!);
    const [dersler, konular] = await Promise.all([
      this.prisma.course.findMany({
        where: { id: { in: dersIds } },
        select: { id: true, name: true },
      }),
      this.prisma.topic.findMany({
        where: { id: { in: konuIds } },
        select: { id: true, name: true },
      }),
    ]);
    const ad = new Map([...dersler, ...konular].map((x) => [x.id, x.name]));
    return rows.map((r) => ({
      matchId: r.id,
      name: r.name ?? 'Hızlı salon',
      players: r.players,
      maxPlayers: r.maxPlayers,
      scopeLabel: r.scopeId ? (ad.get(r.scopeId) ?? 'Karışık') : 'Karışık',
      questionCount: r.questionCount,
      secondsPerQuestion: r.secondsPerQuestion,
    }));
  }

  private async joinGuarded(user: AuthenticatedUser, matchId: string, moduleId: string) {
    try {
      return await this.engine.join(matchId, user.id, moduleId);
    } catch (err) {
      if (tekilIhlal(err)) throw new ConflictException('Zaten başka bir maçtasın.');
      throw err;
    }
  }

  async joinRoom(user: AuthenticatedUser, matchId: string) {
    const moduleId = await this.assertCanPlay(user, new Date());
    const m = await this.prisma.duelMatch.findUnique({
      where: { id: matchId },
      select: { kind: true, isPublic: true },
    });
    // Özel salona listeden girilmez: kod ya da davet gerekir.
    if (!m || m.kind !== 'room' || !m.isPublic) throw new NotFoundException('Salon bulunamadı.');
    return this.joinGuarded(user, matchId, moduleId);
  }

  /**
   * Hızlı salon: en dolu açık hızlı salona girer; yoksa yenisini açar. "Yoksa aç" kararı modül
   * başına danışma kilidi altındadır — aynı anda gelen iki oyuncu iki ayrı boş salon açmaz.
   */
  async quickRoom(user: AuthenticatedUser) {
    const now = new Date();
    const moduleId = await this.assertCanPlay(user, now);
    const mevcut = await this.active(user);
    if (mevcut) return mevcut;
    const q = DUEL_RULES.room.quick;
    const scope: DuelScope = { kind: 'mixed', id: null };
    const sorular = await this.questions.pick(
      moduleId,
      scope,
      q.questionCount,
      q.secondsPerQuestion,
    );

    for (let tur = 0; tur < 3; tur++) {
      const adaylar = (await this.openRoomRows(moduleId, true)).sort(
        (a, b) => b.players - a.players,
      );
      for (const a of adaylar) {
        if (a.hostId && (await this.engine.blocked(this.prisma, user.id, a.hostId))) continue;
        try {
          return await this.joinGuarded(user, a.id, moduleId);
        } catch (err) {
          // dolmuş ya da başlamış: sıradaki adaya geç
          if (!(err instanceof ConflictException) || /başka bir maçtasın/.test(err.message))
            throw err;
        }
      }
      const code = codeFromBytes(randomBytes(DUEL_RULES.code.length));
      try {
        const yeni = await this.prisma.$transaction(async (tx) => {
          await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtext(${'duel-room:' + moduleId}))`;
          const acik = await tx.duelMatch.count({
            where: { kind: 'room', phase: 'lobby', isPublic: true, moduleId, name: null },
          });
          if (acik > 0) return null; // biri az önce açtı: bir tur daha katılmayı dene
          return this.engine.create(
            tx,
            {
              kind: 'room',
              moduleId,
              scope,
              questions: sorular,
              secondsPerQuestion: q.secondsPerQuestion,
              maxPlayers: q.maxPlayers,
              playerIds: [user.id],
              hostId: user.id,
              isPublic: true,
              code,
              codeExpiresAt: new Date(now.getTime() + DUEL_RULES.lobbyTtlMs),
              startNow: false,
            },
            now,
          );
        });
        if (yeni) return this.engine.state(yeni.id, user.id);
      } catch (err) {
        if (!tekilIhlal(err)) throw err;
        if (await this.activeMatchId(user.id))
          throw new ConflictException('Zaten başka bir maçtasın.');
      }
    }
    throw new ConflictException('Uygun salon bulunamadı, tekrar dene.');
  }

  async ready(user: AuthenticatedUser, matchId: string, ready: boolean) {
    await this.engine.setReady(matchId, user.id, ready);
    return this.engine.state(matchId, user.id);
  }

  async start(user: AuthenticatedUser, matchId: string) {
    await this.engine.start(matchId, user.id);
    return this.engine.state(matchId, user.id);
  }

  async kick(user: AuthenticatedUser, matchId: string, targetId: string) {
    await this.engine.kick(matchId, user.id, targetId);
    return this.engine.state(matchId, user.id);
  }

  /** Salona davet: yalnız o salonun içindeki oyuncu, lobi açıkken gönderebilir. */
  async inviteToRoom(user: AuthenticatedUser, matchId: string, toUserId: string) {
    const now = new Date();
    await this.assertEnabled(user);
    if (toUserId === user.id) throw new BadRequestException('Kendine davet gönderemezsin.');
    const [match, ben, hedef] = await Promise.all([
      this.prisma.duelMatch.findUnique({ where: { id: matchId } }),
      this.prisma.duelParticipant.findUnique({
        where: { matchId_userId: { matchId, userId: user.id } },
      }),
      this.prisma.user.findFirst({
        where: { id: toUserId, deletedAt: null, status: 'active' },
        select: { preferredModuleId: true, duelSeenAt: true },
      }),
    ]);
    if (!match || match.kind !== 'room' || match.phase !== 'lobby') {
      throw new ConflictException('Bu salon artık davete açık değil.');
    }
    if (!ben || ben.leftAt || ben.kickedAt) throw new ForbiddenException('Bu salonda değilsin.');
    const ulasilamaz = new ForbiddenException('Bu kişiye şu an davet gönderilemiyor.');
    if (!hedef || hedef.preferredModuleId !== match.moduleId || !hedef.duelSeenAt) throw ulasilamaz;
    const cevrimici = hedef.duelSeenAt >= this.onlineSince(now);
    if (await this.engine.blocked(this.prisma, user.id, toUserId)) throw ulasilamaz;
    await this.prisma.duelInvitation.updateMany({
      where: { status: 'pending', expiresAt: { lte: now }, fromUserId: user.id },
      data: { status: 'expired' },
    });
    const sonDakika = await this.prisma.duelInvitation.count({
      where: { fromUserId: user.id, createdAt: { gte: new Date(now.getTime() - 60_000) } },
    });
    if (sonDakika >= 10) throw new ConflictException('Çok fazla davet gönderdin. Biraz bekle.');
    try {
      const d = await this.prisma.duelInvitation.create({
        data: {
          fromUserId: user.id,
          toUserId,
          matchId,
          scopeKind: match.scopeKind,
          scopeId: match.scopeId,
          expiresAt: new Date(
            now.getTime() +
              (cevrimici ? DUEL_RULES.invite.ttlMs * 2 : DUEL_RULES.invite.offlineTtlMs),
          ),
        },
      });
      await this.engine.notifyUsers([toUserId], 'invite', { invitationId: d.id, roomId: matchId });
      if (!cevrimici) await this.invitePush(user.id, toUserId, d.id, true);
      return { id: d.id, expiresAt: d.expiresAt.toISOString() };
    } catch (err) {
      if (tekilIhlal(err)) throw new ConflictException('Bu kişiye bekleyen bir davetin var.');
      throw err;
    }
  }

  private async respondRoomInvite(
    user: AuthenticatedUser,
    invitationId: string,
    matchId: string,
    fromUserId: string,
    now: Date,
  ) {
    const moduleId = await this.assertCanPlay(user, now);
    const kapandi = await this.prisma.duelInvitation.updateMany({
      where: { id: invitationId, status: 'pending', expiresAt: { gt: now } },
      data: { status: 'accepted', respondedAt: now },
    });
    if (kapandi.count === 0) throw new ConflictException('Bu davet artık geçerli değil.');
    try {
      await this.joinGuarded(user, matchId, moduleId);
    } catch (err) {
      // salon dolmuş/başlamış: davet yanmış sayılmasın diye geri açılmaz, kullanıcıya nedeni söylenir
      await this.prisma.duelInvitation.update({
        where: { id: invitationId },
        data: { status: 'expired' },
      });
      throw err;
    }
    await this.engine.notifyUsers([fromUserId], 'invite_accepted', { invitationId, matchId });
    return { status: 'accepted' as const, matchId };
  }

  // ── Oyuncular: arama, çevrimiçi, engel ───────────────────────────────────

  /** Çevrimiçi sayılma penceresi: merkez ekranı açıkken istemci yarım dakikada bir yoklar. */
  /** Düello ekranı çağrıları "buradayım" sinyalidir; en çok 30 sn'de bir yazılır. */
  private async touch(userId: string, now: Date) {
    await this.prisma.user.updateMany({
      where: {
        id: userId,
        OR: [{ duelSeenAt: null }, { duelSeenAt: { lt: new Date(now.getTime() - 30_000) } }],
      },
      data: { duelSeenAt: now },
    });
  }

  private onlineSince(now: Date): Date {
    return new Date(now.getTime() - DUEL_RULES.onlineMs);
  }

  /** Kabul edilmiş arkadaşlarımın kimlikleri. */
  private async friendIds(userId: string): Promise<string[]> {
    const rows = await this.prisma.friendship.findMany({
      where: { status: 'accepted', OR: [{ userAId: userId }, { userBId: userId }] },
      select: { userAId: true, userBId: true },
    });
    return rows.map((r) => (r.userAId === userId ? r.userBId : r.userAId));
  }

  /**
   * Aynı kurumdan oyuncular: `q` verilirse ada göre arama, verilmezse şu an çevrimiçi olanlar.
   * Engellediğim ve beni engelleyenler hiç görünmez. Ad kısaltılmış haliyle döner.
   */
  async players(user: AuthenticatedUser, q?: string) {
    await this.assertEnabled(user);
    const now = new Date();
    const moduleId = await this.moduleOf(user.id);
    await this.touch(user.id, now);
    const ara = (q ?? '').trim();
    if (ara && ara.length < 2) return { items: [], onlineCount: 0 };
    const esik = this.onlineSince(now);
    const arkadaslar = await this.friendIds(user.id);
    const where: Prisma.UserWhereInput = {
      id: { not: user.id },
      deletedAt: null,
      status: 'active',
      // Düello ekranını hiç açmamış kullanıcı (eski sürüm) listelenmez: daveti göremez.
      duelSeenAt: { not: null },
      AND: [
        // Aynı sınavın adayları; ev sahibi oyuncu sınava bağlı değildir (Doc 59 §14).
        { OR: [{ preferredModuleId: moduleId }, { duelBot: { enabled: true } }] },
        // "Bulunabileyim" kapalıysa yalnız arkadaşları görür.
        { OR: [{ duelDiscoverable: true }, { id: { in: arkadaslar } }] },
      ],
      blocksGiven: { none: { blockedId: user.id } },
      blocksReceived: { none: { blockerId: user.id } },
    };
    const [rows, onlineCount] = await Promise.all([
      this.prisma.user.findMany({
        where: ara
          ? { ...where, displayName: { contains: ara, mode: 'insensitive' } }
          : { ...where, duelSeenAt: { gte: esik } },
        orderBy: [{ duelSeenAt: { sort: 'desc', nulls: 'last' } }],
        take: ara ? 20 : 30,
        select: {
          id: true,
          displayName: true,
          avatarUrl: true,
          duelSeenAt: true,
          duelStats: { select: { rating: true, wins: true, losses: true, draws: true } },
          duelParticipations: { where: { active: true }, select: { matchId: true }, take: 1 },
        },
      }),
      this.prisma.user.count({ where: { ...where, duelSeenAt: { gte: esik } } }),
    ]);
    const [bekleyenDavet, istekler] = await Promise.all([
      this.prisma.duelInvitation.findMany({
        where: { fromUserId: user.id, status: 'pending', expiresAt: { gt: now } },
        select: { toUserId: true },
      }),
      this.prisma.friendship.findMany({
        where: { status: 'pending', OR: [{ userAId: user.id }, { userBId: user.id }] },
        select: { userAId: true, userBId: true, requestedById: true },
      }),
    ]);
    const bekleyen = new Set(bekleyenDavet.map((d) => d.toUserId));
    const dost = new Set(arkadaslar);
    const istek = new Map(
      istekler.map((f) => [
        f.userAId === user.id ? f.userBId : f.userAId,
        f.requestedById === user.id ? ('sent' as const) : ('received' as const),
      ]),
    );
    return {
      onlineCount,
      items: rows.map((u) => this.playerRow(u, { esik, bekleyen, dost, istek, moduleId })),
    };
  }

  private playerRow(
    u: {
      id: string;
      displayName: string;
      avatarUrl: string | null;
      duelSeenAt: Date | null;
      duelStats: { rating: number; wins: number; losses: number; draws: number } | null;
      duelParticipations: unknown[];
      preferredModuleId?: string | null;
    },
    ctx: {
      esik: Date;
      bekleyen: Set<string>;
      dost: Set<string>;
      istek: Map<string, 'sent' | 'received'>;
      /** Benim sınavım; satırdaki kişinin sınavı biliniyorsa karşılaştırılır. */
      moduleId: string | null;
    },
  ) {
    const oynanan = u.duelStats ? u.duelStats.wins + u.duelStats.losses + u.duelStats.draws : 0;
    return {
      userId: u.id,
      name: publicName(u.displayName),
      avatarUrl: u.avatarUrl,
      online: !!u.duelSeenAt && u.duelSeenAt >= ctx.esik,
      inMatch: u.duelParticipations.length > 0,
      invited: ctx.bekleyen.has(u.id),
      /** Aynı sınava hazırlanıyor mu? Değilse davet edilemez (arkadaş listesinde görünür). */
      sameExam: u.preferredModuleId === undefined || u.preferredModuleId === ctx.moduleId,
      /** 'friend' | 'sent' (ben istedim) | 'received' (o istedi) | 'none' */
      friend: ctx.dost.has(u.id) ? ('friend' as const) : (ctx.istek.get(u.id) ?? ('none' as const)),
      rating: u.duelStats?.rating ?? DUEL_RULES.rating.start,
      winRate: oynanan > 0 ? Math.round((u.duelStats!.wins / oynanan) * 100) : null,
    };
  }

  // ── Arkadaşlar ───────────────────────────────────────────────────────────

  private pair(a: string, b: string) {
    return a < b ? { userAId: a, userBId: b } : { userAId: b, userBId: a };
  }

  /** Arkadaş listesi (çevrimiçi olanlar üstte) ve bekleyen istekler. */
  async friends(user: AuthenticatedUser) {
    await this.assertEnabled(user);
    const now = new Date();
    const esik = this.onlineSince(now);
    const moduleId =
      (
        await this.prisma.user.findUnique({
          where: { id: user.id },
          select: { preferredModuleId: true },
        })
      )?.preferredModuleId ?? null;
    const rows = await this.prisma.friendship.findMany({
      where: { OR: [{ userAId: user.id }, { userBId: user.id }] },
      orderBy: { createdAt: 'desc' },
      take: 200,
      select: { userAId: true, userBId: true, status: true, requestedById: true },
    });
    const idOf = (f: (typeof rows)[number]) => (f.userAId === user.id ? f.userBId : f.userAId);
    const kisiler = await this.prisma.user.findMany({
      where: { id: { in: rows.map(idOf) }, deletedAt: null, status: 'active' },
      select: {
        id: true,
        displayName: true,
        avatarUrl: true,
        duelSeenAt: true,
        preferredModuleId: true,
        duelStats: { select: { rating: true, wins: true, losses: true, draws: true } },
        duelParticipations: { where: { active: true }, select: { matchId: true }, take: 1 },
      },
    });
    const by = new Map(kisiler.map((k) => [k.id, k]));
    const bekleyen = new Set(
      (
        await this.prisma.duelInvitation.findMany({
          where: { fromUserId: user.id, status: 'pending', expiresAt: { gt: now } },
          select: { toUserId: true },
        })
      ).map((d) => d.toUserId),
    );
    const dost = new Set(rows.filter((f) => f.status === 'accepted').map(idOf));
    const istek = new Map(
      rows
        .filter((f) => f.status === 'pending')
        .map((f) => [
          idOf(f),
          f.requestedById === user.id ? ('sent' as const) : ('received' as const),
        ]),
    );
    const satir = (id: string) => {
      const k = by.get(id);
      return k ? this.playerRow(k, { esik, bekleyen, dost, istek, moduleId }) : null;
    };
    const dolu = <T>(x: T | null): x is T => x !== null;
    return {
      friends: [...dost]
        .map(satir)
        .filter(dolu)
        .sort((a, b) => Number(b.online) - Number(a.online) || a.name.localeCompare(b.name, 'tr')),
      incoming: [...istek]
        .filter(([, v]) => v === 'received')
        .map(([id]) => satir(id))
        .filter(dolu),
      outgoing: [...istek]
        .filter(([, v]) => v === 'sent')
        .map(([id]) => satir(id))
        .filter(dolu),
    };
  }

  /**
   * Arkadaşlık isteği. Karşı taraf zaten istemişse istek kabul sayılır. Engel varsa ya da kişi
   * yoksa aynı cevap döner (engellendiğini öğrenemez).
   */
  async friendRequest(user: AuthenticatedUser, targetId: string) {
    await this.assertEnabled(user);
    if (targetId === user.id) throw new BadRequestException('Kendini ekleyemezsin.');
    const hedef = await this.prisma.user.findFirst({
      where: { id: targetId, deletedAt: null, status: 'active' },
      select: { id: true },
    });
    if (!hedef || (await this.engine.blocked(this.prisma, user.id, targetId))) {
      throw new ForbiddenException('Bu kişiye şu an istek gönderilemiyor.');
    }
    const key = this.pair(user.id, targetId);
    const mevcut = await this.prisma.friendship.findUnique({ where: { userAId_userBId: key } });
    if (mevcut?.status === 'accepted') return { state: 'friend' as const };
    if (mevcut && mevcut.requestedById !== user.id) {
      await this.prisma.friendship.update({
        where: { userAId_userBId: key },
        data: { status: 'accepted', acceptedAt: new Date() },
      });
      return { state: 'friend' as const };
    }
    if (mevcut) return { state: 'sent' as const };
    const bekleyen = await this.prisma.friendship.count({
      where: { requestedById: user.id, status: 'pending' },
    });
    if (bekleyen >= 50) throw new ConflictException('Bekleyen çok fazla isteğin var.');
    await this.prisma.friendship.createMany({
      data: [{ ...key, requestedById: user.id }],
      skipDuplicates: true, // iki taraf aynı anda isterse tek satır
    });
    await this.engine.notifyUsers([targetId], 'friend_request', {});
    return { state: 'sent' as const };
  }

  /** Gelen isteği kabul et ya da reddet. */
  async friendRespond(user: AuthenticatedUser, otherId: string, accept: boolean) {
    const key = this.pair(user.id, otherId);
    if (accept) {
      const r = await this.prisma.friendship.updateMany({
        where: { ...key, status: 'pending', requestedById: otherId },
        data: { status: 'accepted', acceptedAt: new Date() },
      });
      if (r.count === 0) throw new NotFoundException('İstek bulunamadı.');
      return { state: 'friend' as const };
    }
    await this.prisma.friendship.deleteMany({
      where: { ...key, status: 'pending', requestedById: otherId },
    });
    return { state: 'none' as const };
  }

  /** Arkadaşlıktan çıkar ya da gönderdiğim isteği geri al. */
  async unfriend(user: AuthenticatedUser, otherId: string) {
    await this.prisma.friendship.deleteMany({ where: this.pair(user.id, otherId) });
    return { state: 'none' as const };
  }

  // ── Tercih ───────────────────────────────────────────────────────────────

  async updateSettings(user: AuthenticatedUser, dto: { discoverable?: boolean }) {
    if (dto.discoverable !== undefined) {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { duelDiscoverable: dto.discoverable },
      });
    }
    const u = await this.prisma.user.findUniqueOrThrow({
      where: { id: user.id },
      select: { duelDiscoverable: true },
    });
    return { discoverable: u.duelDiscoverable };
  }

  /**
   * Davet bildirimi — yalnız `NotificationsService.enqueue` (tercih, tavan, sessiz saat orada).
   * Kişi düello ekranındaysa gönderilmez: daveti zaten canlı görür. Hata daveti bozmaz.
   */
  private async invitePush(
    fromUserId: string,
    toUserId: string,
    invitationId: string,
    room: boolean,
  ) {
    try {
      const from = await this.prisma.user.findUnique({
        where: { id: fromUserId },
        select: { displayName: true },
      });
      const ad = publicName(from?.displayName);
      await this.notifications.enqueue({
        userId: toUserId,
        category: 'duel',
        channels: ['push'],
        title: room ? 'Salon daveti' : 'Düello daveti',
        body: room ? `${ad} seni salona çağırıyor.` : `${ad} seni düelloya çağırıyor.`,
        deepLink: { target: 'duel' },
        dedupeKey: `duel-invite:${invitationId}`,
        ttlHours: 1,
      });
    } catch {
      /* bildirim gidemese de davet uygulama içinde görünür */
    }
  }

  async blocks(user: AuthenticatedUser) {
    const rows = await this.prisma.userBlock.findMany({
      where: { blockerId: user.id },
      orderBy: { createdAt: 'desc' },
      include: { blocked: { select: { displayName: true, avatarUrl: true } } },
    });
    return rows.map((r) => ({
      userId: r.blockedId,
      name: publicName(r.blocked.displayName),
      avatarUrl: r.blocked.avatarUrl,
    }));
  }

  /**
   * Şikâyet (Doc 59 §13). Yalnız maçın oyuncusu şikâyet edebilir (kötüye kullanım kapısı); hedef
   * salon adıysa salon adlı olmalı, oyuncuysa aynı maçta olmalı. Aynı şikâyet açıkken yinelenmez.
   * Ad ve salon adı şikâyet anındaki hâliyle saklanır. Günlük tavan: 20 şikâyet.
   */
  async report(
    user: AuthenticatedUser,
    dto: { matchId: string; userId?: string; reason: string; message?: string },
  ) {
    const match = await this.prisma.duelMatch.findUnique({
      where: { id: dto.matchId },
      select: {
        id: true,
        name: true,
        hostId: true,
        participants: { select: { userId: true, user: { select: { displayName: true } } } },
      },
    });
    if (!match || !match.participants.some((p) => p.userId === user.id))
      throw new NotFoundException('Maç bulunamadı.');
    const salon = dto.reason === 'room_name';
    if (salon && !match.name) throw new BadRequestException('Bu salonun adı yok.');
    const targetId = salon ? match.hostId : (dto.userId ?? null);
    if (!salon) {
      if (!targetId) throw new BadRequestException('Şikâyet edilecek oyuncuyu seç.');
      if (targetId === user.id) throw new BadRequestException('Kendini şikâyet edemezsin.');
      if (!match.participants.some((p) => p.userId === targetId))
        throw new BadRequestException('Bu oyuncu maçta değil.');
    }
    const acik = await this.prisma.duelReport.findFirst({
      where: {
        reporterId: user.id,
        matchId: match.id,
        targetUserId: targetId,
        reason: dto.reason,
        status: 'open',
      },
      select: { id: true },
    });
    if (acik) return { id: acik.id, alreadyReported: true };
    const bugun = await this.prisma.duelReport.count({
      where: { reporterId: user.id, createdAt: { gte: new Date(Date.now() - 24 * 3600_000) } },
    });
    if (bugun >= 20)
      throw new HttpException('Bugünlük şikâyet sınırına ulaştın.', HttpStatus.TOO_MANY_REQUESTS);
    const hedef = match.participants.find((p) => p.userId === targetId);
    const rapor = await this.prisma.duelReport.create({
      data: {
        reporterId: user.id,
        matchId: match.id,
        targetUserId: targetId,
        reason: dto.reason,
        message: dto.message?.trim() || null,
        roomName: match.name,
        // Şikâyet edilen, şikâyetçinin ekranda gördüğü adla saklanır.
        targetName: hedef ? publicName(hedef.user.displayName) : null,
      },
      select: { id: true },
    });
    return { id: rapor.id, alreadyReported: false };
  }

  /** Engelle: bekleyen karşılıklı davetler kapanır, arkadaşlık düşer. */
  async block(user: AuthenticatedUser, targetId: string) {
    if (targetId === user.id) throw new BadRequestException('Kendini engelleyemezsin.');
    await this.prisma.userBlock.createMany({
      data: [{ blockerId: user.id, blockedId: targetId }],
      skipDuplicates: true,
    });
    await this.prisma.friendship.deleteMany({ where: this.pair(user.id, targetId) });
    await this.prisma.duelInvitation.updateMany({
      where: {
        status: 'pending',
        OR: [
          { fromUserId: user.id, toUserId: targetId },
          { fromUserId: targetId, toUserId: user.id },
        ],
      },
      data: { status: 'cancelled' },
    });
    return { blocked: true };
  }

  async unblock(user: AuthenticatedUser, targetId: string) {
    await this.prisma.userBlock.deleteMany({ where: { blockerId: user.id, blockedId: targetId } });
    return { blocked: false };
  }

  // ── Sıralama ─────────────────────────────────────────────────────────────

  /**
   * Düello sıralaması — TEK tablo, tamamı SUNUCUDA, yalnız bitmiş maç kayıtlarından.
   * Bütün adaylar (her sınavdan) ve iki mod (1'e 1 + salon) birlikte yarışır; ölçü ortak lig puanıdır.
   * Tüm zamanlar: lig puanı. Haftalık/aylık: o dönemdeki NET lig puanı; eşitlikte galibiyet, az maç.
   */
  async leaderboard(
    user: AuthenticatedUser,
    period: 'week' | 'month' | 'all',
    now: Date = new Date(),
  ) {
    await this.assertEnabled(user);
    type Row = {
      user_id: string;
      display_name: string;
      avatar_url: string | null;
      points: number;
      wins: number;
      played: number;
    };
    let rows: Row[];
    if (period === 'all') {
      rows = await this.prisma.$queryRaw<Row[]>(Prisma.sql`
        SELECT s.user_id, u.display_name, u.avatar_url, s.rating AS points,
               (s.wins + s.room_wins) AS wins, (s.duels + s.rooms) AS played
        FROM duel_stats s JOIN users u ON u.id = s.user_id AND u.deleted_at IS NULL
        WHERE s.duels + s.rooms > 0
          AND NOT EXISTS (SELECT 1 FROM duel_bots b WHERE b.user_id = s.user_id)
        ORDER BY s.rating DESC, wins DESC, played ASC, s.user_id LIMIT 500`);
    } else {
      const from =
        period === 'week'
          ? haftaBaslangici(now)
          : gunBaslangici(new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1, 12)));
      rows = await this.prisma.$queryRaw<Row[]>(Prisma.sql`
        SELECT p.user_id, u.display_name, u.avatar_url,
               COALESCE(SUM(p.rating_delta), 0)::int AS points,
               (COUNT(*) FILTER (WHERE p.outcome = 'win'))::int AS wins,
               COUNT(*)::int AS played
        FROM duel_participants p
        JOIN duel_matches m ON m.id = p.match_id
             AND m.phase = 'finished' AND m.finished_at >= ${from}
        JOIN users u ON u.id = p.user_id AND u.deleted_at IS NULL
        WHERE p.kicked_at IS NULL
          AND NOT EXISTS (SELECT 1 FROM duel_bots b WHERE b.user_id = p.user_id)
        GROUP BY p.user_id, u.display_name, u.avatar_url
        ORDER BY points DESC, wins DESC, played ASC, p.user_id LIMIT 500`);
    }
    const satir = (r: Row, i: number) => ({
      rank: i + 1,
      userId: r.user_id,
      name:
        r.user_id === user.id
          ? r.display_name.trim() || publicName(r.display_name)
          : publicName(r.display_name),
      avatarUrl: r.avatar_url,
      isMe: r.user_id === user.id,
      points: Number(r.points),
      wins: Number(r.wins),
      played: Number(r.played),
      winRate: Number(r.played) > 0 ? Math.round((Number(r.wins) / Number(r.played)) * 100) : null,
    });
    const hepsi = rows.map(satir);
    const benim = hepsi.find((r) => r.isMe) ?? null;
    const ust = benim && benim.rank > 1 ? hepsi[benim.rank - 2] : null;
    return {
      period,
      /** Sütun adı sunucudan: tüm zamanlarda lig puanı, dönemde net kazanç. */
      pointsLabel: period === 'all' ? 'lig puanı' : 'dönem puanı',
      total: hepsi.length,
      top: hepsi.slice(0, 50),
      me: benim,
      nextLine: !benim
        ? 'Bu dönemde maçın yok. Bir maç oyna, tabloda yerini al.'
        : !ust
          ? 'Zirvedesin.'
          : ust.points > benim.points
            ? `Bir üst sıraya ${ust.points - benim.points + 1} puan`
            : 'Bir üst sırayla puanın eşit; galibiyet sayısı belirliyor',
    };
  }

  review(user: AuthenticatedUser, matchId: string) {
    return this.engine.review(matchId, user.id);
  }

  // ── Maç ──────────────────────────────────────────────────────────────────

  state(user: AuthenticatedUser, matchId: string) {
    return this.engine.state(matchId, user.id);
  }

  answer(user: AuthenticatedUser, matchId: string, index: number, optionId: string) {
    return this.engine.answer(matchId, user.id, index, optionId);
  }

  async leave(user: AuthenticatedUser, matchId: string) {
    await this.engine.leave(matchId, user.id);
    return { left: true };
  }
}
