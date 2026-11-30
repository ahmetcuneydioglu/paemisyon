import { DUEL_RULES } from './duel.config';
import {
  botAnswerDelayMs,
  botAcceptsInvite,
  botAwake,
  botDue,
  botInviteReplyMs,
  botPick,
  botSkill,
  botWaitMs,
  hash01,
} from './duel-bot.logic';

const p = (i: number) => ({ matchId: 'm-1', index: i, botId: 'b-1', seconds: 30 });

describe('ev sahibi oyuncu mantığı', () => {
  it('hash01 kararlı ve [0,1) aralığında', () => {
    expect(hash01('x')).toBe(hash01('x'));
    for (let i = 0; i < 200; i++) {
      const v = hash01(`k${i}`);
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('uyanıklık: 07.00–01.00 TR, gece yarısını aşar', () => {
    const tr = (saat: number) => new Date(Date.UTC(2026, 11, 1, (saat - 3 + 24) % 24, 30));
    expect(botAwake(tr(7))).toBe(true);
    expect(botAwake(tr(13))).toBe(true);
    expect(botAwake(tr(23))).toBe(true);
    expect(botAwake(tr(0))).toBe(true);
    expect(botAwake(tr(1))).toBe(false);
    expect(botAwake(tr(4))).toBe(false);
    expect(botAwake(tr(6))).toBe(false);
  });

  it('beceri rakibe göre kayar ve sınırlanır', () => {
    expect(botSkill(60, null)).toBe(60);
    expect(botSkill(60, 1000)).toBe(60);
    expect(botSkill(60, 1200)).toBe(70);
    expect(botSkill(60, 800)).toBe(50);
    expect(botSkill(60, 3000)).toBe(DUEL_RULES.bot.skill.max);
    expect(botSkill(60, 100)).toBe(DUEL_RULES.bot.skill.min);
  });

  it('cevap süresi aralıkta kalır; kısa sürede süreye sığar', () => {
    for (let i = 0; i < 300; i++) {
      const d = botAnswerDelayMs(`m${i}`, i % 10, 'b', 30);
      expect(d).toBeGreaterThanOrEqual(6_000);
      expect(d).toBeLessThanOrEqual(22_000);
      const kisa = botAnswerDelayMs(`m${i}`, i % 10, 'b', 15);
      expect(kisa).toBeGreaterThanOrEqual(6_000);
      expect(kisa).toBeLessThanOrEqual(11_000);
    }
  });

  it('rakip cevapladıysa bot en geç tepki süresi kadar bekler', () => {
    const plan = botAnswerDelayMs('m-1', 0, 'b-1', 30);
    expect(botDue(p(0), plan - 1, null)).toBe(false);
    expect(botDue(p(0), plan, null)).toBe(true);
    // rakip 1. saniyede cevapladı: en geç 1 + 5 = 6. saniyede bot da cevaplar
    expect(botDue(p(0), 1_000 + DUEL_RULES.bot.afterOpponentMs.max, 1_000)).toBe(true);
    expect(botDue(p(0), 1_000 + DUEL_RULES.bot.afterOpponentMs.min - 1, 1_000)).toBe(false);
  });

  it('doğruluk oranı beceriye yakınsar; yanlış cevap hep geçerli bir şıktır', () => {
    const siklar = ['a', 'b', 'c', 'd', 'e'];
    let dogru = 0;
    const n = 4000;
    for (let i = 0; i < n; i++) {
      const sec = botPick({ matchId: `m${i}`, index: i % 10, botId: 'b' }, 60, 'c', siklar);
      expect(siklar).toContain(sec);
      if (sec === 'c') dogru++;
    }
    expect(dogru / n).toBeGreaterThan(0.56);
    expect(dogru / n).toBeLessThan(0.64);
    expect(botPick({ matchId: 'm', index: 0, botId: 'b' }, 100, 'c', siklar)).toBe('c');
    expect(botPick({ matchId: 'm', index: 0, botId: 'b' }, 0, 'c', siklar)).not.toBe('c');
  });

  it('bekleme süresi 8–20 saniye, aramadan aramaya değişir, aynı aramada sabit', () => {
    const t = new Date(Date.UTC(2026, 11, 1, 10));
    const degerler = new Set<number>();
    for (let i = 0; i < 200; i++) {
      const d = botWaitMs(`u${i}`, t);
      expect(d).toBeGreaterThanOrEqual(8_000);
      expect(d).toBeLessThanOrEqual(20_000);
      degerler.add(Math.round(d / 1000));
    }
    expect(degerler.size).toBeGreaterThan(8);
    expect(botWaitMs('u', t)).toBe(botWaitMs('u', t));
    expect(botWaitMs('u', t)).not.toBe(botWaitMs('u', new Date(t.getTime() + 1)));
  });

  it('rövanş: ilk davet kabul, rövanşın yarısı kabul, art arda ikincisi ret', () => {
    let kabul = 0;
    for (let i = 0; i < 2000; i++) {
      expect(botAcceptsInvite(`d${i}`, 0)).toBe(true);
      expect(botAcceptsInvite(`d${i}`, 2)).toBe(false);
      if (botAcceptsInvite(`d${i}`, 1)) kabul++;
    }
    expect(kabul / 2000).toBeGreaterThan(0.45);
    expect(kabul / 2000).toBeLessThan(0.55);
  });

  it('davet cevabı 3–7 saniye', () => {
    for (let i = 0; i < 100; i++) {
      const d = botInviteReplyMs(`d${i}`);
      expect(d).toBeGreaterThanOrEqual(3_000);
      expect(d).toBeLessThanOrEqual(7_000);
    }
  });
});
