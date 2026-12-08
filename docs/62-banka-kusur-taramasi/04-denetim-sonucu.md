# Kuşkulu 144 sorunun denetimi (9 Ara 2026)

Düzen: 9 küme × 16 soru; her denetçi önce anahtarı görmeden çözdü, sonra anahtarla karşılaştırdı.
Tüketim ≈ 1,18 milyon token. Bankaya hiçbir şey yazılmadı. Ham kararlar `denetim/tum-sonuc.json`,
sağlam sorulardaki küçük notlar `denetim/ek-notlar.md`.

## Sonuç

| Karar | Soru |
|---|---|
| SAGLAM | 137 |
| ACIKLAMA_KUSURLU | 3 |
| KOK_KUSURLU | 2 |
| ESKIMIS | 1 |
| CIFT_DOGRU | 1 |
| ANAHTAR_YANLIS | 0 |

Kör çözüm 144 sorunun 140'ında anahtarla aynı çıktı. Kullanıcı istatistiğinin işaret ettiği 103 sorunun
neredeyse tamamı kusurlu değil, zor ya da tuzaklı. "Açıklamadaki harf anahtarla çelişiyor" bulgusunun
beşi de yanlış alarm (betik "(A)", "(B)" fail adlarını cevap harfi sanmış). "Aynı kök, farklı anahtar"
gruplarının hiçbirinde çelişki yok (farklı şık setli varyantlar; G3 ve G11 fiilen mükerrer).

## Kusurlu bulunan 7 soru ve önerilen işlem

Orkestratör doğrulaması: (✓) madde metninden kendim doğruladım; (~) bankada metin yok ya da öğretiye dayanıyor.

| # | Soru · sürüm | Ders | Kusur | Öneri |
|---|---|---|---|---|
| 1 | `6d2f3b86` · `c217a9ef-9cae-48c4-af27-d02b72362d69` | İdare (İYUK md 11) | ESKİMİŞ ✓ — E şıkkı ve açıklama zımni reddi 60 gün sayıyor; md 11/2 bugün "otuz gün". İki yanlış şık var (C anahtar, E eskimiş); kullanıcıların %48'i E diyor. | Esasa ilişkin: ÇEK (arşiv). Şık değiştirilmez kuralı gereği 60→30 düzeltmesi ancak kullanıcı ayrıca isterse. |
| 2 | `fe940727` · `4c870619-319f-4fa8-89fd-03d40d565cdb` | TCK md 102 | ÇİFT DOĞRU ~ — md 102/2 gerekçesi ve uygulama nitelikli hâli vajinal, anal, oral yolla sınırlar; D ("kulak veya burun boşluğuna") de yanlış ifade. Açıklama azınlık görüşünü veriyor. | Esasa ilişkin: ÇEK. (Dayanak madde metni değil gerekçe/içtihat; denetçi güveni 60.) |
| 3 | `a2cf5432` · `ec2572a7-1a09-4b89-9732-9d24429fcc75` | CMK md 226 | KÖK KUSURLU ✓ — kök RG yayım tarihini vermeden "dokuz ay sonra hangi tarihte" diye soruyor; hesaplanamaz. (Kökü tur 19'da ben düzeltmiştim; kusur o düzeltmeden.) 16/4/2027'de zaten eskiyecek. | Köke yayım tarihini ekle (resmî tarihi doğruladıktan sonra) ya da çek. |
| 4 | `3ba1f9d9` · `765b4ff5-a7ea-468e-81c4-0a43c9abeb55` | Anayasa md 87 | KÖK KUSURLU ~ — kök kanunun af niteliğinde olduğunu söylemiyor; af değilse A doğru (%45 A). | Köke "özel af niteliğindeki" ekle; E'deki "kanunun iptal eder" yazımını düzelt. |
| 5 | `7818c73d` · `2e588c79-f10c-499a-8560-6bf0d0e8293e` | İdare (2942 md 30) | AÇIKLAMA ~ — 60 günü "genel zımni ret süresi"ne bağlıyor; genel süre artık 30 gün, 60 gün md 30'un kendi süresi. 2942 bankada yok. | Açıklamayı md 30'a dayandırarak yeniden yaz (2942 md 30 resmî metinden teyit edilerek). |
| 6 | `0575fe50` · `eb5e4805-c341-412d-b731-19af9af98162` | Anayasa md 82 | AÇIKLAMA ✓ — D (il genel meclisi üyeliği) için "maddenin kapsamına girmez" diyor; oysa kamu tüzel kişisinde görev md 82/1 kapsamında. %65 D. | Açıklamanın D bölümünü düzelt. |
| 7 | `98b276a3` · `b359d108-647d-4379-975b-df63a0943124` | Anayasa md 45 | AÇIKLAMA ✓ — Ekonomik Hükümler "m.165-173" yazılmış; md 165 Mali Hükümler'de, doğrusu 166–173. | Açıklamada 165 → 166. |

## Karar değiştirmeyen ama düzeltilebilir bulgular (seçme)

- **Yanlış madde bağı:** K1-13 soru md 231'e bağlı, dayanak CMK md 305/1; kökte "Yargıtay'daki duruşma" bağlamı eksik.
- **Aynı metinli iki şık:** `8478f1ed` (Silah, C = D) ve `9d89c7d4` (Protokol, D = E). Anahtarı etkilemiyor; şık düzeltmesi kullanıcı kararı.
- **Mükerrer:** `47aad482` = `61d64052` (5302, 2022 Kaymakamlık; aynı kök, aynı şıklar) — biri arşivlenebilir. G3 ve G11 grupları fiilen mükerrer (aynı bilgi, şık dizilişi farklı).
- **Teyit bekleyen:** K1-05 (3628 yönetmeliği "on gün"), K6-08 (1 sayılı CBK md 522, Asgari Ücret Tespit Komisyonu), K2-12 (5302 md 36 "İçişleri Bakanı" ibaresi 703 KHK sonrası).
- **Kök netleştirme adayları:** K8-11 (TCK 109/4), K8-15 (TCK 245), K9-16 (İçtüzük 160), K9-07 (TCK 58), K4-09 (Cumhuriyet ilk kez hangi anayasada), K4-08.
- **Açıklama künye/yazım hataları:** K8-02 (52/2 → 52/1, 61/8), K8-03 (75/2 → 75/5), K7-13 (23/2 → 23/3), K4-11, K9-04, K9-10, K9-13, K8-04, K5-05.
- Tam liste: `denetim/ek-notlar.md` (122 not; çoğu "dört şıklı" ya da "açıklama yok").

## Bu turdan çıkan sonuç

- Cevap istatistiği zayıf bir kusur göstergesi: 103 adayın 5'i (≈%5) gerçekten kusurlu çıktı. "Çoğunluk yanlış şıkta" olan soruların çoğu yalnızca zor.
- Asıl kusur türü yine mevzuat eskimesi (İYUK 60→30 gün) ve açıklama hataları; düz anahtar yanlışı çıkmadı.
- 7499 sayılı Kanun'un İYUK md 10/11'de 60 günü 30'a indirmesi başka sorulara da sızmış olabilir: bankada "60 gün / altmış gün" + zımni ret geçen sorular hedefli taranmalı (ajansız, sorgu ile).
- Denetçi notu: `--madde` komutu bir kümede sonuç vermedi (öteki kümelerde çalıştı); o denetçi maddeleri salt okunur sorguyla aldı.

## UYGULANDI (9 Ara 2026, kullanıcı onayı "Evet, uygula")

Betikler: `sik-metni-guncelle.ts` (iz: `docs/32-yayin-denetimi/sik-guncelleme.jsonl`), `soru-arsivle.ts`
(yedek: `docs/32-yayin-denetimi/arsiv-yedek.json`, 16 kayıt; defter: `ilerleme.jsonl`). Hepsi veritabanında doğrulandı.

| # | Soru | İşlem |
|---|---|---|
| 1 | `6d2f3b86` (sürüm `c217a9ef`) | ARŞİVLENDİ (eskime). Denemede kullanılmamıştı. |
| 2 | `fe940727` (sürüm `4c870619`) | ARŞİVLENDİ (bozuk: iki yanlış ifade). Denemede kullanılmamıştı. |
| 3 | `a2cf5432` | Köke ve açıklamaya "16/7/2026 tarihli Resmî Gazete" eklendi (RG 16/7/2026, 33311; dayanak `docs/48-mevzuat-dipnot-temizligi/5271-kuru-rapor.md`). Artık hesaplanabilir. 16/4/2027'de eskir. |
| 4 | `3ba1f9d9` | Köke "özel af niteliğindeki" eklendi; E şıkkında "kanunun iptal eder" → "kanunu iptal eder" (yazım). |
| 5 | `7818c73d` | Açıklamanın son üç cümlesi md 30'a dayandırıldı (2942 md 30 mevzuat.gov.tr'den doğrulandı: "altmış gün içinde cevap vermez ise"). |
| 6 | `0575fe50` | Açıklamanın D bölümü düzeltildi (md 82/1: kamu tüzel kişilerinde görev). |
| 7 | `98b276a3` | Açıklamada m.165-173 → m.166-173. |

Yapılmayanlar: "Karar değiştirmeyen" başlığındaki bulgular (yanlış madde bağı, aynı metinli şıklar, mükerrer, künye/yazım
hataları, teyit bekleyen üç soru) ve 60 gün taraması (12 aday) kullanıcı kararı bekliyor.
