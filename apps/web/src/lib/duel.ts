/**
 * Düello (Doc 59) — sunucu sözleşmesi (apps/api/src/modules/duel) ve SAF saat/biçim yardımcıları.
 * Tipler mobildekiyle birebirdir (apps/app/src/features/duel/types.ts); istemci kural bilmez.
 */

export type DuelPhase =
  "lobby" | "countdown" | "question" | "reveal" | "finished" | "cancelled";
export type DuelKind = "duel" | "room";
export type DuelScopeKind = "mixed" | "course" | "topic";
export interface DuelScope {
  kind: DuelScopeKind;
  id: string | null;
}

export interface DuelPlayer {
  userId: string;
  name: string;
  avatarUrl: string | null;
  isHost: boolean;
  isReady: boolean;
  /** Maçtan ayrıldı (bağlantı kopması değil). */
  left: boolean;
  /** Yalnız kapanmış soruların toplamı. */
  score: number;
  correctCount: number;
  /** Açık soruyu cevapladı mı? Hangi şık olduğu kapanışa kadar gelmez. */
  answered: boolean;
  placement: number | null;
  outcome: "win" | "loss" | "draw" | null;
  xp: number | null;
  ratingDelta: number | null;
  wrongCount: number;
  blankCount: number;
  avgAnswerMs: number | null;
}

export interface DuelQuestion {
  index: number;
  stem: string;
  mediaUrl: string | null;
  options: { id: string; label: string; text: string }[];
}

export interface DuelReveal {
  correctOptionId: string;
  results: {
    userId: string;
    optionId: string | null;
    isCorrect: boolean;
    points: number;
  }[];
}

/** Herkese aynı giden anlık görüntü (GET cevabı ve Realtime yayını). */
export interface DuelSnapshot {
  matchId: string;
  kind: DuelKind;
  phase: DuelPhase;
  seq: number;
  serverNow: string;
  phaseStartedAt: string | null;
  phaseEndsAt: string | null;
  index: number;
  questionCount: number;
  secondsPerQuestion: number;
  maxPlayers: number;
  name: string | null;
  isPublic: boolean;
  code: string | null;
  codeExpiresAt: string | null;
  scope: DuelScope;
  players: DuelPlayer[];
  question: DuelQuestion | null;
  reveal: DuelReveal | null;
}

/** İstemcideki maç durumu: anlık görüntü + benim seçimim + sunucu saat farkı. */
export interface DuelState extends DuelSnapshot {
  myOptionId: string | null;
  /** sunucu − cihaz (ms); sayaçlar bununla sunucu saatine göre çizilir. */
  offsetMs: number;
}

export interface DuelInvitation {
  id: string;
  userId: string;
  name: string;
  avatarUrl: string | null;
  scope: DuelScope;
  roomId: string | null;
  expiresAt: string;
}

export interface DuelStats {
  duels: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number | null;
  currentStreak: number;
  bestStreak: number;
  /** ORTAK lig puanı (1'e 1 + salon). */
  rating: number;
  rooms: number;
  roomWins: number;
  correctTotal: number;
  avgAnswerMs: number | null;
  xpEarned: number;
}

export interface DuelHub {
  daily: {
    limit: number;
    used: number;
    remaining: number | null;
    isPremium: boolean;
  };
  activeMatchId: string | null;
  settings?: { discoverable: boolean };
  friendRequestCount?: number;
  invitations: { incoming: DuelInvitation[]; outgoing: DuelInvitation[] };
  /** Ortak lig kartı: iki modun toplamı (salonda galibiyet = birincilik). */
  league: {
    rating: number;
    played: number;
    wins: number;
    winRate: number | null;
  };
  stats: DuelStats;
  rules: {
    duel: {
      questionCount: number;
      secondsPerQuestion: number;
      players: number;
    };
    room: {
      minPlayers: number;
      maxPlayers: number;
      questionCounts: number[];
      secondsOptions: number[];
    };
    searchTimeoutMs: number;
  };
}

export type DuelQueueStatus =
  | { status: "idle" }
  | { status: "timeout" }
  | { status: "matched"; matchId: string }
  | { status: "searching"; since: string; timeoutAt: string };

export interface DuelPlayerRow {
  userId: string;
  name: string;
  avatarUrl: string | null;
  online: boolean;
  inMatch: boolean;
  invited: boolean;
  /** Aynı sınava hazırlanıyor mu? Değilse davet edilemez. Eski sunucuda alan yok (aynı sayılır). */
  sameExam?: boolean;
  /** Arkadaşlık durumu: arkadaş · ben istedim · o istedi · yok. Eski sunucuda alan yok. */
  friend?: "friend" | "sent" | "received" | "none";
  rating: number;
  winRate: number | null;
}

export interface DuelOpenRoom {
  matchId: string;
  name: string;
  players: number;
  maxPlayers: number;
  scopeLabel: string;
  questionCount: number;
  secondsPerQuestion: number;
}

export interface DuelLeaderboardRow {
  rank: number;
  userId: string;
  name: string;
  avatarUrl: string | null;
  isMe: boolean;
  points: number;
  wins: number;
  played: number;
  winRate: number | null;
}

export interface DuelLeaderboard {
  period: "week" | "month" | "all";
  pointsLabel: string;
  total: number;
  top: DuelLeaderboardRow[];
  me: DuelLeaderboardRow | null;
  nextLine: string;
}

export interface DuelReviewItem {
  index: number;
  stem: string;
  mediaUrl: string | null;
  options: { id: string; label: string; text: string }[];
  correctOptionId: string;
  myOptionId: string | null;
  myElapsedMs: number | null;
  explanation: string | null;
  relatedArticleRef: {
    lawSlug: string;
    no: string;
    slug: string;
    label: string;
    legislationSlug: string | null;
  } | null;
}

export interface DuelReview {
  matchId: string;
  questionCount: number;
  wrongCount: number;
  items: DuelReviewItem[];
}

export interface DuelRoomInput {
  name?: string;
  isPublic?: boolean;
  scopeKind?: DuelScopeKind;
  scopeId?: string;
  questionCount?: number;
  secondsPerQuestion?: number;
  maxPlayers?: number;
}

export interface DuelFriends {
  friends: DuelPlayerRow[];
  incoming: DuelPlayerRow[];
  outgoing: DuelPlayerRow[];
}

export type DuelReportReason =
  "room_name" | "player_name" | "behavior" | "other";
export interface DuelReportInput {
  matchId: string;
  /** Şikâyet edilen oyuncu; salon adı şikâyetinde gönderilmez. */
  userId?: string;
  reason: DuelReportReason;
  message?: string;
}

export interface DuelBlockedPlayer {
  userId: string;
  name: string;
  avatarUrl: string | null;
}

// ── Saat ve biçim (apps/app/src/features/duel/clock.ts ile aynı) ─────────────────────────────
/**
 * Düello saati — SAF. Sayaç cihaz saatine değil sunucu saatine göre çizilir:
 * `offsetMs = sunucu − cihaz`. Karar sunucudadır; bu yalnız gösterimdir.
 */

/** Son kaç saniyede sayaç dikkat rengine geçer. */
export const URGENT_SECONDS = 5;

export interface ClockInput {
  phase: DuelPhase;
  phaseStartedAt: string | null;
  phaseEndsAt: string | null;
  offsetMs: number;
}

export interface ClockView {
  /** Fazın bitmesine kalan süre (ms), 0'ın altına inmez. */
  remainingMs: number;
  /** Ekranda yazan saniye: 0,1 sn kala da "1" görünür, süre bitince "0". */
  seconds: number;
  /** Kalan / toplam (1 → 0); ilerleme çubuğu. */
  fraction: number;
  /** Açık soruda son saniyeler. */
  urgent: boolean;
  /** Yerel saate göre faz süresi doldu (sunucudan yeni durum bekleniyor). */
  expired: boolean;
}

export function clockView(input: ClockInput, deviceNow: number): ClockView {
  const end = input.phaseEndsAt ? Date.parse(input.phaseEndsAt) : null;
  const start = input.phaseStartedAt ? Date.parse(input.phaseStartedAt) : null;
  if (end == null || start == null)
    return {
      remainingMs: 0,
      seconds: 0,
      fraction: 0,
      urgent: false,
      expired: false,
    };
  const now = deviceNow + input.offsetMs;
  const total = Math.max(1, end - start);
  const remainingMs = Math.max(0, Math.min(total, end - now));
  const seconds = Math.ceil(remainingMs / 1000);
  return {
    remainingMs,
    seconds,
    fraction: remainingMs / total,
    urgent:
      input.phase === "question" &&
      seconds <= URGENT_SECONDS &&
      remainingMs > 0,
    expired: now >= end,
  };
}

/**
 * Saat farkı tahmini. Ölçüm = gerçek fark − ağ gecikmesi olduğundan her ölçüm gerçeğin ALTINDA
 * kalır; en iyi tahmin gelen ölçümlerin en büyüğüdür (gecikmesi en az olan örnek).
 */
export function mergeOffset(
  previous: number | null,
  serverNow: string,
  deviceNow: number,
): number {
  const measured = Date.parse(serverNow) - deviceNow;
  return previous == null ? measured : Math.max(previous, measured);
}

/** "0:12" — arama süresi, davet geri sayımı. */
export function mmss(ms: number): string {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** 7400 → "7,4 sn" */
export function seconds1(ms: number | null | undefined): string {
  if (ms == null) return "–";
  return `${(ms / 1000).toFixed(1).replace(".", ",")} sn`;
}

/** 1036 → "1.036" (tr-TR; sunucu ve tarayıcıda aynı çıktı için elle). */
export function points(n: number): string {
  const s = String(Math.abs(Math.trunc(n))).replace(
    /\B(?=(\d{3})+(?!\d))/g,
    ".",
  );
  return n < 0 ? `−${s}` : s;
}

export function signed(n: number): string {
  return n > 0 ? `+${points(n)}` : n < 0 ? points(n) : "0";
}
