/**
 * Bankadaki madde BAŞLIKLARINI mevzuat.gov.tr konsolide metnindeki başlıklarla karşılaştırır (salt okur).
 *
 * Kaynakta bir maddenin başlığı, önceki maddenin bölümünün sonunda durur (`temizle().sondakiBaslik`).
 * Bu yüzden ilk maddenin başlığı çıkarılamaz; ayrıca son satır bazen kısım/bölüm adıdır. Çıktı ADAY
 * listesidir: yazmadan önce elle bakılır. Bu betik hiçbir şey yazmaz.
 *
 *   npx tsx --env-file=.env scripts/madde-baslik-karsilastir.ts <çıktı-dizini> [kanun-no …]
 * Çıktı: <çıktı-dizini>/03-madde-basliklari.md ve 03-madde-basliklari.json (makine okur plan taslağı)
 */
import { PrismaClient } from '@prisma/client';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';
import { kaynakGetir, temizle } from './lib/mevzuat-kaynak';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });

const norm = (s: string | null | undefined) => (s ?? '').toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g, ' ').trim();
const SUPHELI = /\(…\)|\(\.\.\.\)|^\(?\d+\)|Ek fıkra|Değişik|Mülga|İptal|Anayasa Mahkemesi|sayılı|[0-9]{3}|^[a-zçğıöşü]/;
/** Kısım/bölüm/kesim adı: madde başlığı değildir. */
const BOLUM = /^(?:(?:BİR|İK|ÜÇ|DÖRD|BEŞ|ALTI|YED|SEKİZ|DOKUZ|ON)\S*\s+)?(?:KISIM|BÖLÜM|KİTAP|KESİM|AYIRIM)\b|^[A-ZÇĞİÖŞÜ\s,]{12,}$/;

(async () => {
  const [dizin, ...yalniz] = process.argv.slice(2);
  if (!dizin) throw new Error('kullanım: madde-baslik-karsilastir.ts <çıktı-dizini> [kanun-no …]');
  mkdirSync(dizin, { recursive: true });
  const legs = await p.legislation.findMany({
    where: { deletedAt: null, ...(yalniz.length ? { number: { in: yalniz } } : {}) },
    select: { id: true, name: true, shortName: true, number: true,
      articles: { where: { deletedAt: null, status: 'published' }, select: { id: true, articleNo: true, title: true, sourceUrl: true }, orderBy: { sortKey: 'asc' } } },
    orderBy: { sortOrder: 'asc' },
  });
  await p.$disconnect();

  type Satir = { id: string; mevzuat: string; no: string; banka: string | null; kaynak: string | null };
  const bozuk: Satir[] = [], bos: Satir[] = [], farkli: Satir[] = [], kaynaksiz: Satir[] = [];
  const ozet: string[] = [], atlanan: string[] = [];

  for (const leg of legs) {
    if (!leg.articles.length) continue;
    const ad = leg.shortName ?? leg.name;
    const url = leg.articles.find((a) => /mevzuat\.gov\.tr/i.test(a.sourceUrl ?? ''))?.sourceUrl ?? '';
    const g = (k: string) => new RegExp(`${k}=(\\d+)`, 'i').exec(url)?.[1];
    if (!url || !(g('MevzuatNo') ?? leg.number)) { atlanan.push(`${ad}: kaynak mevzuat.gov.tr değil`); continue; }
    const k = kaynakGetir(g('MevzuatTur') ?? '1', g('MevzuatNo') ?? leg.number!, [g('MevzuatTertip') ?? '', '5', '3', '4'], leg.articles.length * 0.7);
    if (k.maddeler.length < leg.articles.length * 0.7) { atlanan.push(`${ad}: kaynaktan ${k.maddeler.length}/${leg.articles.length} madde çözüldü — ATLANDI`); continue; }
    const kaynakBaslik = new Map<string, string | null>();
    k.maddeler.forEach((m, i) => {
      if (i === 0) return;
      const b = temizle(k.maddeler[i - 1].metin).sondakiBaslik;
      // Cümle (noktayla biter), işlenemeyen hüküm künyesi ("1- 24/11/2004 tarihli…") ve bölüm adı başlık değildir.
      const baslikDegil = !b || BOLUM.test(b) || /\.\s*$/.test(b) || /^\d+\s*[-–]/.test(b) || /^(?:Genel|Son|Çeşitli|Geçici|Ortak|Diğer|Malî|Mali|Ceza|Cezai|Özel)(?:\s+ve\s+\S+)?\s+Hükümler$/i.test(b);
      kaynakBaslik.set(m.no, baslikDegil ? null : b!.replace(/:\s*$/, '').trim());
    });
    const kaynaktaBaslikli = [...kaynakBaslik.values()].filter(Boolean).length;
    let nBozuk = 0, nBos = 0, nFarkli = 0;
    for (const a of leg.articles) {
      if (!kaynakBaslik.has(a.articleNo)) continue; // ilk madde ya da kaynakta bulunamayan
      const ks = kaynakBaslik.get(a.articleNo) ?? null;
      const bt = a.title?.trim() || null;
      const s: Satir = { id: a.id, mevzuat: ad, no: a.articleNo, banka: bt, kaynak: ks };
      if (bt && SUPHELI.test(bt) && norm(bt) !== norm(ks)) { (ks ? bozuk : kaynaksiz).push(s); nBozuk++; }
      else if (!bt && ks) { bos.push(s); nBos++; }
      else if (bt && ks && norm(bt) !== norm(ks)) { farkli.push(s); nFarkli++; }
    }
    ozet.push(`| ${ad} | ${leg.articles.length} | ${kaynaktaBaslikli} | ${nBozuk} | ${nBos} | ${nFarkli} |`);
    console.log(`${ad}: kaynak ${k.maddeler.length} madde, başlıklı ${kaynaktaBaslikli} · bozuk ${nBozuk} · boş ${nBos} · farklı ${nFarkli}`);
  }

  const liste = (x: Satir[]) => x.length ? x.map((s) => `- **${s.mevzuat} md ${s.no}** — banka: ${s.banka ? '«' + s.banka + '»' : '(boş)'} → kaynak: ${s.kaynak ? '«' + s.kaynak + '»' : '(çıkarılamadı)'}`) : ['(yok)'];
  writeFileSync(join(dizin, '03-madde-basliklari.md'), [
    `# Madde başlıkları: banka ↔ resmî metin (${new Date().toISOString().slice(0, 10)})`, '',
    'Kaynak: mevzuat.gov.tr konsolide metni. Aday listesidir; kaynak başlığı otomatik çıkarıldığı için yazmadan önce elle bakılır.',
    'İlk maddelerin başlığı bu yöntemle çıkarılamaz ve listede yoktur.', '',
    `**Bozuk görünen: ${bozuk.length + kaynaksiz.length}** (kaynağı bulunan ${bozuk.length}) · **bankada boş, kaynakta var: ${bos.length}** · **ikisi de dolu ama farklı: ${farkli.length}**`, '',
    '| Mevzuat | Madde | Kaynakta başlıklı | Bozuk | Boş (kaynakta var) | Farklı |', '|---|---|---|---|---|---|', ...ozet, '',
    '## Atlananlar', '', ...(atlanan.length ? atlanan.map((x) => '- ' + x) : ['(yok)']), '',
    `## A. Bozuk görünen başlık, kaynak karşılığı bulundu (${bozuk.length})`, '', ...liste(bozuk), '',
    `## B. Bozuk görünen başlık, kaynak karşılığı çıkarılamadı (${kaynaksiz.length})`, '', ...liste(kaynaksiz), '',
    `## C. İkisi de dolu ama farklı (${farkli.length})`, '', ...liste(farkli), '',
    `## D. Bankada boş, kaynakta başlık var (${bos.length})`, '', ...liste(bos), '',
  ].join('\n'), 'utf8');
  writeFileSync(join(dizin, '03-madde-basliklari.json'), JSON.stringify({ bozuk, kaynaksiz, farkli, bos }, null, 1), 'utf8');
  console.log(`\nbozuk ${bozuk.length}+${kaynaksiz.length} · boş ${bos.length} · farklı ${farkli.length} · atlanan ${atlanan.length}`);
})();
