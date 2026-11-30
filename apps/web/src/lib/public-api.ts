import { config } from "./config";
import type {
  PublicArticleSummary,
  PublicArticleSummaryBrief,
} from "@/lib/ozet";
import type { FlashcardRoomCounts } from "@/lib/kartlar";

/**
 * Public (auth'suz) API çağrısı — SEO katmanı (Doc 23). ISR ile önbelleklenir:
 * sayfalar statik üretilir, `revalidate` süresinde arka planda tazelenir.
 */
export async function publicApi<T>(
  path: string,
  revalidateSeconds = 3600,
): Promise<T> {
  const res = await fetch(`${config.apiBaseUrl}${path}`, {
    next: { revalidate: revalidateSeconds },
  });
  const json = (await res.json().catch(() => null)) as { data?: T } | null;
  if (!res.ok || !json?.data)
    throw new Error(`Public API hatası: ${path} (${res.status})`);
  return json.data;
}

/**
 * Boş dönebilen public liste çağrısı — hatayı SESSİZCE boşluğa çevirmez.
 *
 * `.catch(() => [])` kalıbı bir API kesintisini "içerik yok" sayfasına
 * dönüştürüyor ve ISR o boş sayfayı bir saat önbelleğe alıyor. Ölçülen vaka:
 * dağıtım sırasında API henüz ayağa kalkmamışken üretilen çıkmış sınav
 * vitrini, dört dönem yayındayken "Henüz yayında dönem yok" gösterdi.
 *
 * Çözüm: hata durumunda KISA ömürle yeniden denenir; böylece sayfa dakikalar
 * içinde kendini toplar ve çağıran taraf gerçekten boş mu, erişilemedi mi
 * ayırt edebilir.
 */
export async function publicApiList<T>(
  path: string,
  revalidateSeconds = 3600,
): Promise<{ items: T[]; erisilemedi: boolean }> {
  try {
    return {
      items: await publicApi<T[]>(path, revalidateSeconds),
      erisilemedi: false,
    };
  } catch {
    try {
      return { items: await publicApi<T[]>(path, 60), erisilemedi: false };
    } catch {
      return { items: [], erisilemedi: true };
    }
  }
}

// ── Tipler (backend public.service ile birebir) ──
export interface QuestionOfDay {
  date: string;
  topic: string;
  versionId: string;
  stem: string;
  options: { id: string; label: string; text: string }[];
}

export interface DailyQuizQuestion {
  questionId: string;
  versionId: string;
  stem: string;
  topic: string;
  options: { id: string; label: string; text: string }[];
}
export interface DailyQuiz {
  date: string;
  count: number;
  questions: DailyQuizQuestion[];
}

/** Fiyat + ücretsiz limit (/public/pricing) — metinler sayıyı gömmez, buradan okur. */
export interface PublicPlan {
  key: string;
  name: string;
  /** Decimal string, ör. "499.99" */
  price: string;
  currency: string;
  period: string;
}
export interface PublicPricing {
  freeDailyLimit: number;
  plans: PublicPlan[];
}

/** Çıkmış sınav vitrini (Doc 36) — backend cikmis-sinav.service ile birebir. */
export interface CikmisSinavOzet {
  /** Dönem Premium'a özel mi — vitrinde kilit rozeti. */
  isPremium?: boolean;
  slug: string;
  ad: string;
  kurum: string;
  donem: number | null;
  tarih: string | null;
  /**
   * `resmi` = kurumun yayımladığı gerçek kitapçık; sorular bankada.
   * `analiz` = sınav yayımlanmadı, elimizde yalnız konu dağılımı var.
   * Rozet buradan gelir — ikisi asla aynı görünmez.
   */
  tur: "resmi" | "analiz";
  ozet: string | null;
  soruSayisi: number | null;
  acikSoru: number;
  /** Deneme motorundaki karşılığı; "sınav gibi çöz" bunu kullanır. */
  examId: string | null;
  dersDagilimi: { ders: string; adet: number }[];
}

export interface CikmisSinavSoru {
  sira: number;
  iptal: boolean;
  ders: string;
  konu: string;
  kok: string;
  gorselUrl: string | null;
  siklar: { harf: string; metin: string; dogru: boolean }[];
  aciklama: string | null;
  dayanak: { baslik: string; url: string | null }[];
}

/** Aday hatırlatmasından çıkarılan konu analizi (`analiz` türü sınavlar). */
export interface CikmisSinavAnaliz {
  kaynak: string;
  uyari: string;
  dersDagilim: Record<string, number>;
  kanunDagilim?: Record<string, number>;
}

export interface CikmisSinavDetay extends CikmisSinavOzet {
  analiz: CikmisSinavAnaliz | null;
  sorular: CikmisSinavSoru[];
  kapaliSoru: number;
  iptalSayisi: number;
  /** Yarım kalan sınav — girişli uçta gelir (public uçta yoktur). */
  devamEden?: {
    attemptId: string;
    cevaplanan: number;
    toplamSoru: number;
    kalanSaniye: number | null;
  } | null;
  /** Daha önce çözdüyse EN İYİ sonucu. */
  benimSonucum?: {
    attemptId: string;
    correctCount: number;
    wrongCount: number;
    blankCount: number;
    score: number | null;
    totalQuestions: number;
  } | null;
}

export interface LawSummary {
  slug: string;
  /** Girişli derinlik (Doc 27 W2): atlas + tur başlatma için konu kimliği. */
  topicId: string;
  /** Aynı dersteki mevzuatlardan karışık tur başlatmak için ders kimliği. */
  courseId?: string;
  name: string;
  courseName: string;
  questionCount: number;
  /** Premium konu mu — seçili mevzuat turunda rozet; kapı sunucuda (Doc 8). */
  isPremium?: boolean;
  /** Yayınlanmış madde metni var mı — "Kanunu oku" için (Doc 25 §4 okuma katmanı). */
  readable?: boolean;
  exams: ExamContext[];
}

export interface ExamContext {
  examKey: string;
  examName: string;
  sectionName: string;
  weightPercent: number;
}

export interface LawDetail extends LawSummary {
  sampleQuestion: {
    stem: string;
    options: { id: string; label: string; text: string; isCorrect: boolean }[];
    explanation: string | null;
    source: string | null;
  } | null;
  /** Madde Isı Haritası (Doc 25 §4): madde → çıkmış soru sayısı, çoktan aza.
   *  hasText: o maddenin yayınlanmış resmî metni var mı (okuma katmanı). */
  articles: {
    no: string;
    slug: string;
    questionCount: number;
    hasText: boolean;
  }[];
  related: { slug: string; name: string; questionCount: number }[];
}

/** Kanunu oku (Doc 25 §4 okuma katmanı): tüm yayınlanmış maddeler, sırayla. */
export interface LawReading {
  slug: string;
  lawName: string;
  courseName: string;
  articleCount: number;
  source: string;
  sourceUrl: string | null;
  effectiveInfo: string | null;
  verifiedAt: string | null;
  articles: { no: string; slug: string; text: string }[];
}

// ── Mevzuat Merkezi (Doc 29): /public/mevzuat/:slug/oku ──
export interface MevzuatSection {
  id: string;
  parentId: string | null;
  heading: string;
}

export interface MevzuatReading {
  slug: string;
  name: string;
  shortName: string | null;
  number: string | null;
  type: string;
  topicId: string | null;
  articleCount: number;
  source: string;
  sourceUrl: string | null;
  effectiveInfo: string | null;
  verifiedAt: string | null;
  sections: MevzuatSection[];
  articles: {
    no: string;
    slug: string;
    title: string | null;
    text: string;
    sectionId: string | null;
    questionCount: number;
    /** Madde özeti — kısa biçim (Doc 54); yalnız yayındaysa. */
    summary: PublicArticleSummaryBrief | null;
  }[];
}

// ── Liderlik tablosu (Doc 24 §5 gamification): /progress/leaderboard ──
export type LeaderboardPeriod = "today" | "week" | "month" | "all";

export interface LeaderboardRow {
  rank: number;
  isMe: boolean;
  displayName: string;
  avatarUrl: string | null;
  /** Seçili dönemdeki sıralama metriği (dönem içi doğru cevap). */
  points: number;
  /** Ömür-boyu tecrübe puanı (rütbe skoru) — Seviye'yi belirler. */
  xp: number;
  level: number;
  rankName: string;
  correct: number;
  accuracy: number;
  sessions: number;
  badges: number;
  lastActive: string | null;
}

export interface LeaderboardMe extends LeaderboardRow {
  /** Bir üst sırayı geçmek için gereken puan — üstteki oyuncu yüklüyse. */
  pointsToNext: number | null;
  nextName: string | null;
}

export interface LeaderboardBoard {
  period: LeaderboardPeriod;
  stats: {
    totalUsers: number;
    todayQuizCount: number;
    totalXp: number;
    todaysLeader: string | null;
  };
  top: LeaderboardRow[];
  me: LeaderboardMe | null;
}

// ── Bugün'deki kompakt tahta: /progress/leaderboard/teaser (Doc 49/16 §9) ──
export interface LeaderboardTeaserRow {
  rank: number;
  displayName: string;
  points: number;
  isMe: boolean;
}
export interface LeaderboardTeaser {
  period: "today";
  /** Bugün en az 1 doğru yapan kişi sayısı. */
  scorers: number;
  top: LeaderboardTeaserRow[];
  me: {
    rank: number;
    points: number;
    pointsToNext: number | null;
    nextName: string | null;
  } | null;
  /** Takip cümlesi — sunucu üretir (Doc 12 tonu), istemci yalnız gösterir. */
  line: string;
}

export interface ExamGuide {
  key: string;
  name: string;
  description: string | null;
  totalQuestions: number;
  sections: {
    name: string;
    weightPercent: number;
    courses: {
      name: string;
      topicCount: number;
      questionCount: number;
      lawTopics: { slug: string; name: string }[];
    }[];
  }[];
}

/** Madde slug'ı — backend articleSlug ile birebir: "4/A" → "4-a", "Ek 6" → "ek-6". */
export function articleSlug(no: string): string {
  return no.toLocaleLowerCase("tr-TR").replace(/[\s/]+/g, "-");
}

export interface LawArticleDetail {
  lawSlug: string;
  topicId: string;
  lawName: string;
  courseName: string;
  no: string;
  slug: string;
  questionCount: number;
  /** Resmî madde metni (yayınlanmışsa) — Doc 25 §4 adım 3. Yoksa null. */
  text: {
    body: string;
    source: string;
    sourceUrl: string | null;
    effectiveInfo: string | null;
    verifiedAt: string | null;
  } | null;
  /** Madde özeti (Doc 54) — yalnız yayındaysa; resmî metnin altında gösterilir. */
  summary: PublicArticleSummary | null;
  exams: ExamContext[];
  sources: { source: string; count: number }[];
  previews: string[];
  neighbors: {
    prev: { no: string; slug: string } | null;
    next: { no: string; slug: string } | null;
  };
  siblings: { no: string; slug: string; questionCount: number }[];
}

// ── Madde Atlası (girişli): /catalog/topics/:id/atlas — fetih haritası ──
export interface TopicAtlas {
  topicId: string;
  topicName: string;
  articles: {
    no: string;
    questionCount: number;
    clearedCount: number;
    conquered: boolean;
  }[];
  conqueredCount: number;
}

// ── Devam eden tur çapası (Doc 27 §2.4): /quiz/active-session ──
export interface ActiveSession {
  sessionId: string;
  mode: string;
  totalQuestions: number;
  answeredCount: number;
  startedAt: string;
  scopeName: string | null;
  /** Seçili mevzuat turunun konuları — bitişte "aynı seçimle yeni tur" için. */
  topicIds?: string[];
  /** Eski (soru sırası kayıtsız) oturumlarda false — gerçek devam mümkün değil. */
  resumable: boolean;
}

/**
 * Yarım turu kaldığı yerden açan adres — Bugün kartı ve koç rayı aynı
 * bağlantıyı kurar. Seçili mevzuat turunda konu listesi de taşınır ki
 * oynatıcı bitişte "aynı seçimle yeni tur" sunabilsin.
 */
export function activeSessionHref(active: ActiveSession): string {
  const parts = [`resume=${active.sessionId}`];
  if (active.scopeName)
    parts.push(`scope=${encodeURIComponent(active.scopeName)}`);
  if (active.topicIds && active.topicIds.length > 0) {
    parts.push(`topicIds=${active.topicIds.join(",")}`);
  }
  return `/seans?${parts.join("&")}`;
}

// ── Nöbet çizelgesi (Doc 27 W3/B): /progress/activity ──
export interface ActivityDay {
  date: string; // YYYY-MM-DD (UTC)
  questionsAnswered: number;
}

export interface MeProfile {
  id: string;
  email: string;
  displayName: string | null;
  avatarUrl: string | null;
  emailVerified: boolean;
  onboardingCompleted: boolean;
  preferredModule: { id: string; name: string } | null;
  dailyGoal: number;
  /** Günlük çalışma süresi hedefi, dk (Doc 49 S1-D); null = seçilmedi. */
  dailyMinutes: number | null;
  /** Günlük kart hedefi (Doc 56); null = kartlar bu kullanıcıya kapalı, eski sunucuda yok. */
  flashcardDailyGoal?: number | null;
  targetExamDate: string | null;
  memberSince: string | null;
  roles: string[];
  isPremium: boolean;
  validUntil: string | null;
}

/**
 * GET /me/dashboard — web'de yalnız kişisel deneme hakkı için kullanılır
 * (Doc 46). Mobil aynı uca `DashboardData` ile bağlanır; alanlar ortaktır.
 */
export interface MeDashboard {
  isPremium: boolean;
  today: { answered: number; dailyLimit: number | null };
  daily: { playedToday: boolean };
  personalExam: {
    usedToday: number;
    /** null = sınırsız (premium). */
    dailyAllowance: number | null;
    maxQuestions: number;
  };
}

export interface BadgeCatalog {
  earnedCount: number;
  totalCount: number;
  items: {
    key: string;
    name: string;
    description: string;
    earned: boolean;
    earnedAt: string | null;
  }[];
}

// ── Koç (girişli ana sayfa) — /me/coach yanıtının web'de kullanılan kısmı ──
export type WeekDayState = "done" | "missed" | "today" | "future";

/** Bugün'deki Düello kartı (Doc 59 §10): cümleler ve durum sunucudan; alan yoksa düello kapalıdır. */
export interface DuelTeaser {
  rating: number;
  played: number;
  subtitle: string;
  state: "find" | "invite" | "limit";
  line: string;
  onlineCount: number;
  invitation: { id: string; name: string; expiresAt: string; room: boolean } | null;
}

export interface CoachBrief {
  duel?: DuelTeaser | null;
  greeting: { displayName: string | null; isPremium: boolean };
  daysToExam: number | null;
  /** Hedef sınav (Doc 48): ad, YYYY-MM-DD tarih, kalan TR takvim günü; tarih yoksa null'lar. */
  exam?: {
    name: string | null;
    date: string | null;
    daysLeft: number | null;
    source: "personal" | "official" | null;
  };
  today: {
    goal: number;
    answered: number;
    streak: { current: number; longest: number; atRisk: boolean };
  };
  primaryAction: { type: string; label: string; route: string };
  cards: {
    type: string;
    priority: number;
    title: string;
    body?: string;
    cta?: { label: string; route: string };
    /** Tip'e özel ek veri (weak_topic → topicId/topicName, recipe). Rota bununla kurulur. */
    meta?: Record<string, unknown>;
  }[];
  /** Ünite reçetesi (Doc 53 F5-2); eski sunucuda alan yok. */
  unitRecipe?: import("./ozet").UnitRecipe | null;
  stats?: { totalSolved: number; accuracy: number; totalSessions: number };
  gamification: {
    nextBadge: {
      key: string;
      name: string;
      progress: number;
      target: number;
    } | null;
    /** Rütbe sistemi (Doc 24 §5) — sunucuda hesaplanır (rank.logic). */
    rank?: {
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
    /** `days`: Pzt→Paz 7 günlük nöbet çizelgesi (Doc 49/13 F9-B); eski sunucuda alan yok. */
    weekly: { activeDays: number; goalDays: number; days?: WeekDayState[] };
  };
  /** Haftalık fotoğraf (Doc 27 wireframe 02): ders bazlı mastery değişimi (%). */
  weeklyPhoto?: { courseName: string; deltaPct: number }[];
  /** Haftalık plan özeti (Doc 49/12 F8-A); plan yoksa null, eski sunucuda alan yok. */
  plan?: PlanBrief | null;
  /** Günün görevi (Doc 48); eski sunucuda alan yok. */
  todayTask?: TodayTask | null;
  /** Bugün v3 (Doc 49/16): sıradaki, rota, senin için, hafta, bugün. */
  homeV3?: HomeV3 | null;
}

// ── Bugün v3 (Doc 49/16) — /me/coach `todayTask` + `homeV3`; karar sunucuda, web yalnız çizer ──
export type HomeSource =
  | "home_task"
  | "home_next"
  | "home_route"
  | "home_for_you"
  | "home_weak_topic"
  | string;

/** Sunucunun verdiği eylem; `homeActionHref` web adresine çevirir (Doc 48: istemci kural bilmez). */
export interface TodayTaskAction {
  type:
    | "start_session"
    | "resume_session"
    | "open_exams"
    | "open_summary"
    /** Bilgi kartları (Doc 56): `route` = /kartlar?topicId=…&mode=due; sorgu sunucudan. */
    | "open_flashcards";
  label: string;
  count?: number;
  recipe?: "coach" | "comeback";
  focus?: {
    kind: "coach" | "course" | "topic" | "wrongs";
    courseId?: string;
    topicId?: string;
    label?: string;
  };
  /** Ünite reçetesi: yalnız bu maddelerin soruları (Doc 53 F5-2). */
  articleNos?: string[];
  /** Favorilerden tur ("Senin için"). */
  fromBookmarks?: boolean;
  sessionId?: string;
  /** open_summary → /ozet/<slug>; open_exams → /denemeler[/<id>]. */
  route?: string;
  source: HomeSource;
}

export interface TodayTask {
  kind: "exam" | "resume" | "fresh" | "comeback" | "done" | string;
  title: string;
  reason: string;
  progress: { label: string; answered: number; total: number } | null;
  action: TodayTaskAction;
  finishSessionId: string | null;
}

export type NextStepKind =
  | "exam"
  | "resume"
  | "summary_then_questions"
  | "questions"
  | "review"
  /** Kart tekrarı (Doc 56): soru hedefi dolmuş, vadesi gelen kart var. */
  | "flashcards"
  | "done";
export interface NextStep {
  kind: NextStepKind;
  eyebrow: string;
  title: string;
  reason: string;
  badge: string | null;
  estimateMin: number | null;
  action: TodayTaskAction;
}
export type RouteItemKind =
  | "daily"
  | "summary"
  | "questions"
  | "review"
  | "exam"
  | "plan_topic"
  | "plan_review"
  | "plan_mock"
  | "flashcards";
export interface RouteItem {
  key: string;
  kind: RouteItemKind;
  label: string;
  detail: string | null;
  estimateMin?: number | null;
  done: boolean;
  action: TodayTaskAction | null;
}
export type ForYouKind =
  | "wrongs"
  | "favorites"
  | "weak_topic"
  | "exam"
  | "mixed"
  | "flashcards_due";
export interface ForYouItem {
  kind: ForYouKind;
  label: string;
  ctaLabel: string;
  action: TodayTaskAction;
}
export interface WeekSummary {
  solved: number;
  activeDays: number;
  goalDays: number;
  rankName: string;
}
export interface TodaySummary {
  answered: number;
  correct: number;
  accuracyPct: number | null;
  goal: number;
}
export interface HomeV3 {
  nextStep: NextStep;
  route: RouteItem[];
  forYou: ForYouItem[];
  /** Eski sunucuda yok. */
  week?: WeekSummary;
  today?: TodaySummary;
}

// ── Haftalık plan (Doc 49/12 F8-A; API: plan.service.ts) — karar sunucuda ──
export type PlanPhase = "build" | "exam_mode" | "taper";
export type PlanItemKind = "topic" | "review" | "mock";
export type PlanItemStatus = "pending" | "done" | "skipped";
export interface PlanItem {
  id: string;
  kind: PlanItemKind;
  topicId: string | null;
  topicName: string | null;
  courseName: string | null;
  targetMinutes: number;
  targetQuestions: number;
  doneMinutes: number;
  doneQuestions: number;
  remainingMinutes: number;
  status: PlanItemStatus;
}
export interface PlanSummary {
  targetMinutes: number;
  doneMinutes: number;
  targetQuestions: number;
  doneQuestions: number;
  pct: number;
}
export interface PlanWeek {
  weekStart: string;
  phase: PlanPhase;
  state: "past" | "current" | "future";
  /** Ücretsiz planda gelecek haftalar kilitli: kalem listesi boş gelir. */
  locked: boolean;
  summary: PlanSummary;
  itemCount: number;
  items: PlanItem[];
}
export interface Plan {
  id: string;
  examDate: string | null;
  examTypeId: string | null;
  weeklyMinutes: number;
  horizonWeeks: number;
  createdAt: string;
  revisedAt: string | null;
  currentWeekStart: string;
  phase: PlanPhase;
  ended: boolean;
  coverage: { topics: number; syllabusTopics: number; pctOfSyllabus: number };
  thisWeek: PlanWeek & { summary: PlanSummary & { offPlanQuestions: number } };
  weeks: PlanWeek[];
  nextItem: PlanItem | null;
  premiumLocked: boolean;
  suggestions: ("exam_date" | "premium")[];
}
export interface PlanBrief {
  exists: true;
  phase: PlanPhase;
  weekStart: string;
  summary: PlanSummary;
  nextItem: {
    id: string;
    kind: PlanItemKind;
    topicId: string | null;
    topicName: string | null;
    remainingMinutes: number;
  } | null;
  /** Bu haftanın kalemleri (vardiya listesi — Doc 49/13); eski sunucuda alan yok. */
  items?: Pick<
    PlanItem,
    | "id"
    | "kind"
    | "topicId"
    | "topicName"
    | "courseName"
    | "targetMinutes"
    | "doneMinutes"
    | "targetQuestions"
    | "doneQuestions"
    | "remainingMinutes"
    | "status"
  >[];
  ended: boolean;
}
export interface PlanDefaults {
  examTypeId: string | null;
  examTypeName: string | null;
  examDate: string | null;
  examDateSource: "personal" | "official" | null;
  suggestedWeeklyMinutes: number;
  dailyMinutes: number | null;
}

// ── Ders odası / konu odası (Doc 49/14; API rooms.service.ts) — band ve cümleler sunucuda ──
export type Band = "new" | "sparse" | "weak" | "normal" | "strong";
export interface RoomTopic {
  id: string;
  name: string;
  solved: number;
  accuracyPct: number | null;
  band: Band;
  inPlanThisWeek: boolean;
  isPremium: boolean;
  isLaw: boolean;
  lawSlug: string | null;
  wrongCount: number;
  favoriteCount: number;
  /** Yayındaki ünite özetleri; tek ünite varsa `firstSlug` doğrudan açılır. */
  units: { count: number; read: number; firstSlug: string | null };
  /** Yayındaki konu anlatımı dersleri (Doc 57); üniteden bağımsız. Eski sunucuda alan yok. */
  lessons?: { count: number; read: number };
  /** "24 soru · 4 ünite özeti · 6 yanlış" — sunucu kurar. */
  note: string;
  /** Bilgi kartları sayımı (Doc 56); bayrak kapalıyken ve eski sunucuda yok. */
  flashcards?: FlashcardRoomCounts | null;
  children: Omit<RoomTopic, "children">[];
}
export interface CourseRoom {
  course: { id: string; name: string; icon: string | null };
  summary: {
    solved: number;
    correct: number;
    accuracyPct: number | null;
    band: Band;
    examWeightPercent: number | null;
    /** "Sınavda %30 · … ile ortak" — ağırlık bölümündür; sunucu kurar. */
    examWeightLabel?: string | null;
    weakest: {
      topicId: string;
      name: string;
      accuracyPct: number | null;
    } | null;
  };
  coach: string | null;
  topics: RoomTopic[];
  tools: {
    wrongCount: number;
    favoriteCount: number;
    summaryUnitCount: number;
    /** Yayındaki konu anlatımı dersi sayısı (Doc 57); eski sunucuda alan yok. */
    lessonCount?: number;
    legislation: { slug: string; name: string; articleCount: number }[];
    /** Dersin bilgi kartları (Doc 56 karar B: "Konu oku" üçüncü bölüm). */
    flashcards?: FlashcardRoomCounts | null;
  };
}
/** Çalış ana ekranı / Kütüphane (Doc 49/17) — `/me/study`. Sıralama ve künye sunucuda. */
export interface StudyCourse {
  id: string;
  name: string;
  icon: string | null;
  weightPercent: number;
  solved: number;
  accuracyPct: number | null;
  band: Band;
  wrongCount: number;
  favoriteCount: number;
  summaryUnitCount: number;
  note: string;
}
export interface StudyHub {
  module: { id: string; name: string } | null;
  resume: {
    sessionId: string;
    scopeName: string;
    answered: number;
    total: number;
    detail: string;
  } | null;
  courses: StudyCourse[];
  totals: {
    wrongCount: number;
    favoriteCount: number;
    /** Vadesi gelen kart, tüm dersler (Doc 56); eski sunucuda yok. */
    flashcardsDue?: number;
  };
}
export interface TopicRoom {
  topic: {
    id: string;
    name: string;
    courseId: string;
    courseName: string;
    isPremium: boolean;
  };
  summary: {
    solved: number;
    correct: number;
    accuracyPct: number | null;
    band: Band;
    inPlanThisWeek: boolean;
    planRemainingMinutes: number | null;
  };
  coach: string | null;
  wrongCount: number;
  favoriteCount: number;
  legislation: {
    slug: string | null;
    name: string | null;
    articleCount: number;
    articleRange: string | null;
  } | null;
  /** Bilgi kartları sayımı (Doc 56); yoksa satır çizilmez. */
  flashcards?: FlashcardRoomCounts | null;
}

/** `GET /public/questions/:id/share` (F10-P): cevapsız paylaşılan soru; anahtar/açıklama/kaynak etiketi yok. */
export interface SharedQuestion {
  questionId: string;
  versionId: string;
  stem: string;
  mediaUrl: string | null;
  options: { id: string; label: string; text: string }[];
  difficulty: "easy" | "medium" | "hard";
  relatedArticleRef: {
    lawSlug: string;
    no: string;
    slug: string;
    label: string;
    legislationSlug: string | null;
  } | null;
  courseName: string;
  topicName: string;
}
