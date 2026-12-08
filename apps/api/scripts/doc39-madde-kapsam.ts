/**
 * Doc 39 — bir mevzuatın MADDE BAŞINA banka kapsamını döker (salt okur).
 *
 * Çok sorulu derslerde (Anayasa, TCK, CMK, İdare) türetim yalnız bankada ölçülmemiş ya da az
 * ölçülmüş hükümde yapılır; analist yuvayı bu dökümden seçer. Bir soru maddeye iki yoldan bağlıdır:
 * `question_articles` (çoklu bağ) ve `questions.article_no` (konu + madde no). İkisi birleştirilir.
 * Madde etiketi olmayan sorular ("maddesiz") sayılamaz; dosyanın başında ayrıca bildirilir —
 * "0 soru" görünen madde bu yüzden kesin boş DEĞİLDİR, benzerlik taraması (doc39-benzer-ara) şarttır.
 *
 *   npx tsx scripts/doc39-madde-kapsam.ts <doc-dizini> <kanun-no|slug> <dosya-adi>
 * Çıktı: <doc-dizini>/mevzuat/<dosya-adi>-madde-kapsam.txt
 */
import { PrismaClient } from '@prisma/client';
import { writeFileSync } from 'fs';
import { join } from 'path';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });

(async () => {
  const [doc, hedef, ad] = process.argv.slice(2);
  if (!doc || !hedef || !ad) throw new Error('kullanım: doc39-madde-kapsam.ts <doc-dizini> <kanun-no|slug> <dosya-adi>');
  const leg = await p.legislation.findFirstOrThrow({
    where: /^\d+$/.test(hedef) ? { number: hedef, deletedAt: null } : { slug: hedef, deletedAt: null },
    select: { id: true, topicId: true, name: true },
  });
  const satirlar = await p.$queryRaw<{ no: string; baslik: string | null; krkt: number; cikmis: number; turetim: number }[]>`
    with canli as (
      select q.id, q.topic_id, q.article_no, coalesce(v.source_label, '') as etiket
      from questions q join lateral (
        -- in_review sorularda current_version_id boştur; en son sürüm okunur
        select x.status, x.source_label from question_versions x where x.question_id = q.id order by x.created_at desc limit 1
      ) v on true
      where q.deleted_at is null and v.status in ('published', 'in_review')
    ), bag as (
      select qa.law_article_id as aid, c.id, c.etiket from question_articles qa join canli c on c.id = qa.question_id
      union
      select a.id, c.id, c.etiket from law_articles a join canli c on c.topic_id = a.topic_id and c.article_no = a.article_no
      where a.legislation_id = ${leg.id}::uuid and a.deleted_at is null
    )
    select a.article_no as no, a.title as baslik, length(coalesce(a.text, ''))::int as krkt,
      (count(distinct b.id) filter (where b.etiket not ilike 'Mevzuat türetimi%'))::int as cikmis,
      (count(distinct b.id) filter (where b.etiket ilike 'Mevzuat türetimi%'))::int as turetim
    from law_articles a left join bag b on b.aid = a.id
    where a.legislation_id = ${leg.id}::uuid and a.deleted_at is null and a.status = 'published'
    group by a.id, a.article_no, a.title, a.text, a.sort_key order by a.sort_key`;
  const [{ toplam, maddesiz }] = await p.$queryRaw<{ toplam: number; maddesiz: number }[]>`
    select count(*)::int as toplam,
      (count(*) filter (where q.article_no is null and not exists (select 1 from question_articles qa where qa.question_id = q.id)))::int as maddesiz
    from questions q join lateral (
        -- in_review sorularda current_version_id boştur; en son sürüm okunur
        select x.status, x.source_label from question_versions x where x.question_id = q.id order by x.created_at desc limit 1
      ) v on true
    where q.deleted_at is null and v.status in ('published', 'in_review') and q.topic_id = ${leg.topicId}::uuid`;

  const dolu = satirlar.filter((s) => s.krkt > 200);
  const bos = dolu.filter((s) => s.cikmis + s.turetim === 0);
  const az = dolu.filter((s) => { const n = s.cikmis + s.turetim; return n >= 1 && n <= 2; });
  const cikti = [
    `# ${leg.name} — madde başına banka kapsamı (${new Date().toISOString().slice(0, 10)})`,
    `# Konudaki soru: ${toplam} · madde etiketi OLMAYAN: ${maddesiz} (bunlar aşağıda sayılamaz; "0" kesin boş değildir)`,
    `# Madde: ${satirlar.length} · dolu (>200 krkt): ${dolu.length} · sorusuz dolu: ${bos.length} · 1–2 sorulu dolu: ${az.length}`,
    `# sütunlar: madde | krkt | çıkmış/diğer soru | türetim sorusu | başlık`,
    '',
    ...satirlar.map((s) => `md ${s.no.padEnd(10)} | ${String(s.krkt).padStart(5)} | ${String(s.cikmis).padStart(3)} | ${String(s.turetim).padStart(2)} | ${s.baslik ?? ''}`),
  ].join('\n') + '\n';
  const yol = join(doc, 'mevzuat', `${ad}-madde-kapsam.txt`);
  writeFileSync(yol, cikti, 'utf8');
  console.log(`${leg.name}: ${satirlar.length} madde, sorusuz dolu ${bos.length}, 1–2 sorulu ${az.length} → ${yol}`);
})().finally(() => p.$disconnect());
