/**
 * Doc 59 §14 — ev sahibi oyuncu (düello botu) ekler / listeler / açar-kapatır.
 *
 *   npx ts-node --transpile-only scripts/duel-bot-ekle.ts                       # liste (salt okuma)
 *   npx ts-node --transpile-only scripts/duel-bot-ekle.ts "Zeynep Kaya"         # kuru koşu
 *   npx ts-node --transpile-only scripts/duel-bot-ekle.ts "Zeynep Kaya" --skill 62 --uygula
 *   npx ts-node --transpile-only scripts/duel-bot-ekle.ts --kapat <userId> --uygula
 *   npx ts-node --transpile-only scripts/duel-bot-ekle.ts --ac <userId> --uygula
 *
 * Bot sıradan bir `users` satırıdır (+ `duel_bots`): Supabase Auth kaydı YOKTUR, giriş yapamaz.
 * Sınava bağlı değildir (preferredModuleId boş). E-posta adresi iç işaretidir; hiçbir gönderim
 * gitmesin diye kişi kaydı `suppressed` açılır. Botların devreye girmesi ayrıca paneldeki
 * "Düello: ev sahibi oyuncular" anahtarına bağlıdır.
 */
import { PrismaClient } from '@prisma/client';
import { randomBytes } from 'node:crypto';
import { uygunsuzAd } from '../src/common/uygunsuz-ad';

const base = process.env.DATABASE_URL!;
const url = base.includes('?') ? `${base}&connection_limit=1` : `${base}?connection_limit=1`;
const p = new PrismaClient({ datasources: { db: { url } } });

const args = process.argv.slice(2);
const uygula = args.includes('--uygula');
const deger = (ad: string) => {
  const i = args.indexOf(ad);
  return i >= 0 ? args[i + 1] : undefined;
};
const ad = args.find((a, i) => !a.startsWith('--') && !args[i - 1]?.match(/^--(skill|kapat|ac)$/));

const slug = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşü]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' })[c] ?? c)
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.|\.$/g, '');

async function liste() {
  const rows = await p.duelBot.findMany({
    orderBy: { createdAt: 'asc' },
    select: {
      userId: true,
      enabled: true,
      skill: true,
      user: {
        select: {
          displayName: true,
          duelSeenAt: true,
          duelStats: { select: { rating: true, duels: true, wins: true } },
        },
      },
    },
  });
  if (rows.length === 0) console.log('Kayıtlı ev sahibi oyuncu yok.');
  for (const r of rows) {
    const s = r.user.duelStats;
    console.log(
      `${r.userId}  ${r.enabled ? 'AÇIK  ' : 'KAPALI'}  beceri ${r.skill}  ${r.user.displayName.padEnd(20)}` +
        `  lig ${s?.rating ?? 1000}  maç ${s?.duels ?? 0}  galibiyet ${s?.wins ?? 0}`,
    );
  }
}

async function main() {
  const kapat = deger('--kapat');
  const ac = deger('--ac');
  if (kapat || ac) {
    const userId = (kapat ?? ac)!;
    const bot = await p.duelBot.findUnique({ where: { userId } });
    if (!bot) throw new Error('Bu kimlikte ev sahibi oyuncu yok.');
    console.log(`${userId}: ${bot.enabled ? 'AÇIK' : 'KAPALI'} → ${ac ? 'AÇIK' : 'KAPALI'}`);
    if (uygula) await p.duelBot.update({ where: { userId }, data: { enabled: !!ac } });
    else console.log('Kuru koşu. Yazmak için --uygula.');
    return;
  }
  if (!ad) return liste();

  const skill = Number(deger('--skill') ?? 60);
  if (!Number.isInteger(skill) || skill < 40 || skill > 85)
    throw new Error('--skill 40–85 arası tam sayı olmalı.');
  const temiz = ad.trim().replace(/\s+/g, ' ');
  if (temiz.split(' ').length < 2) throw new Error('Ad ve soyad birlikte verilmeli.');
  if (uygunsuzAd(temiz)) throw new Error('Bu ad süzgece takılıyor.');
  const email = `ev-sahibi.${slug(temiz)}@oyuncu.paemisyon.com`;
  const mevcut = await p.user.findUnique({ where: { email }, select: { id: true } });
  if (mevcut) throw new Error(`Bu adla ev sahibi oyuncu zaten var: ${mevcut.id}`);

  console.log(`Ad: ${temiz}\nİç adres: ${email}\nBeceri: %${skill}`);
  if (!uygula) {
    console.log('Kuru koşu. Yazmak için --uygula.');
    return;
  }
  const now = new Date();
  const id = await p.$transaction(async (tx) => {
    const u = await tx.user.create({
      data: { email, displayName: temiz, onboardingCompletedAt: now, emailVerifiedAt: now },
    });
    await tx.duelBot.create({ data: { userId: u.id, skill } });
    await tx.emailContact.create({
      data: {
        email,
        userId: u.id,
        displayName: temiz,
        source: 'manual',
        status: 'suppressed',
        unsubscribeToken: randomBytes(32).toString('base64url'),
      },
    });
    return u.id;
  });
  console.log(`Eklendi: ${id}`);
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => p.$disconnect());
