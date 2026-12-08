/**
 * Doc 62 — kuşkulu soruları denetçi KÜMELERİNE böler (salt okur).
 *
 * Girdi: 01-istatistik-adaylari.md ve 02-mekanik-bulgular.md içindeki sürüm kimlikleri (uuid).
 * Her küme iki dosyadır; denetçi önce SORULAR dosyasını çözer (anahtar yok), sonra ANAHTAR dosyasını açar:
 *   denetim/kume-N-sorular.md  — kök, şıklar, bağlı resmî madde metni
 *   denetim/kume-N-anahtar.md  — anahtar, açıklama, kullanıcı cevap dağılımı, kuşku nedeni
 *
 *   npx tsx --env-file=.env scripts/banka-kusur-kume.ts <doc62-dizini> [küme boyu=16]
 *
 * Tek madde metni:  npx tsx --env-file=.env scripts/banka-kusur-kume.ts --madde <kanun-no|ad parçası> <madde no>
 */
import { PrismaClient } from '@prisma/client';
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;

(async () => {
  if (process.argv[2] === '--madde') {
    const [, , , kanun, no] = process.argv;
    const rows = await p.lawArticle.findMany({
      where: { deletedAt: null, articleNo: no, legislation: /^\d+$/.test(kanun) ? { number: kanun } : { name: { contains: kanun, mode: 'insensitive' } } },
      select: { articleNo: true, title: true, text: true, legislation: { select: { name: true } } },
    });
    for (const r of rows) console.log(`### ${r.legislation?.name} md ${r.articleNo}${r.title ? ' — ' + r.title : ''}\n${r.text}\n`);
    if (!rows.length) console.log('(bankada bulunamadı)');
    return;
  }
  const dizin = process.argv[2];
  const BOY = Number(process.argv[3] ?? 16);
  const neden = new Map<string, string[]>();
  const ekle = (vid: string, n: string) => neden.set(vid, [...(neden.get(vid) ?? []), n]);
  for (const blok of readFileSync(join(dizin, '01-istatistik-adaylari.md'), 'utf8').split(/^### /m).slice(1)) {
    const vid = blok.match(UUID)?.[0]; if (vid) ekle(vid, 'kullanıcı cevap istatistiği');
  }
  const mek = readFileSync(join(dizin, '02-mekanik-bulgular.md'), 'utf8');
  for (const bolum of mek.split(/^## /m).slice(1)) {
    const baslik = bolum.split('\n')[0].replace(/\s*\(\d+\)\s*$/, '');
    for (const vid of bolum.match(UUID) ?? []) ekle(vid, baslik);
  }
  // "Aynı kök, farklı anahtar metni" grupları yalnız kısa soru kimliği taşır.
  const grupBolum = mek.split(/^## Aynı kök, farklı anahtar metni/m)[1] ?? '';
  const gruplar = grupBolum.split(/^- \d+ soru/m).slice(1).map((g) => [...g.matchAll(/`([0-9a-f]{8})`/g)].map((m) => m[1]));
  const kisaIdler = gruplar.flat();
  const grupSorular = kisaIdler.length ? await p.$queryRawUnsafe<{ qid: string; vid: string }[]>(
    `select q.id::text as qid, q.current_version_id::text as vid from questions q where q.deleted_at is null and left(q.id::text, 8) = any($1)`, kisaIdler) : [];
  gruplar.forEach((g, i) => { for (const k of g) { const s = grupSorular.find((x) => x.qid.startsWith(k)); if (s) ekle(s.vid, `aynı kök, farklı anahtar (grup G${i + 1}: ${g.join(', ')})`); } });

  const vids = [...neden.keys()];
  const sorular = await p.questionVersion.findMany({
    where: { id: { in: vids } },
    select: { id: true, questionId: true, stem: true, explanation: true, sourceLabel: true,
      options: { select: { id: true, label: true, text: true, isCorrect: true }, orderBy: { sortOrder: 'asc' } },
      question: { select: { articleNo: true, topicId: true, topic: { select: { name: true, parent: { select: { name: true } } } } } } },
  });
  const sayim = await p.$queryRawUnsafe<{ vid: string; oid: string; n: number }[]>(
    `select question_version_id::text as vid, selected_option_id::text as oid, count(*)::int as n from quiz_answers where question_version_id::text = any($1) and selected_option_id is not null group by 1, 2`, vids);
  const bag = await p.$queryRawUnsafe<{ qid: string; ad: string; no: string; baslik: string | null; metin: string }[]>(
    `select x.qid, l.name as ad, a.article_no as no, a.title as baslik, a.text as metin from (
       select qa.question_id::text as qid, qa.law_article_id as aid from question_articles qa where qa.question_id::text = any($1)
       union
       select q.id::text, a.id from questions q join law_articles a on a.topic_id = q.topic_id and a.article_no = q.article_no and a.deleted_at is null where q.id::text = any($1)
     ) x join law_articles a on a.id = x.aid join legislation l on l.id = a.legislation_id`, sorular.map((s) => s.questionId));

  const ders = (s: (typeof sorular)[number]) => s.question.topic.parent?.name ?? s.question.topic.name;
  sorular.sort((a, b) => ders(a).localeCompare(ders(b), 'tr') || a.question.topic.name.localeCompare(b.question.topic.name, 'tr'));
  const cikti = join(dizin, 'denetim'); mkdirSync(cikti, { recursive: true });
  const kumeSay = Math.ceil(sorular.length / BOY);
  const boy = Math.ceil(sorular.length / kumeSay);
  for (let k = 0; k < kumeSay; k++) {
    const dilim = sorular.slice(k * boy, (k + 1) * boy);
    const soruMd: string[] = [`# Küme ${k + 1} — SORULAR (anahtar yok)`, ''];
    const anahtarMd: string[] = [`# Küme ${k + 1} — ANAHTAR ve bağlam (önce sorular dosyasını çöz)`, ''];
    dilim.forEach((s, i) => {
      const kod = `K${k + 1}-${String(i + 1).padStart(2, '0')}`;
      const maddeler = bag.filter((b) => b.qid === s.questionId);
      soruMd.push(`## ${kod} · ${ders(s)}${s.question.topic.name !== ders(s) ? ' › ' + s.question.topic.name : ''}${s.question.articleNo ? ' · md ' + s.question.articleNo : ''}`, '',
        s.stem.trim(), '', ...s.options.map((o) => `${o.label}) ${o.text.trim()}`), '',
        ...(maddeler.length ? maddeler.flatMap((m) => [`> **Bankadaki resmî metin — ${m.ad} md ${m.no}${m.baslik ? ' (' + m.baslik + ')' : ''}:**`, ...m.metin.slice(0, 7000).split('\n').map((l) => '> ' + l), '']) : ['> (bağlı madde metni yok)', '']));
      const d = sayim.filter((x) => x.vid === s.id); const top = d.reduce((a, b) => a + b.n, 0);
      anahtarMd.push(`## ${kod} · sürüm ${s.id} · soru ${s.questionId.slice(0, 8)}`, '',
        `- Anahtar: **${s.options.find((o) => o.isCorrect)?.label}**`,
        `- Kuşku nedeni: ${neden.get(s.id)!.join('; ')}`,
        `- Kaynak etiketi: ${s.sourceLabel?.trim() || '(boş)'}`,
        `- Kullanıcı cevapları (${top}): ${s.options.map((o) => `${o.label} ${top ? Math.round((100 * (d.find((x) => x.oid === o.id)?.n ?? 0)) / top) : 0}%`).join(' · ')}`,
        `- Açıklama: ${s.explanation?.trim() || '(yok)'}`, '');
    });
    writeFileSync(join(cikti, `kume-${k + 1}-sorular.md`), soruMd.join('\n'), 'utf8');
    writeFileSync(join(cikti, `kume-${k + 1}-anahtar.md`), anahtarMd.join('\n'), 'utf8');
    console.log(`küme ${k + 1}: ${dilim.length} soru · ${[...new Set(dilim.map(ders))].join(', ').slice(0, 110)} · ${Math.round(soruMd.join('\n').length / 1000)}k krkt`);
  }
  console.log(`toplam ${sorular.length} soru, ${kumeSay} küme`);
})().finally(() => p.$disconnect());
