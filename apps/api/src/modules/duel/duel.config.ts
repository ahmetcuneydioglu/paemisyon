/**
 * Düello kuralları — TEK yer (Doc 59). Puanlama, süre, XP ve sınırlar buradan okunur;
 * `app_settings` ile ezilebilenler `SETTING_KEYS.duel*` anahtarlarıdır (bayrak, günlük hak).
 * İstemci kural bilmez: bu değerler hub cevabında (`/me/duel`) hazır metin/sayı olarak gider.
 */
export const DUEL_RULES = {
  // Soru başına 30 sn (29 Kas 2026, canlı son tur: 20 sn okumaya yetmiyordu).
  duel: { questionCount: 10, secondsPerQuestion: 30, players: 2 },
  room: {
    minPlayers: 3,
    maxPlayers: 8,
    questionCounts: [10, 15, 20] as const,
    secondsOptions: [15, 20, 30] as const,
    quick: { questionCount: 10, secondsPerQuestion: 30, maxPlayers: 8 },
  },
  /** Senkron geri sayım (maç başı). */
  countdownMs: 3_000,
  /** Soru kapanışı ile sonraki soru arası: doğru cevap + sıralama gösterimi. */
  revealMs: 3_500,
  /** Ağ gecikmesi payı: süre bitiminden sonra bu kadar geç gelen cevap kabul edilir. */
  answerGraceMs: 400,
  score: {
    correct: 100,
    /** Doğru cevapta kalan süre oranıyla çarpılır; herkese aynı formül. */
    maxSpeedBonus: 50,
  },
  xp: {
    duel: { win: 60, draw: 25, loss: 10 },
    /** Salon: sıra → XP; listede olmayan sıra `other` alır. */
    room: { byPlacement: [100, 70, 50] as readonly number[], other: 15 },
  },
  /**
   * Lig puanı ORTAKTIR: 1'e 1 ve salon aynı puana işler. `roomFactor`: eşit güçte rakiplere karşı
   * salon birinciliği, 1'e 1 galibiyetin (k/2) bu katını kazandırır (1,5 → +18; sonuncu −18).
   */
  rating: { start: 1000, k: 24, floor: 100, roomFactor: 1.5 },
  queue: {
    /** İstemci yoklaması bu kadar uzatır; yoklamayan kayıt düşer. */
    heartbeatMs: 10_000,
    /** Bu süre sonunda istemci "rakip bulunamadı, tekrar dene" gösterir. */
    searchTimeoutMs: 45_000,
  },
  /** Çevrimiçi kişiye davet 60 sn; çevrimdışıysa bildirimle gider ve 10 dk geçerlidir. */
  invite: { ttlMs: 60_000, offlineTtlMs: 10 * 60_000 },
  /** Düello ekranı açıkken yarım dakikada bir sinyal gelir; bu süre içinde sinyali olan çevrimiçidir. */
  onlineMs: 90_000,
  code: { ttlMs: 10 * 60_000, length: 6 },
  /** Bu kadar süre başlamayan lobi süpürücü tarafından kapatılır. */
  lobbyTtlMs: 15 * 60_000,
  /**
   * Süreli maçta okunabilir soru (kök + beş şıkkın toplam karakteri). Sınır SÜREYE bağlıdır: 15 sn'de
   * 350, 20 ve 30 sn'de 450 — 30 sn uzun soru için değil DÜŞÜNMEK içindir (varsayılan süre 30'a
   * çıkarken tavan 650'ye çıkarılmadı). Dar konuda kısa soru yetmezse `ceilingChars`'a kadar gevşer
   * (maç kurulamamaktansa biraz uzun soru). Tek şıkkı `maxOptionChars`'ı aşan soru hiç girmez.
   */
  /**
   * Ev sahibi oyuncu (Doc 59 §14). İNSAN ÖNCELİKLİDİR: arayan önce gerçek rakip bekler; `afterMs`
   * aralığından o aramaya düşen süre içinde kimse çıkmazsa boştaki bir bot rakip olur (süre her
   * aramada farklıdır: hep aynı saniyede gelen rakip düzen belli eder). `awake`: botların çevrimiçi olduğu saatler (TR,
   * [from, to) — gece yarısını aşar). Cevap süresi ve doğruluk `duel-bot.logic.ts`'te bu sayılardan türer.
   */
  bot: {
    afterMs: { min: 8_000, max: 20_000 },
    /**
     * Aynı aday aynı botla ART ARDA oynamaz ve bu süre içinde oynadığı bot ona yeniden çıkmaz
     * (eşleşmede kesin kural). Rövanş davetinde: bu süre içinde bir maç varsa `rematchPct`
     * olasılıkla kabul, iki ve üstü maç varsa ret.
     */
    repeatWindowMs: 30 * 60_000,
    rematchPct: 50,
    awake: { fromHour: 7, toHour: 1 },
    /** Soruya cevap süresi aralığı; rakip cevapladıysa en geç `afterOpponentMs` aralığı kadar sonra. */
    answerMs: { min: 6_000, max: 22_000 },
    afterOpponentMs: { min: 1_500, max: 5_000 },
    /** Doğruluk yüzdesi: taban `duel_bots.skill`; rakibin lig puanı başlangıcın her 20 üstü için +1. */
    skill: { min: 40, max: 85, ratingPerPoint: 20 },
    /** Davete cevap gecikmesi. */
    inviteReplyMs: { min: 3_000, max: 7_000 },
  },
  question: {
    charsBySeconds: { 15: 350, 20: 450, 30: 450 } as Readonly<Record<number, number>>,
    ceilingChars: 650,
    maxOptionChars: 120,
  },
} as const;

/** Soru başına süreye göre karakter tavanı; tabloda olmayan süre, kendinden küçük en yakın basamağı alır. */
export function duelMaxQuestionChars(seconds: number): number {
  const t = DUEL_RULES.question.charsBySeconds;
  const basamak = Object.keys(t)
    .map(Number)
    .sort((a, b) => a - b);
  let secilen = basamak[0];
  for (const b of basamak) if (b <= seconds) secilen = b;
  return Math.min(t[secilen], DUEL_RULES.question.ceilingChars);
}

export const DUEL_FREE_DAILY_LIMIT_DEFAULT = 5;
export const DUEL_ENABLED_DEFAULT = false;
/** Ev sahibi oyuncular kapalı başlar; panelden açılır (Ayarlar › Düello). */
export const DUEL_BOTS_ENABLED_DEFAULT = false;
/** Bot maçı ücretsiz adayın günlük hakkından düşer mi? Varsayılan: düşmez. */
export const DUEL_BOT_COUNTS_DAILY_DEFAULT = false;

/** Bayrak kapalıyken yalnız admin ve beta rolleri görür (bilgi kartlarıyla aynı kalıp). */
export function duelAcik(anahtar: boolean, roles: readonly string[]): boolean {
  return anahtar || roles.includes('admin') || roles.includes('beta');
}

export const duelTopic = (matchId: string) => `duel:${matchId}`;
export const duelUserTopic = (userId: string) => `duel-user:${userId}`;
