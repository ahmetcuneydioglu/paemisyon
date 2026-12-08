/**
 * Doc 62 — madde BAŞLIKLARINI plan dosyasından yazar. Yalnız `law_articles.title` değişir;
 * madde metnine, sürümüne, doğrulama tarihine DOKUNMAZ (başlık değişikliği özet/kart eskimesi doğurmaz).
 *
 * Plan: docs/62-banka-kusur-taramasi/05-baslik-plani.json (madde-baslik-karsilastir.ts çıktısından türetilir).
 * Her satır: { id, mevzuat, no, banka, yeni, tur }. `tur` = bozuk | dipnot-artigi | kirpik | govde-cumlesi | bos | atla.
 *
 * Güvenlik: varsayılan KURU; satır ancak bankadaki bugünkü başlık plandaki `banka` değeriyle AYNIYSA yazılır
 * (arada değişmişse atlanır); eski değerler docs/62-banka-kusur-taramasi/baslik-yedek.jsonl dosyasına eklenir.
 *
 *   TUR=bozuk,dipnot-artigi,kirpik,govde-cumlesi npx tsx --env-file=.env scripts/madde-baslik-yaz.ts [--yaz]
 *   Geri alma: baslik-yedek.jsonl satırlarındaki `eski` değerleri aynı betikle plan gibi verilebilir.
 */
import { PrismaClient } from '@prisma/client';
import { appendFileSync, readFileSync } from 'fs';
import { join } from 'path';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });
const DOC = join(__dirname, '../../../docs/62-banka-kusur-taramasi');

type Satir = { id: string; mevzuat: string; no: string; banka: string | null; yeni: string | null; tur: string };

(async () => {
  const YAZ = process.argv.includes('--yaz');
  const turler = (process.env.TUR ?? '').split(',').filter(Boolean);
  if (!turler.length || turler.includes('atla')) throw new Error('TUR zorunlu (bozuk,dipnot-artigi,kirpik,govde-cumlesi,bos); "atla" yazılmaz');
  const plan: Satir[] = (JSON.parse(readFileSync(process.env.PLAN ?? join(DOC, '05-baslik-plani.json'), 'utf8')) as Satir[]).filter((s) => turler.includes(s.tur));
  const bugun = await p.lawArticle.findMany({ where: { id: { in: plan.map((s) => s.id) } }, select: { id: true, title: true } });
  const simdiki = new Map(bugun.map((a) => [a.id, a.title?.trim() || null]));
  const yazilacak = plan.filter((s) => simdiki.has(s.id) && simdiki.get(s.id) === (s.banka?.trim() || null) && (s.yeni?.trim() || null) !== simdiki.get(s.id));
  const sayim: Record<string, number> = {};
  for (const s of yazilacak) sayim[s.mevzuat] = (sayim[s.mevzuat] ?? 0) + 1;
  console.log(`plan ${plan.length} · yazılacak ${yazilacak.length} · atlanan ${plan.length - yazilacak.length} (başlık arada değişmiş ya da zaten aynı)`);
  for (const [m, n] of Object.entries(sayim).sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(4)}  ${m}`);
  if (!YAZ) { console.log('(KURU ÇALIŞMA — --yaz ile uygulanır)'); return; }

  const zaman = new Date().toISOString();
  appendFileSync(join(DOC, 'baslik-yedek.jsonl'), yazilacak.map((s) => JSON.stringify({ zaman, id: s.id, mevzuat: s.mevzuat, no: s.no, tur: s.tur, eski: simdiki.get(s.id), yeni: s.yeni?.trim() || null })).join('\n') + '\n');
  let n = 0;
  for (let i = 0; i < yazilacak.length; i += 100) {
    const dilim = yazilacak.slice(i, i + 100);
    await p.$transaction(dilim.map((s) => p.$executeRaw`update law_articles set title = ${s.yeni?.trim() || null} where id = ${s.id}::uuid`));
    n += dilim.length;
  }
  console.log(`✓ ${n} başlık yazıldı · yedek: docs/62-banka-kusur-taramasi/baslik-yedek.jsonl`);
})().finally(() => p.$disconnect());
