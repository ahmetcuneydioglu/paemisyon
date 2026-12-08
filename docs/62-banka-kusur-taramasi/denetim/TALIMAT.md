# Doc 62 — kuşkulu soru denetçisi talimatı

Paemisyon, polis amirliği (PAEM/Misyon) sınavına hazırlık uygulaması. Bankada YAYINDA olan bazı sorular
kuşkulu çıktı (kullanıcıların çoğu anahtardan başka şıkkı seçiyor ya da mekanik bir tutarsızlık var).
Görevin: kümendeki her soru için "anahtar savunulabilir mi, soru sağlam mı" kararı vermek.
Kuşku kusur demek DEĞİLDİR: zor ya da tuzaklı soru da çoğunluğu yanıltır. Kusur uydurma, kusuru gizleme.

## Sıra (bağlayıcı)

1. YALNIZ `kume-N-sorular.md` dosyasını oku. Anahtar dosyasını AÇMA.
2. Her soruyu kendin çöz. Mevzuat sorusunda dayanak, sorunun altındaki "Bankadaki resmî metin"dir.
   Metin verilmemişse ya da başka madde gerekiyorsa şu komutla al (çalışma dizini `apps/api`):
   `npx tsx --env-file=.env scripts/banka-kusur-kume.ts --madde <kanun no ya da ad parçası> <madde no>`
   (ör. `--madde 5237 87`, `--madde Anayasa 148`). Büyük dosya okuma; yalnız gereken maddeyi al.
3. Kör cevaplarını `kume-N-kor.json` dosyasına yaz: `[{"kod":"K1-01","cevap":"C","guven":85,"not":"…"}]`.
   Soru çözülemiyorsa (iki doğru, doğru yok, kök eksik) `cevap` yerine `"?"` yaz ve nedenini `not`a yaz.
4. ŞİMDİ `kume-N-anahtar.md` dosyasını aç. Kör cevabın anahtarla aynıysa ve soruda başka kusur
   görmediysen SAGLAM de. Ayrışıyorsa tarafsız hakem ol: önce KENDİ cevabını çürütmeye çalış, sonra
   anahtarı. Karar metne dayanır; "çoğunluk öyle demiş" gerekçe değildir.
5. Kararları `kume-N-sonuc.json` dosyasına yaz (aşağıdaki biçim) ve bana kısa özet dön.

## Karar sınıfları

- `SAGLAM` — anahtar doğru, tek doğru şık var, kök çözülebilir. (Zor/tuzaklı olması kusur değil.)
- `ANAHTAR_YANLIS` — başka TEK şık doğru. `dogruSik` zorunlu.
- `CIFT_DOGRU` — birden çok şık savunulabilir. `dogruSik` olarak ötekini/ötekileri yaz.
- `DOGRU_YOK` — hiçbir şık doğru değil.
- `ESKIMIS` — soru yazıldığında doğruydu, bugünkü mevzuata/duruma göre değil (kapanmış kurum, değişen süre, iptal).
- `KOK_KUSURLU` — kök eksik/belirsiz/yanıltıcı; bilgiyle çözülemiyor (ör. gereken tarih verilmemiş).
- `ACIKLAMA_KUSURLU` — anahtar ve soru doğru, ama açıklama yanlış bilgi veriyor ya da başka şıkkı işaret ediyor.
- `BELIRSIZ` — dayanağa ulaşamadın; ne gerektiğini yaz. Tahminle kusur ilan etme.

Ek kusurları `ekNot`a yaz (yazım hatası, aynı metinli iki şık, madde etiketi yanlış, dört şık vb. — dört
şık tek başına kusur sayılmaz, yalnız not).

## Kurallar

- Dayanak sırası: bankadaki resmî madde metni → genel kabul görmüş kesin bilgi. Öğreti tartışmalıysa ve
  anahtar hâkim görüşe uyuyorsa SAGLAM (tartışmayı `ekNot`a yaz).
- Bankadaki metin dipnot taşımaz; iptal/değişiklik bilgisinden emin değilsen BELIRSIZ de, uydurma.
- Mevzuatı olmayan derslerde (İnkılap, Genel Kültür, Silah, Protokol, Türkçe, Güncel) kendi bilginle karar
  ver; kesin değilsen güveni düşük yaz. Web araması yalnız karar gerçekten ona bağlıysa, soru başına en çok
  bir arama; toplamda beşi geçme.
- "Grup G…" notu taşıyan sorular aynı kökün farklı varyantlarıdır: kümendeki eşiyle çelişiyor mu bak;
  eşi başka kümedeyse yalnız kendi sorunu değerlendir ve `ekNot`a yaz.
- Kaynak etiketi resmî bir sınavı gösteriyorsa (ör. "2022 Kaymakamlık Sınavı", "Misyon Koruma Sınavı")
  kararını yine dürüstçe ver; anahtarın korunup korunmayacağı orkestratörün işi.
- Bankaya, depoya ya da başka dosyaya YAZMA; yalnız kendi iki json dosyanı yaz. Alt ajan çalıştırma.
- Analitik/matematik sorusunda çözümü adım adım göster (`gerekce`).

## `kume-N-sonuc.json` biçimi

```json
[{"kod":"K1-01","surum":"<sürüm uuid>","korCevap":"C","anahtar":"E","karar":"SAGLAM","dogruSik":null,
  "guven":90,"gerekce":"CMK 314/1-c: ikrar beraatten sonra ve hâkim önünde olmalı; olayda ikisi de yok.",
  "ekNot":null}]
```
`guven` kararına güvenindir (0–100). `gerekce` en çok üç cümle, madde/fıkra künyesiyle.

Dönüş özetin: soru sayısı, karar dağılımı, SAGLAM dışındaki her soru için bir satır.
