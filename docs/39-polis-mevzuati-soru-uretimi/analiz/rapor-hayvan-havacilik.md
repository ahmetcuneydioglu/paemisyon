# Hayvanları Koruma Kanunu (5199) ve Türk Sivil Havacılık Kanunu (2920): sınav ve kaynak analizi

Doc 39, tur 20, grup B, 3 Ara 2026. Analist raporu; soru yazılmadı, yuva önerildi. Kaynaklar:
- `mevzuat/5199.txt` (40 madde başlığı: md 1–33, 28/A, Ek 1–2, Geçici 1–4) ve `mevzuat/2920.txt` (154 başlık: md 1–150, 68/A, Ek 1–3);
- `5199-mevcut-sorular.txt` (0), `5199-diger-konu-sorulari.txt` (0), `5199-cakisma-sorulari.txt` (0), `5199-notlar.txt` (boş);
- `2920-mevcut-sorular.txt` (0), `2920-diger-konu-sorulari.txt` (1), `2920-cakisma-sorulari.txt` (23 soru; grep ile okundu), `2920-notlar.txt` (boş);
- komşu taban: `5237.txt` + mevcut (md 151/2 mülga, md 177), `5326.txt` + mevcut (md 32, 41/3), `5271-mevcut-sorular.txt` (md 91), `2559-mevcut-sorular.txt` (md 9), `5188.txt` + mevcut (md 7), `5682-mevcut-sorular.txt`, `ogh-yon.txt` (havalimanı hükümleri; grup C);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: "hayvan" 0 isabet; "uçak, hava aracı, havaalanı, pilot" yalnız idare korpusunda 1 isabet (Yozgat kafeterya sorusu; 5302 konusu).

Resmî metinler mevzuat.gov.tr tam metin ucundan 3 Ara 2026'da indirildi (scratchpad `analist-b/indirilen/5199-iframe.html`, `2920-iframe.html`). HTML düz metne çevrildi (`analist-b/5199-resmi.txt`, `2920-resmi.txt`) ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı (`analist-b/betik/karsilastir.py`, `ic-ekler.py`). AYM kararları: 5199 için gerekçeli kararın tam metni hukukihaber.net'ten okundu (anayasa.gov.tr ve normkararlarbilgibankasi sertifika hatası verdi; PDF indirilemedi). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler** (`rapor-5326-kabahatler.md` ile aynı). Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **F** fiil→yaptırım · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **⚑ metinde yok**: metin dışı hukuk bilgisi; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluğun sahada uyguladığı ya da kolluğa dokunan hüküm. **TL**: değeri para tutarına dayanan hüküm.

## 0. Özet tablo

| Kanun | Resmî doğrudan soru | Bankada (konu) | Diğer konu: ilgili / sınır / ilgisiz | Çakışma: ilgili / sınır / ilgisiz | Asıl komşu taban |
|---|---|---|---|---|---|
| 5199 | 0 (PAEM, Misyon, GYS hiç sormamış) | 0 | 0 / 0 / 0 | 0 / 0 / 0 | TCK md 151/2 (7332 ile mülga; banka metninde "Mülga" yazılı), TCK md 177 (bankada soru yok), 5326 md 41/3 (hayvan kesimi; bankada soru yok) |
| 2920 | 0 | 0 | 1 / 0 / 0 (İHA uçuşu: İPC merci, 5326 konusunda) | ≈2 / ≈4 / ≈17 | CMK md 91 (gözaltı süresi; 19 soru), 2559 md 9 (önleme araması; 8 soru), 5188 md 7 (1 öncüllü soru), 5682 md 2 ve md 20 (havalimanı giriş işlemi, uçak mürettebatı belgesi), CMK md 14 (yurt dışı suçta yetki; uçak vakası) |

2920 çakışma dosyasının 23 sorusundan 9'u Güncel Olaylar, 2'si Genel Kültür, 4'ü Protokol, 1'i Türkçe: konu dışı. İdare Hukuku'ndaki 3 soru (SHGM'nin bağlı olduğu bakanlık ×2, havaalanı kafeteryası ruhsatı) sınır; 5682 ve 5271 soruları sınır. 2920'yi ölçen tek ilgili soru İHA sorusudur.

**5199**
- **PAEM bu kanunu hiç sormadı;** banka da hiç ölçmedi. Bağ orta-zayıftır: kanunun büyük kısmı Tarım ve Orman Bakanlığı ile belediyelerin idari yükümlülüğüdür (bakımevi, kurul, mali destek, eğitici yayın).
- **Kolluğa değen çekirdek 2021'de eklenen md 28/A'dır** (adli cezalar). Ev hayvanını öldürme, işkence, cinsel saldırı, dövüştürme suçları; soruşturmanın muhakeme şartına bağlanması (28/A/8); el konulan hayvanın götürülmesi (28/A/9). Kolluk bu suçların ihbarını alan ve suçüstünde işlem yapan birimdir. Sınav değeri buradadır.
- **İkinci küme:** idari yaptırımın merci (md 25 ↔ md 17), yasaklardaki yaş eşiği (14/d), izinli folklorik gösteri (11/2 ↔ 28/A/5).
- **PAEM'in bakışı (kestirim).** PAEM öbür kanunlarda yeni değişen hükmü ve kolluğun yanındaki ikinci merciyi soruyor (`rapor-5326` §1). 5199'da bunun karşılığı 28/A'nın muhakeme şartı ve merci hükümleridir. 2024 (7527) değişikliklerinin çoğu belediye ve bakımevi yükümlülüğüdür; kolluk değeri düşüktür ve AYM'de oyçokluğuyla geçmiştir (§6).
- **Dürüst sayım: 8 yuva** (p1 5, p2 3; p2'nin #3'ü isteğe bağlı). **Beklenen KABUL 4–5.**
- **Metin.** Banka gövdesi resmî metinle sözcük sözcük aynıdır; 7332 ve 7527 değişiklikleri işlenmiş. AYM 7527'ye yönelik iptal davasını reddetti (hiçbir kural iptal edilmedi); 28/A/8'e yönelik 2022 davası da reddedildi. Yürürlüğü bekleyen hüküm yok.

**2920**
- **PAEM bu kanunu hiç sormadı;** bağ zayıftır. 154 maddenin ≈120'si sicil, ipotek, ruhsat, taşıma sözleşmesi ve sorumluluk hukukudur.
- **Kolluğa değen hüküm sayısı azdır:**
  - kaptan pilotun cezai yetkileri (md 102);
  - havaalanında arama ve özel güvenlik (md 40; ek fıkralar 2024'te 7519 ile geldi);
  - zorunlu inişte bildirim (9/3);
  - uçuş yasakları ve cezaları (93 ↔ 141);
  - İHA kayıt yükümlülüğü (md 144; 2024).
- **Dürüst sayım: 5 yuva** (`2920-p1`). **Beklenen KABUL 2–3.** Parti boş da kalabilir; geçerli sonuçtur.
- **Metin.** Banka gövdesi resmî metinle sözcük sözcük aynıdır; 7590 (24/7/2026; yürürlük 31/7/2026) değişiklikleri de işlenmiş (md 42, 94, 143).
- **Tuzaklar:**
  - eski kurum adları çok sayıdadır ("Ulaştırma Bakanlığı", "Ulaştırma, Denizcilik ve Haberleşme Bakanlığı", "Gümrük ve Tekel Bakanlığı", "Gümrük ve Ticaret Bakanlığı", "Maliye Bakanlığı", "Bakanlar Kurulu");
  - TL tutarları resmî sayfadaki 2026 tablosundan farklıdır;
  - md 94 2026'da yeniden yazıldı.

**◆ Kolluğa doğrudan değen hükümler**

| Kanun / hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| 5199 28/A/1–5 | hayvana karşı suçlar; hapis aralıkları | yok | 5199-p1 #1 |
| 5199 28/A/6–7 ↔ 28/2, md 30 | suçta ve kabahatte artırım ölçüleri | yok | 5199-p1 #2 |
| 5199 **28/A/8** | soruşturma muhakeme şartına bağlı; suçüstünde genel hükümler; sahipli hayvanda şikâyet yolu | yok | 5199-p1 #3; ikinci açı yedek |
| 5199 28/A/9 (= 28/3) | el konulan kedi ve köpeği bakımevine kim götürür | yok | 5199-p1 #4 |
| 5199 11/2 ↔ 28/A/5 | izinli folklorik gösteri dövüştürme suçu değildir | yok | 5199-p1 #5 |
| 5199 md 24, 25, 17/1 | el koyma, bulundurma yasağı, İPC merci, yetki devri | yok | 5199-p2 #1, #3 |
| 5199 14/d | satış yasağında yaş eşiği | yok | 5199-p2 #2 |
| 5199 md 21 | hayvana çarpan sürücünün yükümlülüğü | yok | yazılmaz (sağduyu) |
| 2920 **md 102** | kaptan pilot, kolluk el koyuncaya kadar tutma, arama, alıkoyma | yok | 2920-p1 #1 |
| 2920 **md 40 ek fıkralar** (2024) | yolcu araması; özel güvenliğin arama şartı; sahipsiz bagaj; CMK saklı | yok | 2920-p1 #2 |
| 2920 9/3 | zorunlu inişte bildirim ve güvence altına alma | yok | 2920-p1 #3 |
| 2920 93 ↔ 141 | uçuş sırasında yasak fiiller ve hapis kademeleri | yok | 2920-p1 #4 |
| 2920 md 144 | İHA kaydı; kayıtlar kollukla paylaşılır; izinsiz uçuşta kolluk tespiti | İPC merci 1 soru | 2920-p1 #5 (süre); merci tükendi |
| 2920 42/2 (2026) | kolluk kazaya uğrayan hava aracına yardımla yükümlü | yok | yazılmaz (sağduyu; yeni) |
| 2920 md 11 | kaza yerinde delil muhafazası: mahalli mülki amirler | yok | yedek (savcı ile ikinci doğru riski) |

---

## Metnin durumu (BAĞLAYICI)

### 5199

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi. 40 madde başlığının 40'ında banka gövdesi resmî gövdeyle sözcük sözcük aynı çıktı. Farklar yalnız biçimseldir:
- kısım ve bölüm adları ile dipnot işaretleri ([1]–[32]) bankada yok;
- bankada md 28/A, md 28'den önce duruyor (resmî sıra 28 → 28/A);
- Ek ve Geçici maddeler resmî metinde md 31 ile md 32 arasında, bankada md 33'ten sonra.

Kesik, kaymış ya da eksik fıkra yok. Gövdeye karışmış dipnot artığı yok.

**Resmî değişiklik cetveli (aynen):**

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 5728 | 26, 27, 28, 29 | 8/2/2008 |
| 5996 | 23 | 13/12/2010 |
| **7332** | 3, 4, 5, 6, 8, 9, 10, 14, 15, 16, 17, 19, 20, 22, 28, 28/A, Ek 1, Ek 2, Geçici 3, Geçici 4 | 14/7/2021 (10/1'e eklenen cümle 14/7/2022) |
| **7527** | 1, 3, 4, 5, 6, İkinci Kısım Dördüncü Bölüm başlığı, Üçüncü Kısım İkinci Bölüm başlığı, 13, 14, 16, 17, 18, 19, 24, 28, 28/A, 31, Ek 1, Geçici 4 | 2/8/2024 |

- Cetvelde AYM satırı yok. Son üç yılda (Aralık 2023 sonrası) tek değiştiren kanun 7527'dir.

**AYM**

| Karar | Konu | Sonuç | Kullanım |
|---|---|---|---|
| E.2021/97, K.2022/36, 24/3/2022 (RG 8/6/2022) | 7332 md 12 ile eklenen **28/A/8 birinci cümle** (soruşturmanın il/ilçe müdürlüğü başvurusuna bağlanması) | **ret**, oyçokluğu (Başkan karşı oy) | Hüküm yürürlükte; 5199-p1 #3 |
| E.2024/151, K.2025/107, 7/5/2025 (RG 1/12/2025, sayı 33094) | 7527'nin 16 maddesi: md 1, 3/f-k, 4/b-d-j, 6, 13, 14/h-o, 16, 19, 24, 28, 28/A/2, Ek 1, Geçici 4, md 5 ve md 18 | **hiçbir kural iptal edilmedi**; başlıklar için "karar verilmesine yer olmadığına"; çoğu ret oyçokluğu | Bkz. alt satırlar |
| aynı karar: **6/1 "kanuni istisnalar hariç"**, **13/2**, **14/1-h "Kanunî"**, **16/1-b "her türlü önlemi almak"** | ret, **altı karşı oy** (15 üyelik kurulda sınır) | Tartışmalı ve siyasal yüklü; **yuva açılmaz** (§6) |
| aynı karar: **13/1** (bakımevindeki köpeklere 5996 md 9/3 tedbiri) | ret, iki karşı oy | Hüküm 5996'ya yollama yapar ⚑; yuva açılmaz |
| aynı karar: 28/A/2 ("ikinci ve üçüncü" ibaresi), 28/1-ı, Geçici 4 oranları | ret, **oybirliği** | 28/A/2 yuvası güvenli |
| aynı karar: **Ek 1/3** (belediye başkanı ve yetkililere hapis) | ret, oyçokluğu (üç karşı oy) | yalnız çeldirici değer kaynağı |

- 2021 öncesi TCK md 151/2'nin içeriği bu klasörde yok (banka TCK metninde "(Mülga: 9/7/2021-7332/17 md.)"). Eski rejim **doğrulanamadı**; çeldirici bile yapılmaz.
- 7332 ile yapılan öteki değişikliklere açılmış bir AYM davası arama sonuçlarında çıkmadı: **doğrulanamadı**, ama yalnız 28/A/8 davası bulundu.
- Danıştay: 5199 kanun olduğundan doğrudan Danıştay iptali yok. Kanuna dayanan yönetmeliklerin (tehlike arz eden hayvanlar, bakımevleri) durumu **doğrulanamadı**.

**Dipnotlar ve bugünkü metin (yuva ya da kaçınma etkisi olanlar)**

| Hüküm | Resmî şerh | Bugünkü metin | Kullanım |
|---|---|---|---|
| 3/f, 3/j | 7527: "sahipsiz" ve "sahipli hayvan" tanımları değişti | sahipli = kayıtlı ev hayvanı; sahipsiz = sahipli dışındaki evcil hayvan | Tanım sorusu yazılmaz (AYM'de tartışıldı; eski tanım sayfada yok, **doğrulanamadı**). |
| 4/b | 7527 ile mülga | — | Hiçbir yerde anılmaz. |
| 4/k ikinci cümle | 7332 | kedi ve köpek sahiplerine dijital kimliklendirme yükümlülüğü | Geçici 4/4'teki son tarih (31/12/2025) geçti; yükümlülük sürüyor. Yuva yok (TL'ye bağlı yaptırım: 28/1-a). |
| 6/1 | 7527: "3285 sayılı ... durumlar dışında" → "kanuni istisnalar hariç" | öldürme yasağı, kanuni istisnalar hariç | AYM'de altı karşı oy; **yuva yok**. |
| 6/4 son cümle, Ek 1/2 son iki cümle | 7527 | bakımevine alınan hayvan veri sistemine kaydedilir; rehabilite edilen köpek sahiplendirilinceye kadar bakımevinde kalır | belediye yükümlülüğü; yuva yok |
| md 13 (başlık "ötanazi"), 13/1–2 | 7527 ekledi | 5996 md 9/3 tedbiri; Avrupa Sözleşmesi kapsamında idari tedbir | ⚑ ve tartışmalı; **yuva yok** |
| 13/3–4 | eski 13/1–2; 28/1-ı'deki "ikinci" → "dördüncü" | yavrulama, gebelik, süt anneliği dönemi; ölü bertarafı | düşük değer |
| 14/h | 7527: "Tıbbî" → "Kanunî ve tıbbî" | | AYM'de altı karşı oy; yazılmaz |
| **14/o** | 7527 ekledi | yerel yönetimler adına toplanan hayvanı bakımevi dışına terk / bakımevindeki köpeği dışarı bırakma yasağı | Yaptırımı TL (28/1-j). Belediye görevlisini hedefler; kolluk değeri düşük. Yuva yok. |
| md 18 | 7527 ile mülga ("yerel hayvan koruma görevlileri"); "hayvan koruma gönüllüsü" ibaresi 28/2 ve 28/A/7'den çıkarıldı | — | **"Hayvan koruma gönüllüsü" artırım sebebi olarak çeldirici bile olmaz** (eski metin). |
| md 24 son cümle | 7527 | sahiplendirilme niteliği olanlar bakımevinde barındırılır | 5199-p2 #3'te açıklama sınırı |
| 28/1-j | 7527: (n) bendi tutarı değişti, (o) bendi eklendi | TL | sorulmaz |
| **28/A/2** | 7527: "birinci" → "birinci, ikinci ve üçüncü" (13. madde fıkraları) | ev ve evcil hayvanı kasten öldürme; md 12 kesim ve 13/1–3 hâlleri dışında | 5199-p1 #1. Kökte istisna hâli (ötanazi, kesim) anılmaz. |
| 28/A/7, 28/2 | 7527: "hayvan koruma gönüllüsü" çıkarıldı | veteriner hekim, veteriner sağlık teknisyeni, (…), dernek ve vakıf üyeleri, bakmak ya da korumakla görevli kişiler | 5199-p1 #2 |
| md 31 | 7527: 3285 ve 4631 → "5996 sayılı Kanun" | 4915, 5996, 1380 saklı | sorulmaz |
| Ek 1/1, 1/2 | 7527: "büyükşehir ilçe belediyeleri ile diğer" çıkarıldı; "ile il özel idareleri" eklendi | bakımevi kurma zorunluluğu: büyükşehir, il belediyeleri ve nüfusu yirmi beş bini aşan belediyeler | Belediye yükümlülüğü; değer D. Yedek bile değil. |
| **Ek 1/3** | 7527 ile değişik | kaynağı ayırmayan ya da başka amaca harcayan belediye başkanı ve yetkililerine **altı aydan iki yıla kadar** hapis | Kamu görevlisi suçu; kolluk bağı zayıf. Değeri yalnız 5199-p1 #1'de çeldirici kaynağıdır. |
| Geçici 3 | 7332; Bakanlıkça "tehlike arz eden hayvanlar" düzenlemesi yürürlüğe konuluncaya kadar dört ırk için geçici rejim | Düzenlemenin çıkıp çıkmadığı (yani maddenin bugün uygulanıp uygulanmadığı) **doğrulanamadı** | **yuva yok**; ırk adları hiçbir yerde kullanılmaz |
| Geçici 4/1–3 | 7527 | 31/12/2028; binde beş, büyükşehirde binde üç; yüzde 40 | geçici madde, bütçe; sorulmaz |
| md 12/2 | — | "Diyanet İşleri Başkanlığının bağlı olduğu Bakanlık" | eski yapı (Başkanlık bugün Cumhurbaşkanlığına bağlı ⚑); sorulmaz |
| 6/6 | — | "Maliye Bakanlığı" | eski ad; sorulmaz |
| md 33 | — | "Bakanlar Kurulu" | eski organ; sorulmaz |
| 15/1-d | 7332 | "Çevre ve şehircilik il müdürü" | bakanlık 2021'de yeniden adlandırıldı (6/3'te yeni ad var); kurul sorusu zaten yazılmaz |

**Para tutarları.** md 28 ve Ek 2/3, Geçici 3'teki bütün tutarlar TL'dir. Hiçbiri doğru şık, çeldirici ya da vaka olgusu olmaz. Nitel ölçüler kullanılabilir: "hayvan başına", "iki kat" (28/2), "bir kat / üç kat" (md 30), "yarı oranında" (28/A/6–7), "yüz günden az olmamak üzere" (28/A/3).

### 2920

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi. 154 madde başlığının 154'ünde banka gövdesi resmî gövdeyle sözcük sözcük aynı çıktı. Farklar yalnız biçimseldir: kısım ve bölüm adları ile dipnot işaretleri ([1]–[28]) bankada yok; md 27 başlığına değişiklik notu eklenmiş. 7590'ın 2026 değişiklikleri (42/1 ek ibare, 42/2, md 94, 143/3) bankada işlenmiş. Resmî sayfanın sonunda **143 ve 144'teki para cezalarının 2026 tablosu** var (29/12/2025 tarihli, 33122 sayılı RG'deki 2026/1 Tebliğ); bankada yok (TL; sorulmaz).

**Resmî değişiklik cetveli (son dönem, aynen):**

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 5728 | 12, 13, 14, 18, 47, 98, 102, 141, 142, 143, 144, 145 | 8/2/2008 |
| KHK 661 | 143 | 2/11/2011 |
| 6495 | 3/c | 2/8/2013 |
| 6496 | 47 | 31/7/2013 |
| KHK 671 / 6757 | 98 | 17/8/2016 · 24/11/2016 |
| KHK 674 / 6758 | 144 | 1/9/2016 · 24/11/2016 |
| 7061 | 40, Ek 1 | 5/12/2017 |
| KHK 703 | 7, 40, 64, 89, 98, 101, 124, 148, Ek 2 | 9/7/2018 |
| 7166 | 98 | 22/2/2019 |
| 7491 | 31 | 28/12/2023 |
| **7519** | 27, 35, 40, 47, 143, 144, Ek 3 | 9/7/2024 |
| **7590** | 42, 94, 143 | **31/7/2026** |

**AYM**
- Dipnot [8]: 18/2-b'deki "milli savunmaya karşı suçlar, devlet sırlarına karşı suçlar veya casusluk suçlarından" bölümü AYM'nin 25/2/2010 tarihli, E.2008/17, K.2010/44 sayılı kararıyla iptal edildi. Bankada "(…)" olarak duruyor. Hüküm ruhsat şartıdır; yuva yok.
- **md 144 (İHA):** Haberlere göre AYM 30/11/2023'te Bayburt Sulh Ceza Hâkimliğinin itirazı üzerine 144'teki bir İPC fıkrasını (SHGM'nin İHA kurallarına uymayanlara ceza) iptal etti. 7519 (2024) maddeyi yeniden düzenledi; bankada dört "Mülga fıkra: 7519" satırı var. Karar resmî sayfanın cetvelinde görünmüyor; iptal edilen fıkranın lafzı ve bugünkü fıkralarla ilişkisi **doğrulanamadı**. Bugünkü 144'ün yalnız kayıt yükümlülüğü (ikinci fıkra, KHK 674 kökenli; 7519 yalnız tutarları değiştirdi) yuvada kullanılır.
- 7519 ve 7590'a açılmış bir iptal davası arama sonuçlarında çıkmadı: **doğrulanamadı**. 7590'ın 31/7/2026'daki yayımından bu yana dava süresi (60 gün) geçti; dava açılıp açılmadığı bilinmiyor.

**Dipnotlar ve bugünkü metin (kolluk kümesi)**

| Hüküm | Resmî şerh | Bugünkü metin | Kullanım |
|---|---|---|---|
| 3/c | 6495 (2013) | devlet hava aracı: askerlik, **güvenlik**, gümrük ve orman yangınlarıyla mücadele | Yedek. 2/2 ile birlikte: devlet hava araçları açık hüküm yoksa kapsam dışında. |
| md 7 | KHK 703: "Bakanlar Kurulu, Genelkurmay Başkanlığının olumlu görüşü üzerine" → "Cumhurbaşkanı" | uçuş yasağı ve sınırlaması: Cumhurbaşkanı | Merci "Cumhurbaşkanı" varsayılandır; yazılmaz. Eski "Bakanlar Kurulu" çeldirici bile olmaz. |
| 9/2 | — | "Ulaştırma Bakanlığı, Gümrük ve Tekel Bakanlığı ve İçişleri Bakanlığı" müşterek kararı | eski adlar; 9/2 sorulmaz |
| **9/3** | — | zorunlu inişte bildirim ve güvence altına alma | 2920-p1 #3 |
| md 10, 11 | — | kaza bildirimi "Ulaştırma Bakanlığına"; ilk tedbirler "mahalli mülki amirler" | md 10 eski ad: yazılmaz. md 11 yedek. |
| md 12–14 | 5728 | "Araştırma ve İnceleme Kurulu" (Ulaştırma Bakanlığınca görevlendirilen) | Bugün bu görev başka bir yapıda olabilir; **doğrulanamadı**. Yazılmaz. |
| **md 40** | 7061 (2017) yeniden yazdı; KHK 703 ikinci fıkrayı kaldırdı; **7519 (2024) altı fıkra ekledi** | aşağıda | Ek fıkralar yuvadır (2920-p1 #2). 40/1 ve 40/3'teki bakanlık adları eskidir ("Ulaştırma, Denizcilik ve Haberleşme", "Gümrük ve Ticaret"). Güvenlik Komisyonu fıkrası (40/3) yazılmaz. Ek 2 "Milli Sivil Havacılık Güvenlik Kurulu" atıflarını "Cumhurbaşkanınca belirlenen kurul veya merci"ye çevirdi. |
| 42/1, **42/2** | **7590 (2026)** | kolluk kuvvetleri ve diğer yetkililer, kazaya uğrayan hava aracına, ekibe, yolculara ve kurtarma ekibine yardımla yükümlü | Yeni ama sağduyu ("kolluk yardım eder"); yazılmaz. |
| **md 94** | **7590 (2026) başlığıyla birlikte değişti** | önleme talimatlarına uyma ve inme zorunluluğu (Türk hava sahası; yabancı devlet hava sahasında Türk sicilli araçlar) | 141/1 md 94'e yollama yapar; suçun bugünkü kapsamı (özellikle 94/2) ve eski 94'ün lafzı sayfada yok. **Yuva yok** (§6). |
| md 98/1–3 | 5728; 6757; 7166 | soruşturma ve kovuşturmada yeterlik belgesinin geri alınması; TSK'dan ve İçişleri uçucularından mecburi hizmeti bitirmeden ayrılanlar | 98/3 EGM ve Jandarma uçucularını ilgilendirir; yedek (kurum içi). |
| md 101 | KHK 703 (bir ibare) | kaptanın idari yetkileri; doğum ve ölüm tutanağı | yedek |
| **md 102** | 5728 (2008) birinci fıkra | kaptanın cezai yetkileri | 2920-p1 #1 |
| 141 | 5728 | 141/1: md 7, 36, 91, 92, 94 ve 93 (b, c, e, g) → altı ay–üç yıl hapis; 141/2: md 31, 32, 9/1 ve 93 (a, d, f, h) → iki ay–iki yıl hapis | 2920-p1 #4 (yalnız 93 bendi kökte) |
| 143/1–2 | 5728, KHK 661, 7519 (tutarlar) | TL aralıkları | TL; sorulmaz |
| **143/3** | **7590 (2026) ekledi** | tüzel kişilere alt ve üst sınır beş katı | Nitel ölçü; kolluk bağı yok. Yedek bile değil. |
| 143 son fıkra | KHK 661 | İPC'ye karar veren: "Ulaştırma Bakanlığı Sivil Havacılık Genel Müdürü" | yedek (144'teki mülki amirle ayırt etme) |
| **md 144** | KHK 674 / 6758; **7519 (2024)** | kayıt yükümlülüğü; izinsiz uçuşta kolluk tespiti + mülki idare amiri İPC; SHGM düzenlemesi | Merci bankada (§2). 2920-p1 #5: süre. |
| Ek 1 | 7061 | hurda hava aracı tasfiyesi | sorulmaz |

**Eski kurum adları (2920).** "Ulaştırma Bakanlığı" (md 9, 10, 13, 17, 18–30, 32, 36, 41, 42, 91, 93, 95, 98, 147), "Ulaştırma, Denizcilik ve Haberleşme Bakanlığı" (40/1, 40/3–4, 47/4–5, Ek 1/3), "Gümrük ve Tekel Bakanlığı" (9/2), "Gümrük ve Ticaret Bakanlığı" (40/3), "Maliye Bakanlığı" (Ek 1/5), "Bakanlar Kurulu" (md 150), "Türkiye Cumhuriyeti Hükümeti" (md 90), "Medeni Kanun" (md 17). Güncel ad ("Ulaştırma ve Altyapı Bakanlığı") yalnız md 47 ve md 94'te geçiyor. **Kural: eski ad doğru şık olmaz. Bakanlık merci olan hüküm (md 10, 32, 91, 93 son fıkra, 95, 98/1) yuva olmaz.**

**Para tutarları (2920).** 143/1–2 ve 144'ün bütün tutarları TL'dir ve 2026 tablosuyla farklıdır. Hiçbiri kullanılmaz. Nitel ölçüler ("beş katı", "aynı gün", "üç gün", "beş yüz gram") TL değildir; "beş yüz gram" eşiği yuvada kullanılmaz (bireysel kayıt için eşik uygulanıp uygulanmadığı metinde açık değil; §6).

---

## §1 Resmî sorular

Yok. İki korpusta 5199 ve 2920'yi ölçen resmî soru bulunmadı. Taranan sözcükler: "hayvan", "uçak", "hava aracı", "havaalanı", "havalimanı", "pilot", "drone", "İHA". Tek isabet idare korpusundaki Yozgat havaalanı kafeteryası sorusudur (5302; satır 1085). Çıkarım: iki metin için PAEM'in davranışını gösteren veri yok. Yuvalar PAEM'in öbür polis kanunlarındaki alışkanlığına göre seçildi (merci, süre, ceza türü, kolluğun yanındaki ikinci merci; `rapor-5326` §1).

## §2 Komşu bankada ölçülenler

| Hüküm | Komşu bankada ölçülen açı | Etki |
|---|---|---|
| 5199 28/A (hepsi) | Yok. TCK md 151 sorularının hiçbiri hayvanı ölçmüyor; TCK 177 ve 5326 41/3 için soru yok. | Yuvalar boştadır. TCK 151/2'nin mülga olduğu banka TCK metninde yazılı; "mala zarar verme" çeldirici olarak yalnız 5199-p1'de ve açıklamada içerikle anılmadan kullanılabilir. |
| 5199 md 25, 17, 24 | Yok. 5326 bankasında "kolluk İPC verir" ve "mülkiyet mülkî amir" alışkanlığı güçlü (87 soru). | Polis adayının 5326 alışkanlığı yanlış şıkka gider: soru lehine. |
| 5199 14/d (yaş) | Yok. Komşu yaş değerleri bankada dolu: on beş (5326 11/1; 43/C/5), on sekiz, on üç (2918 hayvan sürücüsü yaşı; 2918 bankasında hayvan sorusu yok). | Gerçek çeldirici kaynağı |
| 5199 11/2 | Yok. 2911 bankasında toplantı ve gösteri için "valilik / mülki amir" alışkanlığı var. | Yanlış şıkka gider: lehte |
| 2920 md 102 | Yok. CMK md 91 bankada 19 soru; "yirmi dört saat / 24 saat" CMK bankasında 32 satırda (kök ya da şık) geçiyor. | "Yirmi dört saat" en güçlü çeldiricidir; doğru şık olmaz. |
| 2920 md 40 ek fıkralar | Yok. 2559 md 9 (önleme araması: hâkim kararı, gecikmede mülki amirin yazılı emri) 8 soru; 5188 md 7 bir öncüllü soru (yakalama). | 2559 alışkanlığı iki yöne çalışır: "hâkim kararı" yanlışa, "mülki amirin yazılı emri" doğruya yakın gider. Doğru şık tek başına "mülki amir" olmamalı (§7). |
| 2920 md 144 | **5326 konusundaki İHA sorusu** (`2920-diger-konu-sorulari.txt`): izinsiz İHA uçuşunda İPC'yi mülki amir verir; şıklarda "kolluk m.32", "SHGM Genel Müdürü ve müsadere", "casusluk". Kök "2026 idarî para cezası uygulamasına göre". | **144'ün merci açısı tükendi.** Kolluk tespiti ve mülki amir yeni soruda doğru şık olmaz. Yalnız kayıt süresi açık. |
| 2920 9/3, 141, 93 | Yok. | — |
| 2920 genel | 5682 md 2 (havalimanında giriş işlemi gümrükten önce), md 20 (uçak mürettebatı belgesi); İdare: SHGM'nin bağlı olduğu bakanlık (2 soru), havaalanı kafeteryası ruhsatı | Sınır; bu değerler doğru şık olmaz. |

## §3 Değer tablosu (yalnız aday maddeler)

### 5199

| Hüküm | Değer | Açı | ◆ | [K→K] | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|
| 28/A/1 | O | S | ◆ | | nesil yok etme ağır; sezgi | yalnız çeldirici değer kaynağı |
| **28/A/2** | Y | S | ◆ | | ceza aralığı ezberi; sezgi yok | p1 #1 |
| 28/A/3 ↔ 28/A/5 | O | F | ◆ | | "en ağırına hem hapis hem para" sezgisi | yedek |
| 28/A/4 | O | S | ◆ | | 28/A/3 ile aynı aralık | çeldirici kaynağı |
| **28/A/6–7 ↔ 28/2, md 30** | Y | A | ◆ | evet | "görevliye ceza ağırlaşır" sezgisi var, ölçüsünü vermez | p1 #2 |
| **28/A/8** | Y | Ş, M, İ | ◆ | evet | "kamu davası re'sen" sezgisi yanlışa gider | p1 #3 |
| **28/A/9 (= 28/3)** | Y | M | ◆ | | "el koyan götürür" sezgisi yanlışa gider | p1 #4 |
| **11/2 ↔ 28/A/5** | O/Y | M, İ | ◆ | evet | "gösteriye vali izin verir" sezgisi yanlışa gider | p1 #5 |
| **md 25 ↔ 17/1** | Y | M | ◆ kısmen | | "kolluk İPC verir"; "hayvan → tarım" sezgisi Bakanlık şıkkını buldurur | p2 #1 (devir açısı) |
| **14/d** | O | S | ◆ | | on altı varsayılan değil | p2 #2 |
| **md 24** | O | Sn | ◆ | | "el konur" sağduyusu; bulundurma yasağı ayırt edici | p2 #3 (isteğe bağlı) |
| md 21 | O | Sn | ◆ | | sağduyu ("tedaviye götürür") | yazılmaz |
| 14 listesi (a–o) | O | K | ◆ | | olumsuz kökte yanlış öğe 6/2 gibi başka yasaktan gelirse iki okumalı | yazılmaz |
| 14/ı (2/3 gebelik) | D | S | | | ezber | yazılmaz |
| md 15–16 (il kurulu) | D | M, S | | | kurum içi işleyiş; kolluk üye değil | yazılmaz (23 Kas kural 7) |
| 5/5 (haciz yasağı) | D | İ | | | icra; kolluk bağı yok | yazılmaz |
| 10/1 ikinci cümle | D | K | | | ticari | yazılmaz |
| Ek 1/1–2 | D | M, S | | | belediye yükümlülüğü | yazılmaz |
| Ek 1/3 | O | S | | | kamu görevlisi suçu | yalnız çeldirici değer |
| md 1–4, 6, 7–9, 12, 13, 19, 20, 22, 31–33, Ek 2, Geçici 1–4 | D | — | | | — | yazılmaz (§6) |

### 2920 (yalnız kolluk kümesi; geri kalan ≈120 madde D, dışarıda)

| Hüküm | Değer | Açı | ◆ | [K→K] | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|
| **md 102/1** | Y | S, K | ◆ | evet | "CMK: yirmi dört saat" yanlışa gider | p1 #1 |
| 102/2 | O | M | ◆ | | yurt dışında konsolosluk: sağduyu | yedek (p1 #1 ile birlikte yazılmaz) |
| 101/1 ↔ 102 | O | A | ◆ | | "kaptan her şeyi yapabilir" sezgisi | yedek |
| 101/2 | O | M | | | doğum ve ölüm; "mahalli yetkililer" geniş | yedek |
| **md 40 ek fıkra 3–4** (özel güvenliğin araması) | Y | Ş, M | ◆ | evet | 2559 "hâkim kararı" yanlışa; "mülki amir" kısmen doğruya | p1 #2 |
| 40 ek fıkra 5 (sahipsiz bagaj) | Y | Ş | ◆ | evet | p1 #2 ile aynı unsurlar | yedek (birlikte yazılmaz) |
| 40 ek fıkra 1 (elle aramayı kabul etmeyen yolcu) | O | Sn | ◆ | | sağduyu "binemez" | yedek, zayıf |
| 40/4 (havaalanı güvenliği: 5442'ye göre görevlendirilen mülki idare amiri) | O | M | ◆ | | p1 #2 ile ortak değer | yedek |
| 40/6–7 (yolcu bilgisi paylaşımı; yabancı tescilli araçta silahlı görevli izni) | O | M | ◆ | | **İçişleri varsayılanı** cevabı verir | yazılmaz |
| **9/3** | O/Y | M, Ş | ◆ | evet | "gümrük" ve "hava trafik kontrol" sezgileri yanlışa gider | p1 #3 |
| **93 ↔ 141** | O | F | ◆ | | iki hapis kademesi; sezgi kademeyi vermez | p1 #4 |
| **144/2** (kayıt süresi) | O | S | ◆ | | "aynı gün" satıcı değeri güçlü çeldirici | p1 #5 |
| 144 (İHA uçuşunda merci) | Y | M | ◆ | | — | **bankada; tükendi** |
| 143 son fıkra ↔ 144 | O | A, M | | | bankadaki İHA sorusunun D şıkkı karşı değeri basıyor | yedek |
| md 11 | O | M | ◆ | | "savcı tedbir alır" ikinci doğru adayı (CMK) | yedek, riskli |
| 3/c + 2/2 | O | K | ◆ kısmen | | "polis helikopteri sivil mi" sorusu ilginç ama liste ezberi | yedek |
| 98/3 | O | İ | | evet | EGM uçucularına özgü; kurum içi | yedek |
| 42/2 (2026) | O | Sn | ◆ | | sağduyu | yazılmaz |
| md 94 (2026) | Y? | F | ◆ | | yeni; kapsam ⚑ | yazılmaz (§6) |
| md 7 | O | M | | | Cumhurbaşkanı varsayılanı | yazılmaz |
| md 104 | D | Sn | | | sağduyu | yazılmaz |
| md 47 | O | M | | | mülki amir İPC; bankadaki İHA sorusunun cevabıyla aynı | yazılmaz |

## §5 Ayırt etme malzemesi (çeldirici kaynakları; metinden)

**5199 hapis aralıkları ve ölçüleri** (hepsi yürürlükte; AYM'den geçti):

| Yer | Değer |
|---|---|
| 28/A/1 birinci cümle | bir yıldan beş yıla kadar hapis |
| 28/A/1 ikinci cümle | beş yıldan on yıla kadar hapis |
| 28/A/2 | altı aydan dört yıla kadar hapis |
| 28/A/3 | altı aydan üç yıla kadar hapis **ve** en az yüz gün adli para |
| 28/A/4 | altı aydan üç yıla kadar hapis |
| 28/A/5 | üç aydan iki yıla kadar hapis **veya** adli para |
| Ek 1/3 | altı aydan iki yıla kadar hapis |
| 28/A/6, 28/A/7 | yarı oranında artırım |
| 28/2 | (kabahatte) iki kat |
| md 30 | (tekrarda) bir kat; daha fazla tekrarda üç kat |

**5199 merciler:** Tarım ve Orman Bakanlığı (md 17, 25; 3/o); mahallin en büyük mülki amiri (17/1, devirle); Tarım ve Orman il veya ilçe müdürlükleri (28/A/8); Cumhuriyet başsavcılığı (28/A/8); hayvan sahibi (28/A/8 son cümle); bakımevi bulunan en yakın belediye (28/A/9, 28/3); il özel idareleri ve bakımevi kurma zorunluluğu olmayan belediyeler (Ek 1/2); il hayvanları koruma kurulu (11/2; valinin başkanlığında: md 15); Radyo ve Televizyon Üst Kurulu (md 20).

**2920 süre ve sınırlar:** aynı gün (144/2, satıcı); en geç üç gün (144/2, bireysel getirme ve devralma); 90 gün (md 16 enkaz, md 17 kaybolma); otuz gün, doksan gün, altı ay (Ek 1); "kolluk görevlileri olaya el koyuncaya kadar" (102/1); "yetkili makamlar el koyuncaya kadar" (9/3); "en kısa zamanda" (102/2); "en seri vasıta ile" (md 10).

**2920 merciler (kolluk kümesi):** havaalanı mülki idare amiri (40/4, 40 ek fıkra 3–4, 6); genel kolluk / genel ve özel kolluk gözetimi (40 ek fıkra 2–4); havaalanı yöneticisi, en yakın mülki amir veya zabıta yetkilisi (9/3); mahalli mülki amirler (md 11); mahallin en büyük mülki idare amiri (144, 47); Sivil Havacılık Genel Müdürü (143 son fıkra); yetkili makamlar ve yurt dışında Türk konsolosluğu (102/2, 101/2); hava trafik kontrol ünitesi (92, 94).

---

## §6 Kaçınılacaklar (BAĞLAYICI)

**5199**
- **TL:** md 28 ve Ek 2/3, Geçici 3'teki bütün tutarlar; tutarların oranı da ("otuz beş bin, dört bin beş yüzün kaç katı").
- **Tartışmalı ve siyasal yüklü (AYM'de altı karşı oy ya da ötanazi):** 6/1 "kanuni istisnalar hariç", md 13 (bütünü), 14/1-h, 16/1-b, sahipsiz ve sahipli hayvan tanımları (3/f, 3/j), "sokak köpeklerinin toplatılması" kurgusu. Bu hükümler doğru şık, çeldirici ya da vaka olgusu olmaz.
- **⚑ metin dışı:** 5996 md 9/3 tedbirinin içeriği; Avrupa Sözleşmesi; TCK 151/2'nin eski içeriği; "hayvan eşya mıdır" tartışması; 3285; tehlike arz eden hayvanlar listesi ve ırk adları; 4915 avcılık suçları; yönetmeliklerin içeriği.
- **Geçici 3:** Bakanlık düzenlemesinin yürürlüğe girip girmediği doğrulanamadı; geçici rejim ölçülmez.
- **Geçici 4:** geçici, bütçe, tarih; 31/12/2025 son tarihi geçti.
- **Eski metin:** "hayvan koruma gönüllüsü" (28/2 ve 28/A/7'den 2024'te çıkarıldı); "yerel hayvan koruma görevlileri" (md 18 mülga); "Bakanlar Kurulu"; "Maliye Bakanlığı"; "Diyanet İşleri Başkanlığının bağlı olduğu Bakanlık". Çeldirici bile olmaz.
- **Sağduyu:** md 21 (trafik), 7/1 (müdahaleyi veteriner yapar), 9/1, md 12, 14/a–c, 14/j–m tek başına.
- **İki okumalı:**
  - 28/A/8 son cümledeki "**de**": şikâyet yolu, il müdürlüğü başvurusunun yerine mi geçer, yanına mı eklenir? Metin "şikayeti üzerine de soruşturma yapılır" der. Soru yalnız şikâyetin **mümkün olduğunu** ölçebilir; "başvuru gerekmez" ya da "başvuru da gerekir" yönünü ölçemez.
  - 17/1 devir: "mahallin en büyük mülkî amiri" il merkezinde vali, ilçede kaymakamdır. Şıkta **vali ya da kaymakam yazılmaz**; iç içe merci doğar.
  - 28/A/7'deki "(…)" boşluğu (eski "hayvan koruma gönüllüsü"); listedeki kişiler yalnız metindeki adlarıyla anılır.
- **Kurum içi:** md 15–16 (il kurulu üyeleri, toplanma sıklığı, sekretarya), md 19, md 20 (RTÜK, yayın süreleri), Ek 1 (bakımevi kurma zorunluluğu ve nüfus eşiği).
- **Biçim:** "hangi fiil suçtur, hangisi kabahattir" eşleştirmesi (ters kök; 23 Kas ikinci bölüm kural 3); ızgara soru; "2026 uygulamasına göre" kökü.

**2920**
- **TL:** 143/1–2 ve 144'ün bütün tutarları (banka metni 2026 tablosundan farklı); 143/3'teki "beş katı" yalnız nitel olarak çeldirici olabilir.
- **md 94 (7590, 2026):** yeni; 141/1'in ona yollaması bugün yabancı hava sahasındaki Türk sicilli aracı da kapsıyor mu, **doğrulanamadı** (⚑ yer bakımından uygulama). Yuva yok. 141 sorusunun kökünde md 94 fiili kullanılmaz; şıklarda 94'e dayalı ifade yazılmaz.
- **Eski kurum adları** (yukarıdaki liste): eski ad doğru şık olmaz; merci bir bakanlık olan hüküm yuva olmaz.
- **Bankada tükenmiş:** 144'te izinsiz İHA uçuşunun İPC mercii ve tespit eden birim. Bu değerler doğru şık olmaz.
- **Varsayılan merci:** 40/6–7 (İçişleri Bakanlığı), md 7 (Cumhurbaşkanı), md 47 ve 144 (mülki idare amiri; bankada). Bu hükümlerde soru yazılmaz.
- **⚑ metin dışı:** Tokyo, Lahey ve Montreal sözleşmeleri (md 105); Şikago Sözleşmesi Ek 17; TCK 223 (ulaşım araçlarının kaçırılması); 6136 ile içtima; CMK'daki adli arama usulü (40'ta yalnız "saklıdır" denir); İHA yönetmeliğinin içeriği (ağırlık sınıfları, uçuş izni usulü); kaza inceleme kurulunun bugünkü adı.
- **İki okumalı:**
  - 144/2'de beş yüz gram eşiği bireysel kayıt yükümlülüğüne de uygulanır mı? Lafız açık değil. Kökte gram yazılmaz.
  - 102/1'de "inilen ilk havaalanı" ile "kolluk el koyuncaya kadar" yakın okunur. "İnilen ilk havaalanına kadar" şıkkı **yazılmaz** (ikinci doğru adayı).
  - md 11 ↔ CMK: kaza yerinde savcının yetkisi; md 11 sorusu ikinci doğru doğurur.
  - 9/3'te "zabıta yetkilisi" polis ve jandarmayı kapsar. Şıkta "jandarma" ya da "polis" ayrı yazılmaz; iç içe olur.
- **Sağduyu:** 42/2, md 104, 40 ek fıkra 1, md 100.

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir (24 Kas kural 9).

### `5199-p1` adli cezalar ve muhakeme (tavan 5; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 28/A/2 | S. Doğrudan: ev hayvanını kasten öldüren kişinin cezası. Kökte istisna hâli (kesim, md 13) anılmaz; "12 nci madde kapsamındaki kesimler dışında" kaydı gerekirse kısaltılmış biçimde yazılır. | orta | 28/A/1, 28/A/3–4, 28/A/5, Ek 1/3 aralıkları (§5). Hepsi aynı kanunda, aynı birimle. | Şıklar aralık olduğu için artan sıra iki uçlu yazılır (alt sınıra göre, eşitse üst sınıra göre). Aynı alt sınırla iki şık (altı ay–X) zorunlu: ızgara saymaz ama "orta değer" kestirmesini sayın. Adli para cezası eklenmiş şık yazılmaz (28/A/3'ün türü; #2 ve yedekle temas). | yok (TCK 151 soruları hayvanı ölçmüyor) |
| 2 | ◆ 28/A/7 (↔ 28/2, 28/A/6, md 30) | A [K→K]. Koşul kökte: 28/A'daki suçlardan biri, hayvanlara bakmakla görevlendirilmiş kişi (ya da veteriner hekim) tarafından işlenmiştir. Sorulan: cezanın nasıl uygulanacağı. | zor | 28/2 (kabahatte iki kat); md 30 (bir kat / üç kat); TCK genel artırım ölçüsü ("üçte bir" ⚑: yalnız tek uydurma şık); "artırım yapılmaz" | Doğru ölçü 28/A/6'da da geçer (birden fazla hayvan). Kökte tek hayvan ve tek fiil yazılır; yoksa iki artırım üst üste biner. Kökte kasten öldürme (28/A/2) kullanılmaz (#1 ile temas); dövüştürme ya da işkence seçilir. Kabahat–suç ayrımı kökte açık olmalı ("suç" sözcüğü). | yok |
| 3 | ◆ 28/A/8 birinci ve ikinci cümle | Ş, M [K→K]. Koşul kökte: suç sahipsiz bir hayvana karşı işlenmiştir; suçüstü hâli yoktur; kolluğa ihbar gelmiştir. Sorulan: soruşturma yapılmasının bağlı olduğu işlem (ya da işlemin niteliği). | zor | "Cumhuriyet savcısı re'sen başlar" (genel hüküm; en güçlü sezgi); bir hayvan koruma derneğinin şikâyeti; mülki amirin izni (memur yargılaması alışkanlığı); belediyenin bakımevine teslimi; il hayvanları koruma kurulunun kararı | Sahipsiz hayvan seçilmeli: sahipli hayvanda son cümle (sahibin şikâyeti) ikinci doğru doğurur. Suçüstü kökte açıkça dışlanmalı. Doğru şık başvuruyu yapan birimi ve muhatabını birlikte taşırsa en uzun şık olabilir; kısaltılır. AYM 2022 ret kararı açıklamaya girmez. | yok |
| 4 | ◆ 28/A/9 (= 28/3; ↔ Ek 1/2, md 24) | M. Doğrudan ya da kısa vaka: bu maddedeki bir suça konu olup md 24'e göre el konulan kedi ya da köpek koruma altına alınır; sorulan: bakımevine kim götürür. | orta | el koyan kolluk birimi (CMK alışkanlığı; en güçlü); Tarım ve Orman il müdürlüğü (28/A/8'in aktörü); il özel idaresi (Ek 1/2'nin gerçek aktörü, başka bağlamda); hayvan sahibi, masrafı kendisine ait olmak üzere | #3 ile aynı partide: #3'ün doğru şıkkı burada çeldirici olursa iki yönlü sızıntı doğar. İl müdürlüğü yalnız birinde çeldirici olsun ya da #4'te hiç yer almasın. "Belediye" sözcüğü iki şıkta geçmez (encümen, zabıta yazılmaz). | yok |
| 5 | ◆ 11/2 ikinci cümle (↔ 28/A/5) | M, İ [K→K]. Koşul kökte: folklorik amaçlı, şiddet içermeyen geleneksel bir gösteri düzenlenmek isteniyor. Sorulan: izni veren merci. | orta | Tarım ve Orman Bakanlığı (uygun görüş veren; en güçlü, gerçek rolü var); mahallin en büyük mülki amiri (2911 alışkanlığı); belediye encümeni; Gençlik ve Spor il müdürlüğü (tek uydurma) | **"Vali" ya da "valilik" yazılmaz** (kurul valinin başkanlığında toplanır: iç içe). Kökte "uygun görüşü alınarak" yazılırsa Bakanlık çeldiricisi ölür: yazılmaz. 28/A/5'in cezası anılmaz. | yok |

**Yedek (sırayla):**
- 28/A/8 üçüncü cümle: suçüstü hâlinde soruşturma (Sn). #3 ile aynı fıkradır; birlikte yazılmaz. #3 boş kalırsa onun yerine geçer.
- 28/A/8 son cümle: sahipli hayvana başka biri tarafından 2–5. fıkra suçu işlendiğinde soruşturmanın başka hangi yolla başlayabileceği. "de" iki okumalıdır (§6); yalnız şikâyetin mümkün olduğu ölçülür.
- 28/A/3 ↔ 28/A/5 (F): ceza türü; "hapis ve adli para birlikte" ile "hapis veya adli para seçimlik". #1 ile aynı partide yazılmaz (aralık değerleri sızar).

**Dışarıda:** 28/A/1 (doğru şık olarak), 28/A/4, 28/A/6 (doğru şık olarak), md 13, Ek 1/3.

### `5199-p2` idari yaptırım ve yasaklar (tavan 3; önerilen 2)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ md 17/1 (↔ md 25) | M. Doğrudan: Kanuna uyulup uyulmadığını denetleme yetkisi Bakanlıkça kime devredilebilir. İkinci adım (devralanın md 25'e göre İPC de verebileceği) kökte değil, açıklamada. | orta | il hayvanları koruma kurulu; belediye başkanı; kolluk amirleri; Cumhuriyet başsavcılığı | **Vali ve kaymakam yazılmaz** (iç içe). **Tarım ve orman il müdürlüğü yazılmaz** (Bakanlığın taşra birimi; "devir" sayılıp sayılmayacağı iki okumalı; ayrıca p1 #3 ile sızıntı). "Kolluk" şıkkı 5326 alışkanlığı nedeniyle güçlü: lehte. | yok |
| 2 | ◆ 14/d | S. Doğrudan: ev hayvanının satılamayacağı kişilerin yaş sınırı. Kök yasağı kısaltılmış hâliyle verir; TL yok. | kolay/orta | on beş (5326 11/1); on sekiz (reşit olma sezgisi; en güçlü); on üç (2918'de hayvan sürücüsü yaşı); on iki | "Kaç yaş" sorusu bankada çok; ama bu değer hiçbir komşu kanunda geçmiyor; ayırt edici. Şık sırası artan; doğru değer uca düşmeyebilir. 14/c (eğitimsiz satıcı) ile birlikte sorulmaz. | yok |
| 3 | ◆ md 24 (isteğe bağlı) | Sn [K→K]. Koşul kökte: sahiplendiği hayvanın bakımını ciddi şekilde ihmal eden kişi. Sorulan: yetkili merciin bu kişi hakkında alacağı tedbir. | orta | yalnız İPC (28/1-b); hayvanın mülkiyetinin kamuya geçirilmesi (5326 alışkanlığı); kişinin hapsi; hayvanın sahiplendirilmesine kadar sahibinde bırakılması | Doğru sonuç iki unsurlu (bulundurma yasağı + el koyma); "en kapsamlı şık" kestirmesini sayın. Çeldiricilerden biri tek unsuru taşırsa kesişim doğar. #1 ile aynı merci; kök merciin adını yazmaz ("yetkili merci"). Kestirmesiz kurulamazsa yazılmaz. | yok |

**Dışarıda:** md 21, 14 listesi, 14/ı, md 15–16, 5/5, Ek 1, bütün TL hükümleri.

**Parti arası temas (5199).**
- p1 #3 (il müdürlüğü ve başsavcılık) ↔ p2 #1: il müdürlüğü p2 #1'de şık olmaz.
- p1 #4 (belediye) ↔ p2 #1: "belediye başkanı" p2 #1'de çeldiricidir. p1 #4'ün doğru şıkkıyla aynı öbeği ("bakımevi bulunan en yakın belediye") taşımaz.
- p1 #5 (il kurulu) ↔ p2 #1: "il hayvanları koruma kurulu" p2 #1'de çeldiricidir, p1 #5'te ise doğru şık adayıdır. Orkestratör iki soruyu birlikte okur. Kurul p2 #1'de çeldirici kalırsa p1 #5'in cevabını bilen aday p2 #1'de onu eler; zarar yok. Ters yönde p2 #1 kurulu yanlış diye basarsa p1 #5'i etkilemez. Yine de iki soru aynı partide değil; parti kontrol betiği öbeği sayar.

### `2920-p1` kolluk kümesi (tavan 5; önerilen 5; boş kalabilir)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 102/1 | S, K [K→K]. Kısa vaka: uçuş sırasında bir yolcu suç işler; sorumlu kaptan pilot onu gözaltında tutar. Sorulan: bu tutmanın ne zamana kadar süreceği (ya da süresinin sınırı). | orta/zor | "en çok yirmi dört saat" (CMK md 91; en güçlü); "Cumhuriyet savcısının talimatına kadar"; "hava aracı Türk hava sahasından çıkıncaya kadar"; "kaptan pilotun takdir ettiği süre" | **"İnilen ilk havaalanına kadar" ve "uçuş sona erinceye kadar" yazılmaz** (ikinci doğru adayı). Doğru şık kanun ibaresinin kısaltılmış hâli; "kolluk" sözcüğü kökte geçmez (yankı). Kök "2920 sayılı Kanun'a göre" der; Tokyo Sözleşmesi anılmaz. | yok (CMK md 91 değerleri sınır) |
| 2 | ◆ md 40 ek fıkra 3 (↔ ek fıkra 2, 4; 2559 md 9) | Ş, M [K→K]. Koşul kökte: özel güvenlik görevlisi havacılık tesisine girişte kişinin üstünü ve eşyasını teknik cihazla ve gerektiğinde elle arayacaktır. Sorulan: bu aramanın dayanağı ve hangi gözetimde yapılacağı. İki unsurlu doğru şık "X'in yazılı emrine istinaden, Y gözetiminde" kalıbında. | zor | sulh ceza hâkiminin kararı (2559 alışkanlığı); Cumhuriyet savcısının yazılı emri, adli kolluk gözetiminde (CMK alışkanlığı); havaalanı işletmecisinin talimatı, SHGM gözetiminde; havaalanı mülki idare amirinin sözlü emri, özel kolluk gözetiminde (ek fıkra 4'teki "genel ve özel kolluk" ile karışan değer) | Bileşik şıkta ızgara kuralı: her değer en az iki şıkta geçmeli, 2×2 + 1 ızgara kurulmaz (21 Kas kuralı). "Mülki idare amiri" iki şıkta geçmeli ("sözlü" ve "yazılı"); yoksa tek mülki amir şıkkı 2559 sezgisiyle bulunur. Sahipsiz bagaj fıkrası (ek fıkra 4) köke girmez. CMK adli arama saklılığı açıklamada yalnız varlığıyla anılır. | 2559 md 9 (8 soru); 5188 md 7 |
| 3 | ◆ 9/3 | M, Ş [K→K]. Koşul kökte: yurt dışından gelen bir sivil hava aracı zorunluluk nedeniyle gümrüklü olmayan ve **havaalanı yöneticisi bulunmayan** bir yere iniş yapmıştır. Sorulan: sorumlu pilotun durumu derhal kime duyuracağı. | orta | en yakın gümrük idaresi (en güçlü; "gümrüklü havaalanı" bağlamı); hava trafik kontrol ünitesi (md 92); Ulaştırma ve Altyapı Bakanlığı; Cumhuriyet başsavcılığı | Doğru şık metindeki iki seçenekli ifadeyi ("mülki amire veya zabıta yetkilisine") taşır. **Şıklarda "jandarma" ya da "polis" ayrı yazılmaz** (iç içe). "Ulaştırma Bakanlığı" eski adı yazılmaz. Pilotun ikinci yükümlülüğü (güvence altına alma) köke ve doğru şıkka girmez. | yok |
| 4 | ◆ 93 bir bent ↔ 141 | F. Fiil → beş ceza: kök, uçuş sırasında 93'ün **bir** bendindeki fiili (izinsiz) verir. Önerilen bentler: (g) silah, cephane ya da patlayıcı taşıma; ya da (d) fotoğraf çekme yasağı olan yerin fotoğrafını çekme. Sorulan: yaptırım. | orta | 141'in öbür kademesi (gerçek); Sivil Havacılık Genel Müdürünce İPC (143; gerçek); bir yıldan beş yıla kadar hapis; altı aydan iki yıla kadar hapis (5199 Ek 1/3 değeri; 2920'de yok) | Kademe sezgiyle bulunmamalı: (g) "silah → ağır" sezgisi doğruya yakın gider; (d) sezgisi belirsiz. Kör çözümde sezgi doğruya ≥ %40 giderse RED beklenir; üretici (d)'yi deneyebilir. İzin istisnasını veren bakanlık köke girmez (eski ad). md 94 hiçbir şıkta yok. 6136 ve TCK içtimaı açıklamaya girmez. | yok |
| 5 | ◆ 144 ikinci fıkra üçüncü cümle | S. Doğrudan: yurt dışından bireysel olarak getirilen ya da yurt içinde devralınan insansız hava aracının SHGM kayıt sistemine kaydettirilmesi için süre. | orta | aynı gün (satıcı yükümlülüğü; en güçlü, aynı fıkra); yedi gün; on beş gün; otuz gün (Ek 1/1'de geçer, başka bağlamda) | Kökte gram eşiği yazılmaz (§6). Kökte İPC tutarı ve İPC mercii yazılmaz (bankadaki İHA sorusu). Kayıtların kollukla paylaşıldığı bilgisi kökte bağlam olarak geçebilir ("suç soruşturmalarında kullanılan kayıt"); cevabı vermez. | 5326 konusundaki İHA sorusu (merci) |

**Yedek (sırayla):**
- 143 son fıkra ↔ 144 (A, M): 143'teki kabahatlerde İPC'ye karar veren merci. Bankadaki İHA sorusunun D şıkkı bu değeri yanlış diye basıyor: o soruyu çalışan aday "SHGM Genel Müdürü"nü eler. Bu, ters ayırt etme mi yoksa lehte kanıt mı? Gözcü tartar. Kolluk değeri düşük.
- 40 ek fıkra 4 (sahipsiz bagaj): aramanın şartı (şüphe + yazılı emir) ve gözetim (genel ve özel kolluk). #2 ile birlikte yazılmaz.
- 102/1 ikinci açı: alıkonabilecek eşyanın nitelikleri (suçta kullanılan, kullanılmasına teşebbüs edilen, bulundurulması suç ya da kabahat oluşturan). #1 ile birlikte yazılmaz.
- 3/c + 2/2 (K): "güvenlik" hizmetinde kullanılan hava aracının niteliği ve Kanunun uygulanması. Olumsuz kök ("devlet hava aracı tanımında sayılmamıştır") liste ezberidir; yanlış öğe metinden gelmez ("sağlık", "arama kurtarma" ⚑ gerçek dünyada tartışmalı). Zayıf.
- 98/3 (İ, [K→K]): İçişleri uçucusunun mecburi hizmeti bitmeden sağlık nedeniyle ilişiği kesilirse yeterlik belgesinin yetkileri. Kurum içi; "sağlık hariç" sağduyu.
- md 11: kaza yerinde delil muhafazası için tedbir alan merci. CMK ile ikinci doğru riski; en zayıf yedek.

**Dışarıda:** md 1–8, 10, 12–39, 41–92, 94–99, 100, 101/3, 103–140, 142–150, Ek 1–3; 40/1–3, 40/5–7, 40 ek fıkra 1, 2 ve 6 (doğru şık olarak); 42/2; 144'ün merci ve TL fıkraları.

**Parti arası temas (2920).** #2 ve #3 birer mülki amir değeri taşır ("havaalanı mülki idare amiri" ↔ "en yakın mülki amir"). Kör çözücü "mülki amir bu kanunun varsayılanı" kestirmesini bulabilir. Partide mülki amir doğru şıkta en çok iki kez geçer; #3'te doğru şık mülki amirle zabıtayı birlikte taşıdığı için kestirme tek başına yetmez. #1 ve #2'nin çeldiricileri (CMK, 2559) farklı kanunlardan gelir.

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** Konu dosyaları boştur, ama komşu bankada şunları anahtar sözcükle ara: "yirmi dört saat", "önleme araması", "insansız hava aracı", "sahipsiz hayvan", "mala zarar verme". Bir sorunun kökü ya da şıkkı yuvanın cevabını yazıyorsa yuva boş kalır (24 Kas kural 1).
2. **TL yok.** Tutar, eşik, oran, "daha yüksek ceza". Açıklamada da yok. Nitel ölçüler (yarı oranında, iki kat, aynı gün) serbest.
3. **Kök.** "5199 sayılı Kanun'a göre," / "2920 sayılı Kanun'a göre," ile açılır; madde numarası yazılmaz. Vaka en çok bir tane her partide, 1–2 cümle, unvanlı.
4. **İç içe merci yazma.** 5199'da vali, kaymakam ve "mahallin en büyük mülki amiri"; il kurulu ile vali; Bakanlık ile il müdürlüğü. 2920'de zabıta ile polis ya da jandarma; genel kolluk ile "genel ve özel kolluk" (yalnız #2'de bilinçli eksen olarak, ızgara kuralıyla).
5. **Eski metin ve eski ad yok.** "Hayvan koruma gönüllüsü", "Ulaştırma Bakanlığı", "Ulaştırma, Denizcilik ve Haberleşme Bakanlığı", "Gümrük ve Tekel / Gümrük ve Ticaret Bakanlığı", "Bakanlar Kurulu". Güncel ad gerekiyorsa "Ulaştırma ve Altyapı Bakanlığı" (metinde md 47 ve 94'te geçer), "Tarım ve Orman Bakanlığı" (5199 3/o).
6. **Tartışmalı 5199 hükümleri yok** (§6): ötanazi, 6/1 istisnası, sokak köpeği toplama kurgusu. Kurgu nötr kalır: bir ev hayvanı, bir kedi, bir gösteri.
7. **Açıklama** komşu kanun değerini (CMK 24 saat, 2559 hâkim kararı, 5326 merciler) yalnız varlığıyla anar. Bankadaki İHA sorusunun cevabını (mülki amir) yazmaz.
8. **Dağılım** (iki kanun, 13 yuvanın en çok 10'u yazılırsa): olumsuz kök en çok 1 (şu an 0 öneriliyor; bilinçli: listeler zayıf); "hangisi doğrudur" 0; vaka en çok 3 (5199-p1 #4, 2920-p1 #1, #3). Doğru şık harfi her partide dağıtılır; B'ye yığılma yok.
9. **Kestirmesiz kuramadım** kararı geçerlidir (24 Kas kural 9). Özellikle 5199-p2 #3 ve 2920-p1 #4, #5.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (TL, ötanazi, 6/1, Geçici 3, md 94, eski ad, bankadaki İHA mercii)?
2. Kör çözüm: "CMK yirmi dört saat", "kolluk İPC verir", "mülki amir varsayılanı", "İçişleri varsayılanı", "silah → ağır ceza", "on sekiz yaş" sezgileri hangi şıkka gidiyor? Doğruya ≥ %40 ise RED.
3. Şık takımında iç içe merci (vali ⊂ mülki amir; jandarma ⊂ zabıta; il müdürlüğü ⊂ Bakanlık) ya da ikinci doğru ("inilen ilk havaalanı"; sahipli hayvanda şikâyet; md 11'de savcı) var mı?
4. 5199-p1 #2'de kökte birden fazla hayvan ya da birden fazla artırım sebebi kalmış mı?
5. 2920-p1 #2'de bileşik şık ızgara kuralına uyuyor mu; "mülki idare amiri" tek şıkta mı kalmış?
6. Mevzuat gözcüsü: 5199-p1 #3'te suçüstü dışlanmış ve hayvan sahipsiz mi? 2920-p1 #4'te bent–kademe eşleşmesi 141 ile tutarlı mı? 2920-p1 #5'te süre bireysel kayıt cümlesinden mi alınmış (satıcı cümlesinden değil)?
7. Kalite gözcüsü `-benzer.txt`'te CMK md 91, 2559 md 9, 5326 İHA sorusu ve 5326 md 11, 43/C (yaş) sorularına ayrıca bakar.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**5199 banka metni**
1. Gövde resmî metinle aynı; düzeltme gerekmiyor. Biçimsel eksikler: kısım ve bölüm adları; md 28/A bankada md 28'den önce (resmî sıra tersi); Ek ve Geçici maddelerin yeri.
2. **"(1)" bent harfi:** md 15/1'deki baro temsilcisi bendi "1)", 28/1-j "(f) ve (1) bentlerine", 28/1'in son bendi "1) 21 inci maddeye", Geçici 3/1 "(1) bendi". Bunlar "(l)" bendidir. Resmî mevzuat.gov.tr metninde de aynı dizgi var (kaynak kaynaklı; OCR değil). Madde özeti, bilgi kartı ya da konu özeti bu bentleri "(1)" diye anıyorsa düzeltilmeli.
3. **Geçici 3:** tehlike arz eden hayvanlar için Bakanlık düzenlemesinin yürürlüğe girip girmediği doğrulanamadı. Konu özetinde ya da kartta ırk listesi bugün geçerliymiş gibi yazıyorsa kontrol edilmeli.
4. **Geçici 4/4:** dijital kimliklendirme için 31/12/2025 son tarihi geçti. Kartta "son tarih" gelecekteymiş gibi yazıyorsa eskimiştir.
5. md 12/2 ("Diyanet İşleri Başkanlığının bağlı olduğu Bakanlık"), 6/6 ("Maliye Bakanlığı"), md 33 ("Bakanlar Kurulu"), 15/1-d ("çevre ve şehircilik il müdürü") eski yapı ya da adlar taşır; resmî metin de öyle.
6. AYM kararları (2022 ve 2025) banka metninde ve `5199-notlar.txt`'te yok; iptal olmadığı için metin etkilenmiyor. Notlar dosyasına bilgi olarak işlenebilir (E.2021/97 K.2022/36; E.2024/151 K.2025/107, RG 1/12/2025).

**2920 banka metni**
1. Gövde resmî metinle aynı; 7590 (2026) değişiklikleri işlenmiş. Biçimsel eksikler: kısım ve bölüm adları; md 27 başlığına değişiklik notu karışmış ("Başlığı ile Birlikte Değişik: ..."). Başlık bilgisi değil, şerhtir.
2. **TL:** 143 ve 144'teki tutarlar resmî sayfanın sonundaki 2026 tablosundan (2026/1 Tebliğ) farklı; bankada tablo yok. Kart ya da özette tutar varsa eskidir.
3. **md 144 AYM iptali (30/11/2023):** resmî cetvelde görünmüyor; bankada da iz yok (yalnız 7519'un "Mülga fıkra" satırları). Hangi fıkranın iptal edildiği ve 7519 ile ilişkisi **doğrulanamadı**. `2920-notlar.txt`'e kayıt önerilir.
4. Eski kurum adları çok sayıda (yukarıdaki liste); resmî metin de öyle. Kaza inceleme kurulunun (md 12–14, Ek 1/3) bugünkü yapısı **doğrulanamadı**.
5. md 102 "gözaltında tutmaya" der; CMK'daki gözaltı kavramıyla aynı değildir (⚑). Soru ve kart "gözaltı süresi" kavramını 102'ye taşımamalı.

**Bankadaki sorular**

| Soru (ilk 60 karakter) | Bulgu | Öneri |
|---|---|---|
| "Uçuş izni almadan ve belirlenen alanlar dışında insansız hava…" (5326 konusunda) | 2920 sorusu 5326 konusunda duruyor. Kökü "2026 idarî para cezası uygulamasına göre": 2027'de eskir. İçerik bugünkü 144 ile tutarlı (genel kolluk tespit eder, mahallin en büyük mülki idare amiri İPC verir). A şıkkı "mülkî amir" der; metin "mahallin en büyük mülki idare amiri". | Konu etiketi 2920'ye taşınabilir; kök kullanıcı kararı (`rapor-5326` şüpheli noktalarında da bildirildi). |
