import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Ayar anahtarları — tek yerde (yazım hatasına derleme engeli). */
export const SETTING_KEYS = {
  /// Soru kaynağı etiketi ("30 Kasım 2025 Adalet Bakanlığı GYS") kullanıcıya
  /// gösterilsin mi? Panelden aç/kapa; kapalıyken payload'a hiç yazılmaz.
  showQuestionSource: 'show_question_source',
  /// Bugün ekranındaki "Çıkmış sınavlar" keşif kartı (Doc 36) açık mı?
  /// Varsayılanı KAPALI: kart, ekranı içeren mağaza sürümü yayına çıkmadan
  /// önce açılırsa güncellemeyen kullanıcı Denemeler listesine düşer ve
  /// kartın verdiği sözü ekranda bulamaz.
  coachCikmisSinavKarti: 'coach_cikmis_sinav_karti',
  /// Mobil yeni anasayfa (Doc 48) herkese açık mı? Kapalıyken yalnız admin
  /// rolü görür (önce admin, sonra herkes — 14 Eki 2026 kararı). Eski ekran
  /// geri dönüş yolu olarak kalır; anahtar kapatılınca istemci ona döner.
  mobilAnasayfaV2: 'mobil_anasayfa_v2',
  /// Bilgi kartları (Doc 56) herkese açık mı? Kapalıyken yalnız admin ve beta rolleri
  /// görür; kapalıyken oda yanıtlarında kart sayımı YOK (istemci satırı çizmez).
  flashcardsEnabled: 'flashcards_enabled',
  /// Ücretsiz adayın günde puanlayabileceği en çok kart (Doc 56 §3h, 6 Kas 2026 kararı: 20).
  /// 0 = sınırsız. Premium her zaman sınırsız. Panelden değişir.
  flashcardsFreeDailyLimit: 'flashcards_free_daily_limit',
  /// Bildirim Merkezi (Doc 52 §4.9). Kill switch açıkken kuyruk ve yeni
  /// bildirimler anında durur; yalnız admin değiştirir.
  notificationsKillSwitch: 'notifications.kill_switch',
  /// Günlük push kapısı (system dışı); varsayılan 3.
  notificationsDailyCap: 'notifications.daily_cap',
  /// Pazarlama e-postası günlük kapısı; varsayılan 1.
  notificationsMarketingDailyCap: 'notifications.marketing_daily_cap',
  /// Sönüm (Doc 24): tier 1 kullanıcıya haftada en çok bu kadar push.
  notificationsDecayWeeklyCap: 'notifications.decay_weekly_cap',
  /// Ortam kapısı: dolu ise işçinin NOTIFICATIONS_ENV'i ile eşleşmeli.
  notificationsEnvironment: 'notifications.environment',
  /// Saklama süreleri JSON: {"inbox":180,"deliveries":90,"events":180,"staleDevices":90,"inactiveDevices":180}
  notificationsRetention: 'notifications.retention',
  /// Mağaza değerlendirme istemi (Doc 57). Kill switch açıkken hiçbir
  /// kullanıcıya istem üretilmez; prod'da AÇIK başlar, mobil sürüm yayılınca kapanır.
  reviewPromptKillSwitch: 'review_prompt.kill_switch',
  /// İki istem arası en az gün (gösterim ya da 'Şimdi değil' sonrası); varsayılan 30.
  reviewPromptMinGapDays: 'review_prompt.min_gap_days',
  /// 'Değerlendir' denmişse bir sonraki istem için en az gün; varsayılan 180.
  reviewPromptAfterAcceptDays: 'review_prompt.after_accept_days',
  /// Düello (Doc 59) herkese açık mı? Kapalıyken yalnız admin ve beta rolleri görür.
  /// Varsayılanı KAPALI: düello ekranlarını içeren mağaza sürümü yayılınca açılır.
  duelEnabled: 'duel.enabled',
  /// Ücretsiz adayın günde başlatabileceği/katılabileceği en çok maç; varsayılan 5.
  /// 0 = sınırsız. Premium her zaman sınırsız.
  duelFreeDailyLimit: 'duel.free_daily_limit',
  /// Ev sahibi oyuncular (Doc 59 §14): rakip bulunamayınca bot devreye girsin mi? Varsayılan KAPALI.
  duelBotsEnabled: 'duel.bots_enabled',
  /// Bot maçı ücretsiz adayın günlük hakkından düşsün mü? Varsayılan: düşmez.
  duelBotCountsDaily: 'duel.bot_counts_daily',
} as const;

/**
 * Kaynak etiketinin VARSAYILANI kapalıdır (kullanıcı kararı, 4 Eylül 2026):
 * etiket hiçbir son kullanıcıya gösterilmez, yalnız panelde admin görür.
 * Varsayılan "açık" kalsaydı ayar satırı silindiğinde ya da yeni bir ortam
 * kurulduğunda etiket sessizce sızardı.
 */
export const SHOW_QUESTION_SOURCE_DEFAULT = false;
export const COACH_CIKMIS_SINAV_KARTI_DEFAULT = false;
export const MOBIL_ANASAYFA_V2_DEFAULT = false;
export const FLASHCARDS_ENABLED_DEFAULT = false;
export const FLASHCARDS_FREE_DAILY_LIMIT_DEFAULT = 20;

const CACHE_MS = 60_000;

/**
 * Uygulama ayarları (app_settings anahtar-değer). Sık okunan yol (her cevap
 * gösterimi) için 60 sn bellek önbelleği — panel değişikliği en geç 1 dk
 * içinde tüm istemcilere yansır.
 */
@Injectable()
export class SettingsService {
  private cache: { values: Map<string, string>; expiresAt: number } | null = null;

  constructor(private readonly prisma: PrismaService) {}

  private async all(): Promise<Map<string, string>> {
    if (this.cache && Date.now() < this.cache.expiresAt) return this.cache.values;
    const rows = await this.prisma.appSetting.findMany();
    const values = new Map(rows.map((r) => [r.key, r.value]));
    this.cache = { values, expiresAt: Date.now() + CACHE_MS };
    return values;
  }

  /** Kaynak etiketi gösterilsin mi? Tek karar noktası — varsayılan KAPALI. */
  async showQuestionSource(): Promise<boolean> {
    return this.getBool(SETTING_KEYS.showQuestionSource, SHOW_QUESTION_SOURCE_DEFAULT);
  }

  /** Çıkmış sınav keşif kartı açık mı? Varsayılan KAPALI (mağaza sürümü şartı). */
  async coachCikmisSinavKarti(): Promise<boolean> {
    return this.getBool(SETTING_KEYS.coachCikmisSinavKarti, COACH_CIKMIS_SINAV_KARTI_DEFAULT);
  }

  /** Mobil yeni anasayfa herkese açık mı? Varsayılan KAPALI (admin yine görür). */
  async mobilAnasayfaV2(): Promise<boolean> {
    return this.getBool(SETTING_KEYS.mobilAnasayfaV2, MOBIL_ANASAYFA_V2_DEFAULT);
  }

  /** Bilgi kartları herkese açık mı? Varsayılan KAPALI (admin ve beta yine görür). */
  async flashcardsEnabled(): Promise<boolean> {
    return this.getBool(SETTING_KEYS.flashcardsEnabled, FLASHCARDS_ENABLED_DEFAULT);
  }

  /** Ücretsiz günlük kart hakkı; 0 = sınırsız. */
  async flashcardsFreeDailyLimit(): Promise<number> {
    return this.getInt(SETTING_KEYS.flashcardsFreeDailyLimit, FLASHCARDS_FREE_DAILY_LIMIT_DEFAULT);
  }

  async getString(key: string, fallback: string): Promise<string> {
    const v = (await this.all()).get(key);
    return v == null || v === '' ? fallback : v;
  }

  async getInt(key: string, fallback: number): Promise<number> {
    const v = Number((await this.all()).get(key));
    return Number.isFinite(v) && v >= 0 ? Math.floor(v) : fallback;
  }

  /** Panelden okunan ham tablo (bildirim ayarları ekranı). */
  async entries(keys: readonly string[]): Promise<Record<string, string | null>> {
    const all = await this.all();
    return Object.fromEntries(keys.map((k) => [k, all.get(k) ?? null]));
  }

  async getBool(key: string, fallback: boolean): Promise<boolean> {
    const v = (await this.all()).get(key);
    return v == null ? fallback : v === 'true' || v === '1';
  }

  async set(key: string, value: string): Promise<void> {
    await this.prisma.appSetting.upsert({
      where: { key },
      update: { value },
      create: { key, value },
    });
    this.cache = null; // bu süreçte anında yansısın
  }
}
