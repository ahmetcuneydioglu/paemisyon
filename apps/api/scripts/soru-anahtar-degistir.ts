/**
 * Yayındaki ya da incelemedeki bir sürümün CEVAP ANAHTARINI değiştirir (doğru şık harfi) ve
 * istenirse boş açıklamayı doldurur. Şık metinlerine ve köke DOKUNMAZ.
 *
 * Ne zaman: anahtarın yanlış olduğu çürütücü denetimle gösterilmiş ve kullanıcı o soru için açıkça
 * onay vermişse. Resmî sınav sorusunda anahtar KORUNUR (kaynak etiketi doluysa betik durur;
 * `RESMI_DEGIL=1` ile yalnız etiketin kitap/deneme etiketi olduğu doğrulanmışsa geçilir).
 *
 * Geriye dönük puanlama YAPMAZ: daha önce verilmiş cevaplar (`quiz_answers.is_correct`) eski anahtara
 * göre kalır. Gerekirse `ingilizce-anahtar-yeniden-puanla.ts --question <id>` ayrıca çalıştırılır.
 *
 * Güvenlik: varsayılan KURU; `eski` harf bugün gerçekten doğru şık değilse durur; eski/yeni durum
 * docs/32-yayin-denetimi/sik-guncelleme.jsonl defterine düşer.
 *
 *   GEREKCE="…" npx tsx scripts/soru-anahtar-degistir.ts <versionId> <eski harf> <yeni harf> [açıklama]
 *   APPLY=1 … ile yazılır. Açıklama yalnız mevcut açıklama BOŞSA yazılır.
 */
import { PrismaClient } from '@prisma/client';
import { appendFileSync } from 'fs';
import { join } from 'path';

const u = new URL(process.env.DATABASE_URL!);
u.searchParams.set('connection_limit', '1');
const p = new PrismaClient({ datasources: { db: { url: u.toString() } } });

(async () => {
  const [vid, eski, yeni, aciklama] = process.argv.slice(2);
  const GEREKCE = process.env.GEREKCE;
  if (!vid || !eski || !yeni) throw new Error('kullanım: soru-anahtar-degistir.ts <versionId> <eski> <yeni> [açıklama]');
  const v = await p.questionVersion.findUniqueOrThrow({
    where: { id: vid },
    select: { id: true, questionId: true, stem: true, explanation: true, sourceLabel: true, status: true,
      options: { select: { id: true, label: true, text: true, isCorrect: true }, orderBy: { sortOrder: 'asc' } } },
  });
  if (v.sourceLabel?.trim() && process.env.RESMI_DEGIL !== '1')
    throw new Error(`kaynak etiketi dolu ("${v.sourceLabel}"): resmî sınav sorusunda anahtar korunur — DURDU`);
  const dogrular = v.options.filter((o) => o.isCorrect).map((o) => o.label);
  if (dogrular.length !== 1 || dogrular[0] !== eski) throw new Error(`bugünkü doğru şık ${dogrular.join(',') || '—'}, beklenen ${eski} — DURDU`);
  const hedef = v.options.find((o) => o.label === yeni);
  if (!hedef || yeni === eski) throw new Error(`yeni şık ${yeni} bulunamadı ya da eskiyle aynı — DURDU`);
  const aciklamaYaz = !!aciklama?.trim() && !v.explanation?.trim();

  console.log(`sürüm ${v.id} · ${v.status}\nKÖK: ${v.stem.replace(/\s+/g, ' ').slice(0, 160)}`);
  for (const o of v.options) console.log(`  ${o.label}) ${o.text}${o.label === eski ? '   ← ESKİ ANAHTAR' : ''}${o.label === yeni ? '   ← YENİ ANAHTAR' : ''}`);
  if (aciklama?.trim()) console.log(aciklamaYaz ? `AÇIKLAMA (boştu, yazılacak): ${aciklama}` : 'AÇIKLAMA: mevcut açıklama dolu, dokunulmayacak');
  if (process.env.APPLY !== '1') { console.log('\n(kuru çalışma — GEREKCE="…" APPLY=1 ile yazılır)'); return; }
  if (!GEREKCE?.trim()) throw new Error('GEREKCE zorunlu');

  await p.$transaction(async (tx) => {
    await tx.questionOption.updateMany({ where: { questionVersionId: v.id }, data: { isCorrect: false } });
    await tx.questionOption.update({ where: { id: hedef.id }, data: { isCorrect: true } });
    if (aciklamaYaz) await tx.questionVersion.update({ where: { id: v.id }, data: { explanation: aciklama.trim() } });
  });
  appendFileSync(join(__dirname, '../../../docs/32-yayin-denetimi/sik-guncelleme.jsonl'), JSON.stringify({
    zaman: new Date().toISOString(), tur: 'anahtar', surum: v.id, soru: v.questionId, eskiAnahtar: eski, yeniAnahtar: yeni,
    aciklamaEklendi: aciklamaYaz ? aciklama.trim() : null, gerekce: GEREKCE,
  }) + '\n');
  console.log(`\n✓ anahtar ${eski} → ${yeni}${aciklamaYaz ? ' · açıklama yazıldı' : ''}`);
})().finally(() => p.$disconnect());
