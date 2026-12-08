/**
 * Banka kusur taraması — AJANSIZ ilk adım (salt okur, hiçbir şey yazmaz).
 *
 * Yayındaki soruları iki yoldan süzer ve elle/denetçiyle bakılacak ADAY listesi üretir.
 * Aday = kuşku; kusur kararı değildir (zor soru da çoğunluğu yanıltır).
 *
 *  1) Cevap istatistiği: yeterince çözülmüş soruda kullanıcıların en çok seçtiği şık anahtar değilse
 *     ve belirgin biçimde öndeyse (>= 1,5 × doğru şık ve toplamın >= %40'ı) ya da doğru şık %20'nin
 *     altındaysa anahtar kuşkuludur. Yalnız BUGÜNKÜ sürüme verilen cevaplar sayılır.
 *  2) Mekanik denetimler: doğru şık sayısı ≠ 1, şık sayısı 4–5 dışında, boş şık, aynı metinli iki şık,
 *     açıklamada yazan cevap harfi anahtarla çelişiyor, aynı kök + aynı şıklarla mükerrer soru.
 *
 *   npx tsx --env-file=.env scripts/banka-kusur-tara.ts <çıktı-dizini>
 * Çıktı: <çıktı-dizini>/01-istatistik-adaylari.md, 02-mekanik-bulgular.md
 * Soru metni içerdiği için çıktı yalnız iç belgedir; kaynak etiketi kullanıcıya gösterilmez kuralı geçerlidir.
 */
import { PrismaClient } from '@prisma/client';
import { mkdirSync, writeFileSync } from 'fs';
import { join } from 'path';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });

const ESIK_N = Number(process.env.ESIK_N ?? 20);
const norm = (s: string) => s.toLocaleLowerCase('tr').replace(/[^a-zçğıöşü0-9]+/g, ' ').trim();
const kisa = (s: string, n = 400) => { const t = s.replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n) + '…' : t; };

type Sik = { id: string; label: string; text: string; isCorrect: boolean };
type Soru = { qid: string; vid: string; ders: string; konu: string; articleNo: string | null; stem: string; explanation: string | null; sourceLabel: string | null; options: Sik[] };

(async () => {
  const dizin = process.argv[2];
  if (!dizin) throw new Error('kullanım: banka-kusur-tara.ts <çıktı-dizini>');
  mkdirSync(dizin, { recursive: true });

  const ham = await p.$queryRaw<any[]>`
    select q.id as qid, v.id as vid, coalesce(pt.name, t.name) as ders, t.name as konu, q.article_no as "articleNo",
      v.stem, v.explanation, v.source_label as "sourceLabel",
      (select json_agg(json_build_object('id', o.id, 'label', o.label, 'text', o.text, 'isCorrect', o.is_correct) order by o.sort_order)
         from question_options o where o.question_version_id = v.id) as options
    from questions q join question_versions v on v.id = q.current_version_id
      join topics t on t.id = q.topic_id left join topics pt on pt.id = t.parent_id
    where q.deleted_at is null and v.status = 'published'`;
  const sorular: Soru[] = ham.map((h) => ({ ...h, options: h.options ?? [] }));
  const harita = new Map(sorular.map((s) => [s.vid, s]));

  // --- 1) Cevap istatistiği ---
  const sayim = await p.$queryRaw<{ vid: string; oid: string; n: number }[]>`
    select a.question_version_id as vid, a.selected_option_id as oid, count(*)::int as n
    from quiz_answers a join questions q on q.current_version_id = a.question_version_id
    where a.selected_option_id is not null and q.deleted_at is null group by 1, 2`;
  const dagilim = new Map<string, Map<string, number>>();
  for (const r of sayim) { if (!dagilim.has(r.vid)) dagilim.set(r.vid, new Map()); dagilim.get(r.vid)!.set(r.oid, r.n); }

  const adaylar: { s: Soru; top: number; dogruN: number; modal: Sik; modalN: number; neden: string; puan: number }[] = [];
  let olculen = 0;
  for (const [vid, d] of dagilim) {
    const s = harita.get(vid); if (!s) continue;
    const top = [...d.values()].reduce((a, b) => a + b, 0); if (top < ESIK_N) continue;
    olculen++;
    const dogru = s.options.find((o) => o.isCorrect); if (!dogru) continue;
    const dogruN = d.get(dogru.id) ?? 0;
    const modal = [...s.options].sort((a, b) => (d.get(b.id) ?? 0) - (d.get(a.id) ?? 0))[0];
    const modalN = d.get(modal.id) ?? 0;
    const baskin = !modal.isCorrect && modalN >= 1.5 * dogruN && modalN >= 0.4 * top;
    const dusuk = dogruN < 0.2 * top;
    if (!baskin && !dusuk) continue;
    adaylar.push({ s, top, dogruN, modal, modalN, neden: [baskin ? 'yanlış şık baskın' : '', dusuk ? 'doğru şık < %20' : ''].filter(Boolean).join(' + '),
      puan: (modalN - dogruN) / top + Math.min(top, 200) / 2000 });
  }
  adaylar.sort((a, b) => b.puan - a.puan);

  const y = (n: number, t: number) => `${Math.round((100 * n) / t)}%`;
  const blok = (a: (typeof adaylar)[number], i: number) => {
    const d = dagilim.get(a.s.vid)!;
    return [
      `### ${i + 1}. ${a.s.ders}${a.s.konu !== a.s.ders ? ' › ' + a.s.konu : ''}${a.s.articleNo ? ' · md ' + a.s.articleNo : ''}`,
      `soru \`${a.s.qid.slice(0, 8)}\` · sürüm \`${a.s.vid}\` · ${a.top} cevap · ${a.neden}${a.s.sourceLabel?.trim() ? ' · etiket: ' + a.s.sourceLabel.trim() : ''}`,
      '',
      kisa(a.s.stem, 700),
      '',
      ...a.s.options.map((o) => `- ${o.label}) ${kisa(o.text, 220)} — **${y(d.get(o.id) ?? 0, a.top)}** (${d.get(o.id) ?? 0})${o.isCorrect ? ' ← ANAHTAR' : ''}${o.id === a.modal.id && !o.isCorrect ? ' ← en çok seçilen' : ''}`),
      '',
      `Açıklama: ${a.s.explanation?.trim() ? kisa(a.s.explanation, 500) : '(yok)'}`,
      '',
    ].join('\n');
  };
  const dersSay = new Map<string, number>();
  for (const a of adaylar) dersSay.set(a.s.ders, (dersSay.get(a.s.ders) ?? 0) + 1);
  writeFileSync(join(dizin, '01-istatistik-adaylari.md'), [
    `# Cevap istatistiğinden kuşkulu anahtar adayları (${new Date().toISOString().slice(0, 10)})`,
    '',
    `Yayında ${sorular.length} soru · bugünkü sürümüne en az ${ESIK_N} cevap verilmiş ${olculen} soru ölçüldü · **${adaylar.length} aday**.`,
    'Aday kusur değildir: zor ya da tuzaklı soru da çoğunluğu yanıltır. Sıra, yanlış şıkkın doğru şıkka farkına göredir.',
    '',
    '| Ders | Aday |', '|---|---|',
    ...[...dersSay].sort((a, b) => b[1] - a[1]).map(([d, n]) => `| ${d} | ${n} |`),
    '',
    ...adaylar.map(blok),
  ].join('\n'), 'utf8');

  // --- 2) Mekanik denetimler ---
  const bulgu: Record<string, string[]> = { 'Doğru şık sayısı 1 değil': [], 'Şık sayısı 4–5 dışında': [], 'Boş şık ya da boş kök': [], 'Aynı metinli iki şık': [], 'Açıklamadaki cevap harfi anahtarla çelişiyor': [], 'Mükerrer soru (aynı kök + aynı şıklar)': [], 'Aynı kök, farklı anahtar metni': [] };
  const satir = (s: Soru, ek = '') => `- \`${s.qid.slice(0, 8)}\` (sürüm \`${s.vid}\`) · ${s.ders}${s.articleNo ? ' md ' + s.articleNo : ''} — ${kisa(s.stem, 140)}${ek ? ' — ' + ek : ''}`;
  const HARF = /(?:do[ğg]ru\s+(?:cevap|yan[ıi]t|se[çc]enek|[şs][ıi]k)|cevap\s+anahtar[ıi]|^\s*cevap)\s*[:\-–]?\s*(?:["“(]\s*)?([A-E])(?:\s*[)”".,;:]|\s+(?:[şs][ıi]kk?[ıi]|se[çc]ene[ğg]i)|\s*$)/gim;
  const kokGrup = new Map<string, Soru[]>();
  for (const s of sorular) {
    const dogru = s.options.filter((o) => o.isCorrect);
    if (dogru.length !== 1) bulgu['Doğru şık sayısı 1 değil'].push(satir(s, `${dogru.length} doğru`));
    if (s.options.length < 4 || s.options.length > 5) bulgu['Şık sayısı 4–5 dışında'].push(satir(s, `${s.options.length} şık`));
    if (!s.stem?.trim() || s.options.some((o) => !o.text?.trim())) bulgu['Boş şık ya da boş kök'].push(satir(s));
    const gor = new Map<string, string>();
    for (const o of s.options) { const k = norm(o.text); if (k && gor.has(k)) bulgu['Aynı metinli iki şık'].push(satir(s, `${gor.get(k)} = ${o.label}: "${kisa(o.text, 60)}"`)); else gor.set(k, o.label); }
    if (s.explanation && dogru.length === 1) {
      const harfler = new Set<string>(); let m: RegExpExecArray | null; HARF.lastIndex = 0;
      while ((m = HARF.exec(s.explanation))) harfler.add(m[1].toUpperCase());
      if (harfler.size && !harfler.has(dogru[0].label.toUpperCase())) bulgu['Açıklamadaki cevap harfi anahtarla çelişiyor'].push(satir(s, `açıklama: ${[...harfler].join(',')} · anahtar: ${dogru[0].label}`));
    }
    const k = norm(s.stem); if (k.length > 30) { if (!kokGrup.has(k)) kokGrup.set(k, []); kokGrup.get(k)!.push(s); }
  }
  const k_uzun = (s: Soru) => norm(s.stem).length >= 110;
  let mukerrerGrup = 0;
  for (const g of kokGrup.values()) {
    if (g.length < 2) continue;
    const sikImza = (s: Soru) => s.options.map((o) => norm(o.text)).sort().join('|');
    const dogruMetin = (s: Soru) => norm(s.options.find((o) => o.isCorrect)?.text ?? '');
    const imzalar = new Map<string, Soru[]>();
    for (const s of g) { const i = sikImza(s); if (!imzalar.has(i)) imzalar.set(i, []); imzalar.get(i)!.push(s); }
    for (const ayni of imzalar.values()) if (ayni.length > 1) {
      mukerrerGrup++;
      const celiski = new Set(ayni.map(dogruMetin)).size > 1;
      bulgu['Mükerrer soru (aynı kök + aynı şıklar)'].push(`- ${ayni.length} kopya${celiski ? ' · **ANAHTARLARI FARKLI**' : ''} · ${ayni[0].ders} — ${kisa(ayni[0].stem, 140)}\n${ayni.map((s) => `  - \`${s.qid.slice(0, 8)}\` sürüm \`${s.vid}\` · anahtar ${s.options.find((o) => o.isCorrect)?.label ?? '—'}${s.sourceLabel?.trim() ? ' · ' + s.sourceLabel.trim() : ''}`).join('\n')}`);
    }
    // Kısa, kalıp kökler ("aşağıdakilerden hangisi yanlıştır?") doğal olarak yinelenir; yalnız uzun kökler anlamlıdır.
    if (imzalar.size > 1 && new Set(g.map(dogruMetin)).size > 1 && k_uzun(g[0]))
      bulgu['Aynı kök, farklı anahtar metni'].push(`- ${g.length} soru · ${g[0].ders} — ${kisa(g[0].stem, 140)}\n${g.map((s) => `  - \`${s.qid.slice(0, 8)}\` · ${kisa(s.options.find((o) => o.isCorrect)?.text ?? '—', 90)}`).join('\n')}`);
  }
  writeFileSync(join(dizin, '02-mekanik-bulgular.md'), [
    `# Mekanik denetim bulguları (${new Date().toISOString().slice(0, 10)})`, '',
    `Yayında ${sorular.length} soru tarandı. Bulgu kuşkudur; her biri elle doğrulanır.`, '',
    '| Denetim | Bulgu |', '|---|---|', ...Object.entries(bulgu).map(([k, v]) => `| ${k} | ${v.length} |`), '',
    ...Object.entries(bulgu).flatMap(([k, v]) => [`## ${k} (${v.length})`, '', ...(v.length ? v : ['(yok)']), '']),
  ].join('\n'), 'utf8');

  console.log(`yayında ${sorular.length} · ölçülen ${olculen} · istatistik adayı ${adaylar.length}`);
  for (const [k, v] of Object.entries(bulgu)) console.log(`  ${k}: ${v.length}`);
  console.log(`  mükerrer grup: ${mukerrerGrup}`);
})().finally(() => p.$disconnect());
