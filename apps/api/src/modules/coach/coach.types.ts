import type { PlanBrief } from '../plan/plan.service';
import type { UnitRecipe } from '../summaries/unite-recete';
import type { HomeV3 } from './home-v3.types';
import type { HaftaGunDurumu } from './hafta-gunleri';
import type { BriefFlags, DailyFocusView, ExamInfo, Readiness, TodayTask } from './home-v2.types';

/**
 * Kişisel Koç sözleşmesi (Doc 19 §2-3).
 *
 * İLKE: Kartlar SUNUCUDAN gelir; istemci hiçbir kural bilmez. v1'de kartları
 * deterministik kural motoru üretir; v2'de (Doc 15) AI koç aynı sözleşmeyi
 * doldurur — istemciler değişmez.
 */

export type CoachCardType =
  | 'exam_live'
  | 'exam_in_progress'
  | 'exam_today'
  | 'streak_risk'
  | 'goal_remaining'
  | 'quick_review'
  | 'weak_topic'
  | 'course_trend'
  | 'daily_quiz'
  | 'badge_near'
  | 'new_exam'
  | 'comeback'
  | 'exam_mode'
  | 'taper'
  | 'slump_watch'
  | 'onboarding'
  | 'post_exam'
  | 'aftermath'
  | 'cikmis_sinav'
  | 'plan_week'
  | 'plan_offer'
  /** Kampanya duyurusu (Doc 52 F2 `createInAppBanner`): kutudaki okunmamış duyuru koç kartı olarak. */
  | 'announcement'
  /** Vadesi gelen bilgi kartları (Doc 56). */
  | 'flashcards_due'
  | 'motivation';

/**
 * Koç durum makinesi (Doc 25 §3): ana ekranın hangi "durumda" olduğu.
 * İstemci sahneyi buna göre kurar (geri sayım pili, kart bastırma vs.);
 * kural bilgisi yine sunucudadır — bu yalnız türetilmiş bir etikettir.
 */
export type CoachMode =
  | 'comeback'
  | 'aftermath'
  | 'taper'
  | 'exam_day'
  | 'onboarding'
  | 'post_exam'
  | 'exam_mode'
  | 'streak_risk'
  | 'slump_watch'
  | 'normal';

export interface CoachCta {
  label: string;
  /** İstemci rota ipucu (go_router/web ortak): /denemeler, /review, /catalog… */
  route: string;
}

export interface CoachCard {
  type: CoachCardType;
  priority: number; // yüksek = önemli; sıralama + primaryAction seçimi
  title: string;
  body?: string;
  cta?: CoachCta;
  /** Tip'e özel ek veri — istemci gerekirse rotayı bununla kurar
   *  (örn. weak_topic → { topicId, topicName } ile quiz başlatır). */
  meta?: Record<string, unknown>;
}

/** Kuralların okuduğu, TEK seferde toplanan gerçek kullanıcı verisi. */
export interface CoachContext {
  now: Date;
  /** Europe/Istanbul saati (0-23) — "akşam 18'den sonra" kuralları için. */
  trHour: number;
  user: {
    id: string;
    displayName: string | null;
    dailyGoal: number;
    isPremium: boolean;
    onboardingCompleted: boolean;
    preferredModuleName: string | null;
  };
  streak: {
    current: number;
    longest: number;
    /** Dün aktif miydi? (seri riski: dün aktif + bugün 0 soru) */
    activeYesterday: boolean;
    /** Bu hafta kalan seri sigortası hakkı (free 1, premium 3 — Doc 24 §7.2). */
    freezesLeft: number;
  };
  answeredToday: number;
  stats: { totalSolved: number; totalCorrect: number; totalSessions: number };
  /** Çözülmemiş yanlış sayısı (wrong_answers.resolvedAt IS NULL). */
  unresolvedWrongCount: number;
  /** En zayıf konu — tek eşik `common/zayif-konu.ts` (≥10 çözülmüş, < %60), hedef sınav kapsamında. */
  weakestTopic: { topicId: string; name: string; mastery: number } | null;
  /**
   * Zayıf konunun en zayıf ünitesi ve reçete (Doc 53 F5-2): `summary_then_questions` (özeti oku, sonra
   * 10 soru) ya da özet bitmişse `questions`. Konu zayıf değilse veya konunun ünitesi yoksa null.
   * Günde en çok bir kez: seçim deterministik, istemci kartı gün içinde tekrar üretmez.
   */
  weakestUnit: UnitRecipe | null;
  exams: {
    /** Şu an penceresi açık deneme (varsa) + kullanıcının durumu. */
    live: {
      id: string;
      title: string;
      endAt: Date;
      attempted: boolean; // completed katılım var
      inProgress: boolean; // yarım oturum var
    } | null;
    /** Bugün başlayacak (henüz başlamamış) yayında deneme. */
    todayUpcoming: {
      id: string;
      title: string;
      startAt: Date;
      questionCount: number;
      durationMinutes: number;
    } | null;
    /** Bugünden sonra, 7 gün içinde başlayacak ilk yayında deneme (Bugün v3 "Senin için"). */
    nextUpcoming: { id: string; title: string; startAt: Date; questionCount: number } | null;
    /** Son 48 saatte yayınlanmış, kullanıcının katılmadığı deneme. */
    newPublished: { id: string; title: string } | null;
    completedCount: number;
    bestNet: number | null;
  };
  /**
   * Çıkmış sınavlar (Doc 36) — keşif kartı için.
   *
   * Kart yalnız KEŞİF amaçlı: uygulamayı "paem çıkmış sorular" aramasından
   * indiren kişi Bugün ekranına düşüyor ve aradığı şeyin Denemeler sekmesinde
   * olduğunu tahmin etmek zorunda kalıyor. Kullanıcı bir dönemi çözer çözmez
   * kart susar — kalıcı vitrin Denemeler sekmesindedir.
   */
  cikmisSinavlar: {
    /**
     * Kart açık mı (panelden yönetilir, varsayılan KAPALI).
     *
     * Ekranı içeren mağaza sürümü yayına çıkmadan açılmamalı: güncellemeyen
     * kullanıcının uygulaması `/denemeler/cikmis`i bilmiyor, kartın sözünü
     * ekranda bulamaz.
     */
    kartAcik: boolean;
    /** Motora bağlı, yayında, resmî dönem sayısı. */
    cozulebilirSayisi: number;
    /** O dönemlerin toplam soru sayısı. */
    toplamSoru: number;
    /** Kullanıcının HİÇ çözmediği dönemlerin en yenisi; hepsi çözülmüşse null. */
    cozulmemisEnYeni: { slug: string; ad: string; donem: number | null } | null;
  };
  dailyQuizPlayed: boolean;
  /** Kazanılmamış rozetlerden tamamlanmaya en yakın olanı. */
  nextBadge: { key: string; name: string; progress: number; target: number } | null;
  weekly: { activeDays: number; goalDays: number };
  /** Toplam aktif gün (rütbe puanı — Doc 24 §5: süreklilik primi). */
  activeDaysTotal: number;
  /** XP defteri toplamı (düello/salon ödülleri, Doc 59); rütbe puanına eklenir. */
  bonusXp?: number;
  maxDailyQuestions: number;
  /** Haftalık snapshot karşılaştırması (±%10 eşiği kuralda). */
  courseTrend: { courseName: string; deltaPct: number } | null;
  /** Haftalık fotoğraf (Doc 27 wireframe 02): tüm ders değişimleri, |Δ| azalan. */
  weeklyPhoto: { courseName: string; deltaPct: number }[];
  /** Son aktiviteden bu yana geçen tam gün; hiç aktivite yoksa null. */
  daysSinceLastActivity: number | null;
  /** Hedef sınava kalan TR takvim günü; tarih yoksa veya geçtiyse null. */
  daysToExam: number | null;
  /** Hedef sınavın üzerinden geçen TR takvim günü (0=bugün); geçmediyse null. */
  daysSinceExam: number | null;
  /**
   * Son 48 saatte tamamlanmış randevulu deneme (post_exam durumu — Doc 25 §3).
   * Deneme bitince exam_live susar; bu kart "sonucunu incele" davetini üretir.
   */
  recentDeneme: { examId: string | null; title: string; wrongCount: number } | null;
  /** Tempo sinyali (Doc 24 §1/90. gün): son 7 gün vs önceki 7 gün soru hacmi. */
  volume: { last7: number; prev7: number };
  /** Haftalık plan özeti (Doc 49/12 F8-A); plan yoksa null. */
  plan: PlanBrief | null;
  /**
   * Bilgi kartları (Doc 56): vadesi gelen kart, bugün çalışılan (geri alınmamış, tekil) kart ve
   * günlük kart hedefi. Bayrak kapalı ve rol yoksa null — kural ve rota susar.
   */
  flashcards: { due: number; reviewedToday: number; dailyGoal: number } | null;
}

/** Kural: saf fonksiyon — tetiklenmezse null. Yenisini eklemek = yeni dosya. */
export type CoachRule = (ctx: CoachContext) => CoachCard | null;

/** GET /me/coach yanıtı (Doc 19 §3). */
export interface CoachBrief {
  /** Ünite reçetesi (Doc 53 F5-2) — Bugün görev kartı ve koç kartı bunu okur; yoksa null. */
  unitRecipe: UnitRecipe | null;
  greeting: {
    displayName: string | null;
    isPremium: boolean;
    onboardingCompleted: boolean;
    preferredModuleName: string | null;
  };
  today: {
    goal: number;
    answered: number;
    streak: { current: number; longest: number; atRisk: boolean; freezesLeft: number };
  };
  primaryAction: CoachCta & { type: CoachCardType | 'default' };
  /** Durum makinesi etiketi (Doc 25 §3) — istemci sahne kurulumu için. */
  mode: CoachMode;
  /** Hedef sınava kalan gün (exam_mode/taper pili); ayarlı değilse null. */
  daysToExam: number | null;
  cards: CoachCard[];
  /** Kompakt istatistik şeridi (Doc 19 §4/5) — ayrı dashboard çağrısı gerekmesin. */
  stats: { totalSolved: number; accuracy: number; totalSessions: number };
  gamification: {
    nextBadge: CoachContext['nextBadge'];
    /** Rütbe (Doc 24 §5): meslek diliyle ilerleme. */
    rank: {
      level: number;
      name: string;
      score: number;
      minScore: number;
      next: { level: number; name: string; minScore: number } | null;
    };
    records: {
      bestNet: number | null;
      longestStreak: number;
      maxDailyQuestions: number;
    };
    /** `days`: Pzt→Paz 7 günlük nöbet çizelgesi (Doc 49/13 F9-B). */
    weekly: { activeDays: number; goalDays: number; days: HaftaGunDurumu[] };
  };
  /** Haftalık fotoğraf (Doc 27 wireframe 02): ders bazlı mastery değişimi. */
  weeklyPhoto: { courseName: string; deltaPct: number }[];
  /** Doc 48 — istemci özellik bayrakları (eklemeli; eski istemciler okumaz). */
  flags: BriefFlags;
  /** Doc 48 A2 — sınav geri sayımı (kişisel ?? resmî tarih). */
  exam: ExamInfo;
  /** Doc 48 A3 — hazırlık bloğu (ders bazında doğruluk + en zayıf 3 konu). */
  readiness: Readiness;
  /** Doc 48 A5 — günün odağı (geçici; ertesi gün koç). */
  focus: DailyFocusView;
  /** Doc 48 A4 — görev kartı + tek birincil eylem (durum tablosu §4). */
  todayTask: TodayTask;
  /** Doc 49/12 F8-A — haftalık plan özeti (Bugün kartı bunu çizer); plan yoksa null. */
  plan: PlanBrief | null;
  /** Doc 49/16 — Bugün v3: tek adım + rota + senin için (eklemeli). */
  homeV3: HomeV3;
  /** Bugün üstündeki randevu şeridi (3 Kas 2026): bugün saati gelmemiş haftalık deneme; canlı
   *  deneme varken, tercih kapalıyken ya da deneme yokken null. */
  examStrip: { examId: string; title: string; startAt: Date; reminding: boolean } | null;
  /** Bugün'deki Düello kartı (Doc 59 §11); düello kapalıysa null. */
  duel: import('../duel/duel-teaser').DuelTeaser | null;
}
