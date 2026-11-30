import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { DuelBotService } from './duel-bot.service';
import { DuelService } from './duel.service';

/**
 * Ev sahibi oyuncuların zamanlayıcısı (Doc 59 §14). Yalnız canlı sunucuda çalışır
 * (ScheduleModule orada kayıtlı — common/zamanlayici.ts).
 *
 * İki hız: bot maçta ya da davet beklerken iki saniyede bir tur (cevap vakti saniyeyle ölçülür);
 * boşta on saniyede bir tek hafif sorgu. Böylece kimse oynamazken havuz bağlantısı harcanmaz.
 */
@Injectable()
export class DuelBotRunnerService {
  private readonly logger = new Logger(DuelBotRunnerService.name);
  private calisiyor = false;
  private sonTam = 0;

  constructor(
    private readonly bots: DuelBotService,
    private readonly duel: DuelService,
  ) {}

  @Cron('*/2 * * * * *')
  async tick(): Promise<void> {
    if (this.calisiyor) return;
    const now = new Date();
    const tam = now.getTime() - this.sonTam >= 10_000;
    if (!tam && !this.bots.isHot(now)) return;
    this.calisiyor = true;
    try {
      await this.run(now, tam);
    } catch (err) {
      this.logger.warn(`Düello botu: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      this.calisiyor = false;
    }
  }

  /** Tek tur. `full`: çevrimiçi sinyali de yenilenir. Testler ve betikler doğrudan çağırır. */
  async run(now: Date, full: boolean): Promise<{ answers: number; invites: number }> {
    if (full) {
      this.sonTam = now.getTime();
      await this.bots.keepOnline(now);
    }
    const answers = await this.bots.playTurns(now);
    const kararlar = await this.bots.dueInvites(now);
    for (const k of kararlar) {
      try {
        await this.duel.respondAsBot(k.botId, k.invitationId, k.accept);
        if (k.accept) this.bots.noteMatch(now);
      } catch (err) {
        // Davet bu arada iptal edilmiş/süresi dolmuş olabilir; kabul edilemeyen davet reddedilir.
        if (k.accept) await this.duel.respondAsBot(k.botId, k.invitationId, false).catch(() => {});
        this.logger.debug(`Bot daveti: ${err instanceof Error ? err.message : String(err)}`);
      }
    }
    return { answers, invites: kararlar.length };
  }
}
