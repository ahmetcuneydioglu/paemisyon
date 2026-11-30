import { createHash } from 'node:crypto';
import { DUEL_RULES } from './duel.config';

/**
 * Ev sahibi oyuncunun saf karar mantığı (Doc 59 §14). Rastgelelik DURUMSUZDUR: her karar
 * (maç, soru, bot) üçlüsünün özetinden türer. Böylece sunucu yeniden başlasa da, iki sunucu örneği
 * aynı maça baksa da bot aynı soruya aynı saniyede aynı cevabı verir; saklanacak plan yoktur.
 */

/** Anahtardan [0, 1) aralığında kararlı sayı. */
export function hash01(key: string): number {
  return createHash('sha256').update(key).digest().readUInt32BE(0) / 0x1_0000_0000;
}

const arada = (min: number, max: number, f: number) => Math.round(min + (max - min) * f);

/** Botlar şu an "uyanık" mı? Saat aralığı Türkiye saatiyledir ve gece yarısını aşabilir. */
export function botAwake(now: Date, awake = DUEL_RULES.bot.awake): boolean {
  const saat = (now.getUTCHours() + 3) % 24;
  return awake.fromHour <= awake.toHour
    ? saat >= awake.fromHour && saat < awake.toHour
    : saat >= awake.fromHour || saat < awake.toHour;
}

/** Bu maçtaki doğruluk yüzdesi: taban beceri, rakibin lig puanına göre kayar ve sınırlanır. */
export function botSkill(base: number, opponentRating: number | null): number {
  const k = DUEL_RULES.bot.skill;
  const fark =
    ((opponentRating ?? DUEL_RULES.rating.start) - DUEL_RULES.rating.start) / k.ratingPerPoint;
  return Math.max(k.min, Math.min(k.max, Math.round(base + fark)));
}

/**
 * Bot bu soruya, soru açıldıktan kaç ms sonra cevap verir? İki özetin ortalaması: uçlar seyrek,
 * orta sık (insan dağılımına benzer). Süre kısaysa (15 sn'lik maç) aralık süreye sığdırılır.
 */
export function botAnswerDelayMs(
  matchId: string,
  index: number,
  botId: string,
  seconds: number,
): number {
  const a = DUEL_RULES.bot.answerMs;
  const tavan = Math.max(a.min, Math.min(a.max, seconds * 1000 - 4_000));
  const f =
    (hash01(`sure-a:${matchId}:${index}:${botId}`) +
      hash01(`sure-b:${matchId}:${index}:${botId}`)) /
    2;
  return arada(Math.min(a.min, tavan), tavan, f);
}

/** Rakip cevapladıktan sonra botun en geç bekleyeceği süre (soru boşuna açık kalmasın). */
export function botReactionMs(matchId: string, index: number, botId: string): number {
  const r = DUEL_RULES.bot.afterOpponentMs;
  return arada(r.min, r.max, hash01(`tepki:${matchId}:${index}:${botId}`));
}

/**
 * Cevap vakti geldi mi? `elapsedMs`: sorunun açılışından bu yana; `opponentElapsedMs`: rakibin
 * cevapladığı an (cevaplamadıysa null).
 */
export function botDue(
  p: { matchId: string; index: number; botId: string; seconds: number },
  elapsedMs: number,
  opponentElapsedMs: number | null,
): boolean {
  const plan = botAnswerDelayMs(p.matchId, p.index, p.botId, p.seconds);
  const hedef =
    opponentElapsedMs == null
      ? plan
      : Math.min(plan, opponentElapsedMs + botReactionMs(p.matchId, p.index, p.botId));
  return elapsedMs >= hedef;
}

/** Botun seçtiği şık: beceri yüzdesi kadar olasılıkla doğru, değilse yanlışlardan biri. */
export function botPick(
  p: { matchId: string; index: number; botId: string },
  skill: number,
  correctOptionId: string,
  optionIds: readonly string[],
): string {
  if (hash01(`dogru:${p.matchId}:${p.index}:${p.botId}`) * 100 < skill) return correctOptionId;
  const yanlis = optionIds.filter((id) => id !== correctOptionId).sort();
  if (yanlis.length === 0) return correctOptionId;
  return yanlis[Math.floor(hash01(`yanlis:${p.matchId}:${p.index}:${p.botId}`) * yanlis.length)];
}

/** Bu aramada bot kaç ms sonra devreye girer? Arama (aday + başlangıç anı) başına sabittir. */
export function botWaitMs(userId: string, enqueuedAt: Date): number {
  const a = DUEL_RULES.bot.afterMs;
  return arada(a.min, a.max, hash01(`bekle:${userId}:${enqueuedAt.getTime()}`));
}

/**
 * Davet kabul edilir mi? `recentMatches`: davet edenle `repeatWindowMs` içinde oynanan maç sayısı.
 * İlk davet kabul; rövanş `rematchPct` olasılıkla; art arda ikinci rövanş hep ret.
 */
export function botAcceptsInvite(invitationId: string, recentMatches: number): boolean {
  if (recentMatches <= 0) return true;
  if (recentMatches >= 2) return false;
  return hash01(`rovans:${invitationId}`) * 100 < DUEL_RULES.bot.rematchPct;
}

/** Davete kaç ms sonra cevap verilir? */
export function botInviteReplyMs(invitationId: string): number {
  const r = DUEL_RULES.bot.inviteReplyMs;
  return arada(r.min, r.max, hash01(`davet:${invitationId}`));
}
