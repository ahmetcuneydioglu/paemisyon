# Tütün, ispirto ve bahis: sınav ve kaynak analizi (4207 · 4250 · 7258)

Doc 39, tur 20, grup A, 3 Ara 2026. Analist raporu: soru yazılmaz, yuva önerilir. Kaynaklar:
- `mevzuat/4207.txt` (15 başlık: md 1–10, Geçici 1–5), `mevzuat/4250.txt` (50 başlık; yürürlükte gövdesi olan 20 kadar), `mevzuat/7258.txt` (13 başlık; gövdesi olan yalnız md 2, 5, 7, 8, Ek 1);
- üçünün `-mevcut-sorular.txt` (0), `-diger-konu-sorulari.txt` (4207: 1, 4250: 1, 7258: 0), `-cakisma-sorulari.txt` (4207: 3, 4250: 23, 7258: 2), `-notlar.txt` (hepsi "konsolide metin"; bilgi yok);
- komşu taban: `5326.txt` + `5326-mevcut-sorular.txt` (md 34, 35, 39), `2559.txt` + mevcut (md 8, 12), `5237.txt` (md 194, 228) + mevcut, `5271.txt` (md 139, 140) + mevcut, `6222.txt` (md 12), `2918.txt` (Ek 12), `7068-mevcut-sorular.txt` (md 8);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt` (grep).

Resmî metinler mevzuat.gov.tr tam metin ucundan 3 Ara 2026'da indirildi (scratchpad `analist-a/indirilen/`: 4207 `MevzuatTertip=5`; 4250 ve 7258 `MevzuatTertip=3`, tertip 5 bu ikisinde boş sayfa döndürüyor). HTML düz metne çevrildi (`betik/duz.py`) ve banka metniyle sözcük dizisi düzeyinde betikle karşılaştırıldı (`betik/karsilastir.py`). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada yinelenmez.

**İşaretler** (`rapor-5326-kabahatler.md` ile aynı): Açı **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **F** fiil→yaptırım · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **◆** kolluğun sahada uyguladığı hüküm. **[K→K]** koşul → kural sorusu. **⚑ metinde yok**. **TL** tutara dayanan hüküm (yuva açılmaz). **ESKİ AD** metinde kalan kapatılmış kurum adı.

## §0 Özet

| Metin | Resmî doğrudan soru | Bankada (konu) | Diğer konu (adıyla anan) | Çakışma: ilgili / sınır / ilgisiz | Asıl komşu taban |
|---|---|---|---|---|---|
| 4207 | 0 | 0 | 1 (5326'da tekerrür eşleştirmesi; 4207 md 5/16 doğru önerme olarak) | 1 / 0 / 2 | 5326 md 39 (iki soru + bir eşleştirme: tüketen kişiye İPC mercileri) |
| 4250 | 0 | 0 | 1 (5326'da "market, 18 yaş, 2026 uygulaması": merci + beş yılda üçüncü fiilde belge iptali) | 3 / 4 / 16 | 2918 Ek 12 (otoyol satış yasağı), PVSK md 12 (iki soru: küçük çalıştırma ve içkili yere giriş), 298 seçim günü yasağı |
| 7258 | 0 (yalnız 7068 resmî sorusu [302] fiili disiplin cezasıyla anar) | 0 | 0 | 1 / 1 / 0 | PVSK md 8 (iki soru: kumar yerini men, otuz gün; ruhsat iptali beş iş günü), 5326 md 34 (kumar: üç soru), 7068 md 8 (iki soru) |

- **PAEM bağı zayıf, ama üç metin eşit zayıf değil.** Üç kanunu da hiçbir resmî PAEM, Misyon ya da GYS sorusu doğrudan sormadı. Bağ yalnız kolluğun sahada uyguladığı hükümlerde kurulabilir: satış ve tüketim yasakları, küçüklerle ilgili yasaklar, yaptırımın türü ve mercii, işyeri kapatma, kolluğun ruhsat görüşü, soruşturma tedbirleri.
  - **7258 en güçlü bağdır.** md 5 tümüyle ceza ve kolluk hukukudur: dört suç tipi, oynayana idari yaptırım, müsadere, erişim engeli, işyeri kapatma, CMK tedbirleri. İçişleri'nin 2026 gündeminde yasa dışı bahis öne çıkıyor (Genel Kültür bankasında bu konuda bir çeldirici var).
  - **4250'de bağ md 6, 7 ve 9'dadır.** md 6'nın satış yasakları, md 7'nin merci düzeni (7584 ile **20/6/2026'da değişti**) ve md 9'daki kolluk görüşü. Kalan 40 kadar madde tekel, vergi ve 1942 tarihli kaçakçılık cezasıdır. Bunların bir kısmı fiilen ölmüştür (§Şüpheli). Yuva açılmaz.
  - **4207'de bağ md 2, 3/8 ve 5'tedir:** yasak alanlar, nargile tanımı, küçüklere satış ve işletme sorumlusunun yaptırımı. Tüketen kişinin İPC mercii 5326 md 39 üzerinden bankada üç kez ölçülmüş, o yüzden tükenmiştir.
- **PAEM'in olası bakışı** (5326 raporundaki [141]/[142] davranışına göre): (a) kolluğun yanındaki ikinci merci, (b) yeni değişen hüküm. Bu grupta bu iki ölçüte birlikte uyan tek hüküm 4250 md 7/4'tür (7584).
- **Dürüst sayım.** Kestirmesiz, bankada ölçülmemiş ve PAEM değeri taşıyan yuva sayısı **14**: 4207'de 5, 4250'de 5, 7258'de 4. **Beklenen KABUL 7 (6–9).** Bundan fazlası TL'ye, eski kurum adına, tekel ve ambalaj ayrıntısına ya da sağduyuya dayanır.
- **Metin.** Üç banka metni de resmî gövdeyle sözcük sözcük aynıdır. 4250'deki 7584 değişiklikleri (11/6/2026; yürürlük 20/6/2026) bankaya işlenmiştir. Eksik olan yalnız dipnot bilgisidir: 7258'de AYM iptali (E. 2021/125, K. 2023/213), 4250'de 7584 uyum süreleri (Geçici 2). Asıl tuzak, metinde kalan **ESKİ AD**lardır: Tütün ve Alkol Piyasası Düzenleme Kurumu ve Kurulu (KHK 703 ile 2018'de kapatıldı), Bakanlar Kurulu, İnhisarlar İdaresi, Tekel Genel Müdürlüğü.
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur. Soru bu sezgiyi kıran olguyla kurulur, kıramıyorsa yazılmaz.
  - "Yasağı ihlale mülkî amir ceza yazar." 4250 md 7 ve 4207 md 5'te bu sezgi çoğu bentte doğrudur. Bu yüzden mülkî amir doğru şık olacaksa kök başka bir unsuru ölçmelidir.
  - "Kumara da bahse de kolluk ceza yazar." 5326 md 34 ile karışır; 7258'de lehe çalışan sezgidir.
  - "Çocuğa zararlı madde satmak suçtur."
  - "Kapatma otuz gün sürer." PVSK md 8 ile karışır; lehe çalışır.
  - "Okulun yanına içki satılmaz, 100 metre." Kamuoyunda bilinir: sayının kendisi sorulmaz.
  - "Gece 22'den sonra içki satılmaz." Kamuoyunda bilinir: saat aralığı sorulmaz.

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| 4207 md 2/1, 2/4 + 5/1 ilk cümle | tüketme yasağı; yaptırım 5326 md 39'a göre | 5326 md 39: 3 soru (merci) | merci tükendi; yer kapsamı açık (p1 #4) |
| 4207 2/6 | tütünsüz nargilenin hukuki niteliği (kafe denetimi) | yok | 4207-p1 #3 |
| 4207 3/8 + 5/6 | küçüğe tütün ürünü satma ve sunma | yok | 4207-p1 #1 |
| 4207 5/2 | yasağa uyulmasını sağlamayan işletme sorumlusu | yok | 4207-p1 #2 |
| 4207 5/1 ikinci cümle | izmarit ve atık: yere göre iki ayrı merci | yok | 4207-p1 #5 |
| 4250 6/3 + 7/1-b + 7/4 | küçüğe alkollü içki satma: İPC mercii | 5326 bankasında 1 soru (merci + beş yılda üçüncü fiil) | tükendi |
| 4250 7/2 | küçüğe satışta ceza kanunu ek yaptırımının şartı | yok | 4250-p1 #2 |
| **4250 6/5 üçüncü cümle + 7/1-f + 7/4** | 22:00–06:00 perakende satış yasağının İPC mercii; **7584 ile değişti (20/6/2026)** | yok | 4250-p1 #1 |
| 4250 7/3 | beş yılda üçüncü fiil: belge iptali ve yeni belge yasağı | iptalin varlığı ölçülmüş; süre ve merci açık | 4250-p1 #3 (yalnız süre) |
| 4250 9/1 son iki cümle | ruhsattan önce kolluk görüşü ve süresi | yok | 4250-p1 #4 |
| 4250 9/2–3 | mesafe şartı ve aranacağı an | yok | 4250-p1 #5 |
| 4250 6/11 | satış yasak yerler | ilk cümle 2918 Ek 12 adıyla ölçülmüş | ikinci cümle yedek (stadyum hariç, §6) |
| 7258 5/1 (a)–(ç) | dört suç tipi | 7068 adıyla "oynamak" fiili (disiplin) | yedek (F) |
| **7258 5/1-d** | oynayana İPC ve mercii | yok | 7258-p1 #1 |
| **7258 5/5** | işyerini mühürleme: ihtar, süre, merci; ruhsat iptali | PVSK md 8'in ruhsat iptali (beş iş günü) ölçülmüş | 7258-p1 #2 (yalnız kapatma) |
| **7258 5/6** | CMK 128, 135, 139, 140 tedbirlerinin bu suçlara açılması | CMK 139 ve 140 genel olarak 13 soru; 7258 bağı yok | 7258-p1 #3 |
| 7258 5/7–8 | Spor Toto'nun başsavcılığa başvurusu, itiraz, katılma | yok | 7258-p1 #4 |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Üç resmî konsolide metne de erişildi. Betik farkı yalnız şunları gösterdi: madde başlıkları, kısım adları, dipnot işaretleri, kanun künyesi; 7258'de md 7–8'in yeri (resmîde Geçici maddelerden sonra, bankada md 6'dan sonra); 4250'de "Ana Kanuna İşlenemeyen Hükümler" (4619 Geçici 1, tekel litre ölçüsü; konu dışı). Kesik, kaymış ya da eksik fıkra yok. Gövdeye karışmış dipnot artığı yok.

### 4207: resmî değişiklik cetveli (aynen)

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 5727 | ad, 1, 2, 3, 4, 5, 7, 8, Geçici 1 | 19/5/2008 (2/1-d: 19/7/2009) |
| 5739 | 6 | 19/5/2008 |
| 5752 | 4, 5 | 19/5/2008 |
| 5917 | 3 | 10/7/2009 |
| 6111 | 5 | 25/2/2011 |
| 6354 | 3, 4, 5, Geçici 4 | 12/7/2012 |
| 6487 | 2, 5 | 11/6/2013 |
| 6552 | 5 | 11/9/2014 |
| **7151** | 3, 4, Geçici 5 | 5/12/2018 |

- **Son değişiklik 2018'dir.** Ekte beklenen "2024–2025 değişiklikleri" resmî cetvelde yok. 2026'da yayımlanan 7590'ın da 4207'ye dokunmadığı görüldü. Cetvel dışı bir değişiklik **doğrulanamadı**. AYM ya da Danıştay kaydı yok.
- Dipnot [9]: 6354, 5/2'deki "önce yazılı uyarı" şartını kaldırdı; banka metni güncel hâli taşır. Eski "uyarıdan sonra ceza" kuralı yalnız çeldirici olabilir, açıklamada geçmez.
- **ESKİ AD:** 4/2, 4/6, 4/7 ve 5/3, 5/12'deki "Tütün, Tütün Mamulleri ve Alkollü İçkiler Piyasası Düzenleme Kurumu/Kurulu" ve 3/15'teki "Tütün ve Alkol Piyasası Düzenleme Kurumu" KHK 703 (2018) ile kapatıldı; görevleri Tarım ve Orman Bakanlığına geçti (metindeki 4/5 ve Geçici 5 de bu bakanlığı anar). md 10'daki "Bakanlar Kurulu" da eski addır. Bu mercilerde yuva açılmaz; Kurum ya da Kurul doğru şık olmaz.
- **TL:** 5/1 (elli), 5/2, 5/3, 5/4, 5/5, 5/7, 5/10, 5/12, 5/14. Yuva açılmaz, tutar hiçbir şıkta geçmez.

### 4250: resmî değişiklik cetveli (son 15 yıl, aynen)

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 6487 | 6/5 ve 6/7 | 11/9/2013 |
| 6487 | 6'nın öbür fıkraları, 7, 9, 19, 28, Geçici 1 | 11/6/2013 |
| KHK 698 | Ek 1, Ek 2 ("Cumhurbaşkanı") | 9/7/2018 |
| 7255 | 7 (7/1-f eklendi, 7/1-e daraltıldı, 7/3 eklendi, 7/4 listesine (f) eklendi) | 28/10/2020 |
| **7584** | **6, 7, Geçici 2** | **20/6/2026** |

**7584'ün etkisi (son üç yıldaki tek değişiklik):**

| Hüküm | 7584 öncesi | Bugün (banka = resmî) | Kullanım |
|---|---|---|---|
| 6/1 dördüncü cümle | destek yasağı (etkinlik) | "her tür mecrada yayın ve paylaşım" ve arz ambalajı unsurları eklendi | yuva yok (yaptırım 7/1-a, merci ESKİ AD) |
| 6/1 beşinci cümle (yeni) | yok | marka, logo vb. işyerinin içinde, dışında ve vitrinde bulundurulamaz | yuva yok. **Geçici 2/1: mevcut işyerlerine 20/6/2027'ye kadar uyum süresi**; hüküm bugün tam uygulanabilir değil |
| 6/9 ikinci cümle (yeni) | yok | fermente ve distile marka ayrımı | yuva yok (üretici ayrıntısı; Geçici 2/2'deki üç aylık süre 20/9/2026'da doldu) |
| **7/4** | TAPDK'nın merci olduğu bentler: (a), (ç), (e) **ve (f)** | (a), (ç) ve (e); (f) artık "birinci fıkranın diğer bentleri" içinde | 4250-p1 #1. Eski merci yalnız çeldirici olur. |

- 7255 (2020) hükümleri yürürlükte, AYM kaydı yok: 7/1-f, 7/3 (beş yıl içinde üçüncü fiil, Tarım ve Orman Bakanlığı, iki yıl yasak).
- **ESKİ AD:** 7/4'teki "Tütün ve Alkol Piyasası Düzenleme Kurumu" (a, ç, e bentleri ve 7/5 mülkiyet), md 9'daki satış belgesi makamı, 6/8, Geçici 1 aynı kurumdur; md 1'deki Tekel Genel Müdürlüğü, md 2–5, 8, 24–40'taki "İnhisarlar İdaresi", md 2'deki "Maliye ve Gümrük Bakanlığı", md 39'daki "Gümrük ve İnhisarlar Vekili" tarihîdir. Bu mercilerde yuva yok.
- **md 24–40 (1942 ceza düzeni):** lira cinsinden "ağır para cezası", 1918 sayılı Kanuna atıf (1918 yürürlükte değil; kaçakçılık bugün 5607'de), 3437 sayılı Kanuna atıf. Bugünkü uygulanabilirlikleri **doğrulanamadı**. Hiçbirinde yuva açılmaz.
- **İki kanun aynı yasağı farklı sözle kuruyor:** 6/11 ilk cümle "**meskûn mahaller** ve konaklama yerleri hariç", 2918 Ek 12 ise "**belediye mücavir alanları** ve konaklama yerleri hariç" der (2918 sorusu bankada bu ifadeyle). İlk cümle kullanılmaz.
- **6/11 ikinci cümle ↔ 6222 md 12/1:** 4250 stadyum ve kapalı spor salonlarında satışı yasaklar; 6222 ise müsabaka alanlarında alkollü içeceğin sokulması, kullanılması ve satılmasına ilişkin usul ve esasları federasyonlara bırakır. Stadyum öğesi hiçbir şıkta kullanılmaz.

### 7258: resmî değişiklik cetveli (2011 sonrası, aynen)

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 6111 | 2 | 25/2/2011 |
| KHK 638 | 1, 2, 3, 4 | 2011 |
| 6495 | **5** | 2/8/2013 |
| 6525 | Ek 2 | 27/2/2014 |
| KHK 694 / 7078 | **5** (CMK tedbir fıkrası) | 25/8/2017 / 8/3/2018 |
| 7061 | 2 | 5/12/2017 |
| KHK 703 | 1, 2, 3, 4, Ek 2, Geçici 1–3 (yürürlükten kaldırma) | 9/7/2018 |
| 7405 | **5** (Spor Toto fıkraları) | 26/4/2022 |
| **AYM 7/12/2023, E. 2021/125, K. 2023/213** | 2 (ve dipnota göre 1, 3, 4, Ek 2, Geçici 1–3) | **5/6/2025** (yayımdan on iki ay sonra) |
| **7551** | 2 (yedinci fıkra yeniden düzenlendi) | 1/7/2025 |

- **md 5'in son değişikliği 7405'tir (2022).** 2023–2026 arasında md 5'e dokunan kanun ya da AYM kararı cetvelde yok. 7590'ın (31/7/2026) 7258'e dokunmadığı görüldü. Cetvel 2025 tarihli 7551'i içerdiği için güncel sayıldı; cetvel dışı bir 2026 değişikliği **doğrulanamadı**.
- **AYM 2023/213:** Resmî dipnot [3] ve [4]'e göre karar, KHK 703'ün md 1, 3, 4, Ek 2 ve Geçici 1–3'ü ve md 2'nin ikinci ila altıncı fıkralarını **yürürlükten kaldıran hükmünü** iptal etti (yürürlük 5/6/2025). Resmî metin bu hükümleri hâlâ "(Mülga…)" gösteriyor. Kaldırılmış hükümlerin kendiliğinden yeniden yürürlüğe girip girmediği **doğrulanamadı**. Banka metninde bu dipnot yok. md 1–4 ve md 2 bütünüyle Spor Toto teşkilatıdır: PAEM değeri yok, yuva açılmaz.
- **TL:** 5/1-d (beş bin ile yirmi bin lira). Tutar geçmez; yaptırımın **türü** ve **mercii** sorulabilir.
- md 7 ve md 8 (1959 yürürlük ve yürütme maddeleri, "İcra Vekilleri Heyeti") sorulmaz.

---

## §1 Resmî sorular

- Üç kanun için `resmi-polis-mevzuati.txt` (358) ve `resmi-idare-personel.txt` (408) içinde **doğrudan soru 0.**
- Dolaylı: [302] (26 Tem 2020 Misyon Koruma, 7068 md 8) "kanunun verdiği yetkiye dayalı olmaksızın spor müsabakalarına dayalı … bahis veya şans oyunlarını oynamak" fiilini yirmi ay uzun süreli durdurma olarak sorar. Kolluk sınavı bu fiili personel disiplini açısından tanıyor; 7258 md 5/1-d'nin genel yaptırımı sorulmamış.
- Çıkarım: üç metin PAEM için **ikinci sıra** kaynaktır. Bu turda yazılacak sorular, PAEM'in kolluk hukukundaki merci, süre ve yaptırım türü soru tipini (`rapor-polis-mevzuati.md` §2: doğrudan soru %50, makam %14, süre %22) bu hükümlere taşır. Resmî soru taklidi değil, aynı ölçme mantığıdır.

## §2 Komşu bankada ölçülenler (yeniden sorulmaz)

| Hüküm (bu metin) | Komşu bankadaki soru | Ölçtüğü açı | Sonuç |
|---|---|---|---|
| 4207 2/1 + 5/1 ilk cümle (tüketen kişi) | 5326 md 39: 2 soru (özel halk otobüsü → kolluk; eşleştirme: kamu binası, özel ve kamu toplu taşıma, herkesin girebildiği özel bina) | tüketene İPC mercii, dört hücre | **tükendi.** Tüketen kişinin mercii yeni soruda doğru şık olmaz. |
| 4207 5/16 | 5326 md 34 eşleştirmesinin D şıkkı (doğru önerme: bir yılda ilk tekerrür bir kat, ikinci iki kat) | tekerrür artırımı | artırım oranları tükendi; üçüncü tekerrürdeki kapatma açık (yedek) |
| 4250 6/3 + 7/1-b + 7/3 | 5326 konusunda duran "market … 2026 uygulaması" sorusu (A ✔: mülkî amir İPC; beş yılda üçüncü fiilde belge iptali) | küçüğe satışta merci; iptalin varlığı ve beş yıl penceresi | merci ve pencere tükendi. Açık: iptal sonrası yeni belge yasağının süresi; iptal mercii; ceza kanunu ek yaptırımının şartı (7/2). |
| 4250 6/11 ilk cümle | 2918 Ek 12 sorusu | otoyol ve devlet karayolu yapılarında satış yasağı ve istisnası | tükendi (ve iki kanunun ifadesi farklı, §6) |
| 4250 6/4 (küçük çalıştırma) | PVSK md 12: 2 soru (içkili yere küçük girişi; 17 yaşında komi) | PVSK'nın genel küçük çalıştırma yasağı | 4250 6/4 aynı yasağı tekrarlar; yalnız "eğitim amaçlı çalışma" istisnası ayrıdır (yedek, değeri O−) |
| 4250 (seçim günü) | 298 sorusu (A: ispirtolu içki satışı seçim günü yasağıdır) | 298 | ilgisiz; 4250'de seçim hükmü yok |
| 7258 5/1-d (oynamak) | 7068 md 8: [302] ve öncüllü bir soru | personelin bu fiili → disiplin cezası | disiplin ölçülmüş. Genel yaptırım (İPC ve mercii) açık. |
| 7258 5/5 (işyeri) | PVSK md 8: 2 soru (kumar yerini mülkî amir otuz güne kadar men eder; bir yılda üç menden sonra ruhsat beş iş gününde iptal) | PVSK düzeni | **7258'deki ruhsat iptal cümlesi PVSK ile aynı kalıptadır** (beş iş günü, mülkî amirin bildirimi): ölçülmüş sayılır. Açık: 7258'in mühürleme süresi ve ihtarsızlık. |
| 7258 5/1-d ↔ 5326 md 34 | 5326 md 34: 3 soru (kumar: kolluk İPC; elkoyma; mülkiyet mülkî amir) | kumar kabahatinde merci | 7258 yuvası için **en güçlü çeldirici kaynağı** |
| 7258 5/6 ↔ CMK 139, 140 | CMK 139 ve 140: 13 soru (koşullar, süreler, savcının yetkisi) | genel CMK düzeni | 7258'in tedbirleri bu suçlara açması ve gizli soruşturmacıda örgüt şartı aranmaması ölçülmemiş |
| 5237 md 194 | soru yok | — | 4207 5/6 ve 4250 7/2 için serbest |
| 5237 md 228 | soru yok | — | 7258 5/6'nın andığı 228/3–4 serbest; ama TCK sorusu bu turun işi değil |

## §3 Değer tablosu (yalnız aday maddeler)

### 4207

| Hüküm | Açı | Değer | Not |
|---|---|---|---|
| 2/1 (a)–(d) | K, A | O | yasak yer kümeleri; (ç)'de "kapalı ve açık alan", (a)'da yalnız "kapalı alan" |
| 2/2 + 2/4 | İ | O | tüketime mahsus alan oluşturulabilecek yerler; 2/2'de on sekiz yaş giriş yasağı |
| 2/3 | İ | D | otel odası; sağduyu |
| 2/6 | K | O+ | tütünsüz nargile ve sigara (sezgiye aykırı) |
| 3/7 + 5/5 | F, M | O | sağlık, eğitim, kültür ve spor yerleşkelerinde satış; merci mülkî amir (varsayılan) |
| **3/8 + 5/6** | F, A | **Y** | küçüğe satış ve sunmanın yaptırım türü; 4250 7/1-b, 7/2 ve 5326 md 39 ile karışır |
| 3/9 + 5/7 | F, ölçü | O | küçük çalıştırma; "her bir kişiyle ilgili olarak" ölçüsü (TL'siz sorulabilir) |
| 3/10, 3/11, 3/13 | — | D | md 5'te yaptırımı sayılmamış (4733'e kalıyor ⚑); yazılmaz |
| 3/1, 3/3–5, 3/15 + 5/3 | M | D | merci ESKİ AD (Kurul) |
| 4/1–2 + 5/11 | M | D | uyarı levhası; santimetre ayrıntısı |
| 4/3–7 | — | D | ambalaj, yayın; RTÜK ve TL |
| **5/1 ikinci cümle** | M, A | O+ | izmarit ve atık: kamu binası ile sokak arasında iki ayrı merci; kolluk çeldiricisi |
| 5/1 son cümle | İ | O | kirlilik derhal giderilirse İPC verilmeyebilir (takdir) |
| **5/2** | M, K | **Y−** | işletme sorumlusu; (a) bendinin kapsam dışı kalması; merci |
| 5/15 | Sn | D | memurun disiplin sorumluluğu; sağduyu |
| 5/16 üçüncü cümle | S | O− | üçüncü tekerrürde işyerinin kapatılma süresi; merci yazmıyor ⚑ |
| md 7 | M | D | mülkiyetin kamuya geçirilmesi: mülkî amir (varsayılan) |

### 4250

| Hüküm | Açı | Değer | Not |
|---|---|---|---|
| 6/1–2 | K | D | reklam, promosyon; merci ESKİ AD; 6/1 beşinci cümle uyum süresinde |
| 6/3 | F, M | — | bankada |
| 6/4 ikinci cümle | İ | O− | eğitim amaçlı çalışma istisnası; PVSK md 12 ile karışma |
| 6/5 birinci ve ikinci cümle | K | D | otomatik makine, posta; yaptırım 4733'e atıf, merci ESKİ AD |
| **6/5 üçüncü cümle + 7/1-f + 7/4** | M, A [K→K] | **Y** | saat yasağının İPC mercii; **20/6/2026 değişikliği** |
| 6/6 | K | O− | sunum izinli yerde dışarıya satış; sağduyuya yakın |
| 6/7 + 7/1-c | M | O− | vitrin; merci varsayılan |
| 6/8–10 | — | D | ambalaj; üretici |
| 6/11 ikinci cümle + 7/1-d | K | O | satış yasak yerler listesi (stadyum dışında) |
| **7/2** | Ş [K→K] | **Y** | küçüğe satışta ceza kanunu yaptırımının şartı |
| **7/3 ikinci cümle** | S | O+ | belge iptali sonrası yeni belge yasağının süresi |
| 7/3 birinci cümle (merci) | M | O | iptal mercii; yukarıdaki yuvayla ayna, ikisi birlikte yazılmaz |
| 7/5 | M | D | ESKİ AD |
| **9/1 son iki cümle** | S, M | **Y−** | ruhsattan önce kolluk görüşü ve görüş süresi |
| 9/2 | S, İ | O− | yüz metre (kamuoyu bilgisi) ve turizm belgeli istisnası |
| **9/3** | K [K→K] | O+ | mesafe şartının aranacağı an; iş yeri açma ruhsatı ile satış belgesi ayrımı |
| 9/4 | İ | D | tescilli yapıda süreli etkinlik; ayrıntı |
| md 1–5, 8, 24–46, Ek 1–2, Geçici 1 | — | D | tekel, vergi, 1942 cezaları, geçici madde |

### 7258

| Hüküm | Açı | Değer | Not |
|---|---|---|---|
| 5/1 (a)–(ç) | F, S | O | dört suç tipi; hapis aralıkları ve adli para cezası günleri (gün sayısı TL değil). Karşılaştırma sorusu yapay kokar; yedek. |
| **5/1-d** | F, M, A | **Y** | oynayana yaptırımın türü ve mercii; 5326 md 34 kumar ile karışma |
| 5/2 | Sn | O− | müsadere zorunlu (TCK'ya atıf) |
| 5/3 | Sn | D | tüzel kişi güvenlik tedbiri (TCK 228/5'in aynası) |
| 5/4 | Sn | O− | 5651 erişim engeli; atıf sorusu |
| **5/5 birinci cümle** | S, İ, A | **Y** | mühürleme: ihtar yokluğu ve süre; PVSK md 8 ile karışma |
| 5/5 ikinci cümle | S, M | — | PVSK md 8 kalıbı, ölçülmüş sayılır |
| **5/6** | K, İ | **Y** | dört CMK tedbiri; gizli soruşturmacıda örgüt şartının aranmaması; kapsam (a)–(ç) ve TCK 228/3–4 |
| 5/7–8 | Sn, M | O | Spor Toto: doğrudan başsavcılığa başvuru, kovuşturmaya yer olmadığı kararına itiraz, katılma |
| Ek 1 | S | D | ikramiye dava hakkı ve kupon saklama süresi |
| md 1–4, 2 | — | D | teşkilat; AYM belirsizliği |

## §5 Ayırt etme malzemesi

| Karıştırılan çift | Fark (metinden) | Kullanan yuva |
|---|---|---|
| 4207 3/8 ↔ 4250 6/3 (küçüğe satış) | Tütünde yaptırım doğrudan ceza kanunu maddesine bağlanır (5/6). Alkolde önce İPC vardır (7/1-b), ceza kanunu yaptırımı ise "ayrıca" ve bir şarta bağlıdır (7/2). | 4207-p1 #1, 4250-p1 #2 (**çapraz ipucu riski**, §8) |
| 4207 5/1 ilk cümle ↔ 5326 md 39 ↔ 4207 5/1 ikinci cümle | Tüketen kişi: 5326 md 39 mercileri. İzmarit: kamu binası → idari birim amirinin yetkilendirdiği görevli; özel bina, sokak, kamuya ait sair alan → belediye zabıta. Kolluk bu cümlede yok. | 4207-p1 #5 |
| 4207 5/2 ↔ 5326 md 39 | Tüketen kişi kolluktan ya da birim görevlisinden ceza alır; işletme sorumlusunun mercii ayrıdır ve kamu hizmet binaları (2/1-a) bu fıkranın dışındadır. | 4207-p1 #2 |
| 4250 7/4 (2020) ↔ 7/4 (2026) | 7584'ten önce saat yasağının cezası Kurumdaydı; bugün değil. | 4250-p1 #1 |
| 4250 7/1-e ↔ 7/1-f | Aynı fıkranın (6/5) ilk iki cümlesi ile üçüncü cümlesinin yaptırımı ve mercii ayrıdır. | 4250-p1 #1 |
| 4250 7/3: İPC mercii ↔ iptal mercii | İPC'yi veren ile satış belgesini iptal eden farklıdır. | yedek |
| 4250 9/1 ↔ 9/3 | İş yeri açma ruhsatı (belediye veya il özel idaresi, kolluk görüşü) ile satış belgesi ayrı belgelerdir; mesafe şartı ikincisine bağlanır. | 4250-p1 #4, #5 |
| 7258 5/1-d ↔ 5326 md 34 | Kumar oynayan → kolluk İPC (5326). Yetkisiz bahis oynayan → başka merci (7258). | 7258-p1 #1 |
| 7258 5/5 ↔ PVSK md 8 | PVSK: kat'i delil, geçici men, otuz günü geçmemek üzere; derneğe ait lokalde "yazılı ihtara rağmen". 7258: suç işlenen işyeri, ihtarsız, mühürleme, sabit süre. | 7258-p1 #2 |
| 7258 5/6 ↔ CMK 139/7 | CMK 139'un kataloğu dar; yalnız 188'de "örgüt faaliyeti çerçevesinde işlenip işlenmediğine bakılmaksızın" kaydı var. 7258 aynı kaydı bahis suçlarına da taşır. | 7258-p1 #3 |

## §6 Kaçınılacaklar (BAĞLAYICI)

- **TL:** 4207 md 5'in bütün tutarları; 4250 md 7/1'in bütün tutarları, md 24–37'nin lira cezaları; 7258 5/1-d. Doğru şıkta, çeldiricide, vakada ve açıklamada yasak. "Hangisinin cezası daha yüksek" kökü yok.
- **ESKİ AD doğru şık olmaz:** Tütün (Tütün Mamulleri ve Alkollü İçkiler) ve Alkol Piyasası Düzenleme Kurumu ya da Kurulu, Tekel Genel Müdürlüğü, İnhisarlar İdaresi, Bakanlar Kurulu, Maliye ve Gümrük Bakanlığı. Kurum yalnız 4250-p1 #1'de "eski merci" çeldiricisi olabilir; açıklama Kurumun bugün var olduğunu ima etmez.
- **Bankada ölçülmüş (doğru şık olmaz):** 5326 md 39 mercileri (tüketen kişi); 4207 5/16'nın bir kat ve iki kat artırımı; 4250'de küçüğe satışın mercii ve "beş yılda üçüncü fiilde iptal"; 2918 Ek 12; PVSK md 8 (otuz gün, beş iş günü ruhsat iptali); PVSK md 12; 7068'in bahis oynama disiplin cezası.
- **Sağduyu ve kamuoyu bilgisi:** "22:00–06:00" saat aralığı, "yüz metre", "on sekiz yaş", "okulda sigara içilmez", "otelde sigara odası olabilir" (2/3), "memur görevini yapmazsa disiplin" (5/15), "müsadere edilir" (5/2).
- **İki okumalı ya da çatışmalı:**
  - 4250 6/11'de stadyum ve kapalı spor salonu (6222 md 12/1 federasyonlara bırakıyor);
  - 4250 6/11 ilk cümle (2918 Ek 12 ile ifade farkı);
  - 4250 6/1 beşinci cümle (uyum süresi 20/6/2027'ye kadar);
  - 4207 5/16 üçüncü cümlede kapatma mercii (metinde yazmıyor ⚑);
  - 4207 3/10, 3/11, 3/13'ün yaptırımı (md 5'te yok; 4733 ⚑);
  - 7258 md 1–4 ve 2/2–6'nın AYM kararı sonrası durumu;
  - 7258 5/5'te mühürleme ile ruhsat iptalinin ikisi de doğru olduğu için ikisi aynı şık takımında "biri yanlış" diye kurulamaz.
- **Metin dışı (⚑):** TAPDK'nın kapatılması ve görevlerin bakanlığa geçişi (açıklamada bilgi notu olarak bile geçmez, yalnız "metindeki merci" yazılır); 4733 md 8; 5651'in erişim engeli usulü; TCK 194 ve 228'in unsurları; "2026 Yasa Dışı Bahisle Mücadele" gündemi; elektronik sigara ve ısıtılmış tütün (metinde yok).
- **Biçim:** ızgara ya da eşleştirme sorusu (bankada beş tane var); "2026 uygulamasına göre" kökü; çok kanunlu karşılaştırma kökü ("4207 ile 4250 karşılaştırıldığında"); madde numarası; "yönetmeliği kim çıkarır", "kimin görüşü alınır" (9/1'de görüş alınan makam değil, **süre** sorulur).
- **Dışarıda:** 4207 md 1, 3/1–6, 3/10–15, md 4, 5/3–4, 5/8–15, md 6–10, Geçici 1–5. 4250 md 1–5, 6/1–2, 6/5 ilk iki cümle, 6/8–10, 6/11 ilk cümle, 7/1 tutarlar, 7/5, md 8–46 (md 9 hariç), Ek 1–2, Geçici 1–2. 7258 md 1–4, 5/3, md 6–8, Ek 1–2, Geçici 1–3.

## §7 Parti önerisi

Üç küçük parti. Sayılar TAVANDIR. Kestirmesiz kurulamayan yuva boş kalır; yedekten soru yazmak zorunlu değildir. Yuva satırlarında cevap yazılmaz: hükmün yeri, açısı ve çeldirici kaynağı yazılır.

### `4207-p1` (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Komşu bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 3/8 + 5/6 (↔ 5/7, 5326 md 39) | F [K→K]. Koşul kökte: on sekiz yaşını doldurmamış kişiye tütün ürünü satılmış ya da sunulmuştur. Sorulan: fail hakkında uygulanacak yaptırım hükmü. | orta | 5/7 kalıbı (mülkî amirce, her bir kişi için İPC); 5326 md 39 (kolluk İPC); 5/3 (Kurul İPC; ESKİ AD olduğundan yalnız "idarî para cezası" türüyle, Kurul adı yazılmadan); 4250 7/2 kalıbı (şarta bağlı ek yaptırım) | Şıklar yaptırım türü ve dayanak düzeyinde kalır; TL yok. 4250-p1 #2 ile çapraz ipucu (§8 kural 5). | 5326 market sorusu (4250) |
| 2 | ◆ 5/2 (↔ 2/1-a, 5326 md 39) | M, K [K→K]. Kısa vaka: özel bir lokantada müşterilerin sigara içmesine işletme sorumlusu göz yummuştur. Sorulan: sorumluya yaptırımı uygulayacak makam. Tercihen kök tek konumlu: merci. | orta | 5326 39/3 (şikâyet üzerine en yakın kolluk birimi); belediye zabıta görevlileri (5/1 ikinci cümle); ilgili idarî birim amirinin yetkili kıldığı kamu görevlileri (5/1); Cumhuriyet savcısı | Doğru cevap bu metnin varsayılan mercilerinden biri olabileceği için kör çözümde salt şıkla bulunursa RED beklenir. Yuvanın gücü kolluk çeldiricisinden gelir (kök tüketen kişiyi de anarsa kolluk sezgisi güçlenir). Alternatif kök: (a) bendinin bu fıkranın dışında kalması (K), "hangi yerdeki işletme sorumlusuna bu fıkra uygulanmaz". İkisinden yalnız biri. | 5326 md 39 eşleştirmesi |
| 3 | ◆ 2/6 ikinci cümle (↔ 3/8, 2/6 ilk cümle) | K. Doğrudan: tütün içermeyen ancak tütün mamulünü taklit eder tarzda kullanılan nargilenin Kanun karşısındaki durumu. | orta | 2/6 ilk cümle (tanım: tütün yaprağından imal) → "kapsam dışı"; 3/8 (yalnız satış yasağına girer, tüketim yasağına girmez); "yalnız kapalı alanda yasaklanır"; "yalnız on sekiz yaşından küçüklere yasaktır" | 3/8 de "tütün ürünü ihtiva eden ve etmeyen nargile" der: bu hüküm satış yasağını ayrıca kurduğu için "yalnız satış yasağı" çeldiricisi **yarı doğru** okunabilir. Doğru şık tanıma ilişkin sonucu, çeldiriciler kapsamı daraltan sonucu söylemeli; "yalnız" sözcüğü yazılmaz (yasak), daraltma başka sözle kurulur. | yok |
| 4 | 2/2 + 2/4 (↔ 2/1-a, -ç, -d, 2/3) | İ. Olumlu kök: tütün ürünleri tüketilmesine mahsus alan oluşturulabilecek yer. | orta | 2/1-ç okul öncesi ve ilk-orta öğretim kurumları (açık alan dahil yasak); 2/1-d lokanta, kahvehane; 2/1-c taksi; kamu hizmet binası (2/1-a) | Doğru şık 2/2-a'nın öğelerinden biri olacaksa "cezaevleri" sezgiyle bulunabilir; "ruh ve sinir hastalıkları hastaneleri" ya da 2/2-b (şehirlerarası deniz yolu aracının güvertesi) tercih edilir. Çeldiricide "hastane" yazılmaz (iç içe küme). 2/3 (otel odası) şıkta yer almaz (ikinci doğru). | yok |
| 5 | ◆ 5/1 ikinci cümle (↔ 5326 md 39) | M, A [K→K]. Koşul kökte: kişi izmaritini sokağa ya da kamuya ait sair alana atmıştır. Sorulan: İPC'yi veren görevli. | orta/zor | ilk başvurulan kolluk birim yetkilileri ve şikâyet üzerine en yakın kolluk birimi (5326 md 39, ölçülmüş merciler); ilgili idarî birim amirinin yetkili kıldığı kamu görevlileri (aynı cümlenin öbür kolu); mahallî mülkî amir (5/2, 5/5) | Tutar ("elli") yazılmaz. Kök "kamu hizmet binasının açık alanı" seçerse doğru şık öbür kola döner; ikisinden yalnız biri. Sokak ↔ yerel yönetim sezgisi kör çözümde salt şıkla bulunuyorsa RED. Son cümledeki takdir (kirlilik giderilirse) köke girmez. | 5326 md 39 iki soru |

**Ayna:** #4 ile yedekteki 2/1-ç aynı şık takımını (yerler) taşır; birlikte yazılmaz.

**Yedek (sırayla):**
- 2/1-ç ↔ 2/1-a: hangi yerin **açık** alanında da tüketim yasaktır. Liste ezberi; #4 yazıldıysa yazılmaz.
- 3/9 + 5/7: küçük çalıştırmada İPC'nin ölçüsü ("her bir …"). Merci ve tutar sorulmaz; PVSK md 12 ile karışma riski.
- 5/1 son cümle: atık kirliliği derhal giderilirse İPC'ye ilişkin takdir (İ). "Verilmez" ile "verilmeyebilir" ikizi kurulmaz.
- 5/16 üçüncü cümle: aynı dönemde üçüncü tekerrürde işyeri kapatma süresi (S). Artırım oranları (bankada) köke ve açıklamaya girmez; merci sorulmaz.

**Dışarıda:** §6 listesi.

### `4250-p1` (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Komşu bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 6/5 üçüncü cümle + 7/1-f + 7/4 (↔ 7/1-e, 7/1-d) | M, A. **Öncüllü** (partinin tek öncüllüsü): üç fiil (I. perakende alkollü içkinin otomatik satış makinesiyle satılması; II. 22:00–06:00 arasında perakende satış; III. akaryakıt istasyonunun mağazasında satış). Sorulan: hangilerinde İPC'yi mahallî mülkî amir verir. | zor | 7/4 (a, ç, e: Kurum); 7584 öncesi metin (f bendi Kurumdaydı); "üçü de"; "yalnız I" | Güncel değişikliği ölçer; açıklama 7584'ü ve yürürlük tarihini (20/6/2026) **anar**, öncesini yalnız "değişiklikle" diye geçer. Kurum adı şıkta yer almaz (öncüllü yapı bunu sağlar). Açıklama yalnız 7/4'teki merci listesini ve ilgili bentleri yazar. Öncül toplam ≤ ~500 karakter. "22:00–06:00" kökte verilir; saat sorulmaz. | yok |
| 2 | ◆ 7/2 (↔ 7/1-b, 7/3, 4207 5/6) | Ş [K→K]. Koşul kökte: on sekiz yaşını doldurmamış kişiye alkollü içki satılmıştır. Sorulan: İPC'ye ek olarak ceza kanunu hükmüne göre de cezaya hükmolunmasının şartı. | orta/zor | 7/3 (fiilin beş yıl içinde üçüncü kez işlenmesi); 6/5 üçüncü cümle (satışın 22:00–06:00 arasında yapılması); 6/6 (içkinin tesis dışında tüketilmek üzere satılması); "her durumda" (4207 5/6 kalıbı) | Kök TCK madde adını ("sağlık için tehlikeli madde temini") yazmaz, "Türk Ceza Kanunu hükmüne göre ayrıca" der: 4207-p1 #1'e ipucu olmasın. "Her durumda" çeldiricisi mutlak ifade; doğru şıkkın kökle sözcük yankısı ("çocuk", "sağlık") denetlenir. | 5326 market sorusu |
| 3 | 7/3 ikinci cümle (↔ 7/3 birinci cümle, Geçici 1) | S. Doğrudan: satış belgeleri bu fıkra uyarınca iptal edilen kişiye yeni belge verilemeyecek süre. | orta | beş (aynı fıkra: "beş yıl içinde"); bir (Geçici 1); üç (Geçici 1 son fıkra); bir başka değer (yıl, artan sıra) | Kök iptal penceresini sayıyla yazmaz ("kanunda belirtilen süre içinde üçüncü kez"), yoksa "beş" çeldiricisi düşer. Bankadaki market sorusunun A şıkkı pencereyi ve iptali yazıyor; açıklama onu yinelemez. İptal mercii köke girmez (yedekle ayna). | 5326 market sorusu |
| 4 | ◆ 9/1 son iki cümle (↔ 9/1 ilk cümleler) | S. Boşluk ya da doğrudan: belediye veya il özel idaresinin ruhsattan önce görüşünü aldığı kolluğun görüş bildirme süresi. | orta | gün birimli artan dizi. Metinlerde gerçek değer az: on beş (4207 4/6, bilgi verme), yirmi dört saat (4250 md 26; birim farklı, kullanılmaz) | ≥2 gerçek sayısal çeldirici kuralı bu metinle **sağlanamıyor**: üretici ancak bir gerçek değer bulur. Gözcü bunu kusur saymaz, ama sağduyuyla elenen değer (ör. 90) yazılmaz. "Kimin görüşü alınır" sorulmaz (yasak tip); kolluk kökte verilir. | yok |
| 5 | 9/3 (↔ 9/1, 9/2, Geçici 1/4) | K [K→K]. Kısa vaka: satış belgesi verildikten sonra işletmenin yüz metre yakınında bir okul açılmıştır. Sorulan: mesafe şartının değerlendirilmesinde esas alınacak an. | orta/zor | iş yeri açma ruhsatının verildiği tarih (9/1: önce alınan belge; en güçlü çeldirici); ruhsat başvurusunun yapıldığı tarih; okulun açıldığı tarih; "satış belgesinin yenilendiği tarih" (uydurma; partide tek) | Sonuç sorusu ("belge iptal edilir mi") kurulmaz: Geçici 1/4 eski işletmeler için ayrı kural koyar, iki okuma doğar. Vaka 1–2 cümle; turizm belgeli işletme seçilmez (9/2 istisnası ikinci doğru yaratır). "Yüz metre" sorulmaz. | yok |

**Ayna:** #3 ile yedekteki iptal mercii aynı cümledir; birlikte yazılmaz. #1 ile yedekteki 6/11 aynı merci uzayını kullanır; #1 yazıldıysa 6/11 merci sorusu olmaz.

**Yedek (sırayla):**
- 7/3 birinci cümle: belge iptal mercii (M). Çeldiriciler: mahallî mülkî amir (İPC mercii, en güçlü), belediye veya il özel idaresi (9/1 ruhsat), Kurum (ESKİ AD; yazılmaz). #3 yazıldıysa yazılmaz.
- 6/11 ikinci cümle: satış yapılamayan yerler; olumsuz kök "sayılmamıştır". Yanlış öğe metinden gelir: "lokanta" (yalnız akaryakıt istasyonu lokantası listede). Stadyum ve kapalı spor salonu hiçbir şıkta yok (§6).
- 6/4 ikinci cümle: küçük çalıştırma yasağının istisnası (eğitim amaçlı çalışma). PVSK md 12 bankasıyla karışma: kök "4250 sayılı Kanun'a göre" diye sabitlenir.

**Dışarıda:** §6 listesi.

### `7258-p1` (tavan 4; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Komşu bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 5/1-d (↔ 5326 md 34, 5/1-a) | F, M, A [K→K]. Koşul kökte: kişi, kanunun verdiği yetkiye dayalı olmaksızın spor müsabakalarına dayalı sabit ihtimalli bahis oynamıştır (oynatmamış, yer sağlamamıştır). Sorulan: yaptırımı uygulayacak makam. | orta | kolluk görevlileri (5326 md 34, kumar; en güçlü); Cumhuriyet savcısı (suç sezgisi); Spor Toto Teşkilat Başkanlığı (5/7); belediye encümeni (5326 33/2) | Bu metinlerin varsayılan mercisi sezgisiyle kör çözümde salt şıkla bulunursa RED. Merci şıkları metnin unvanlarıyla yazılır; vali ya da kaymakam ile bunları kapsayan unvan aynı şık takımında yer almaz (iç içe küme). Tutar yok. 7068 disiplin cezası köke girmez. | 5326 md 34 kumar sorusu; 7068 [302] |
| 2 | ◆ 5/5 birinci cümle (↔ PVSK md 8, 4207 5/16) | S, İ, A [K→K]. Kısa vaka: bir kahvehanede yetkisiz bahis oynatıldığı tespit edilmiştir. Sorulan: işyeri hakkında uygulanacak kapatmanın süresi ve ihtar şartı (bileşik şık) **ya da** yalnız süre. | zor | PVSK md 8 (otuz günü geçmeyen geçici men); "yazılı ihtardan sonra" (PVSK 8/E kalıbı); 4207 5/16 (on günden bir aya); aynı birimle artan dizi | Bileşik şık kurulursa ızgara kuralı (her değer ≥2 şıkta). Kök merciyi yazmaz (7258-p1 #1'e ipucu). Ruhsat iptali (beş iş günü) şıkta yer almaz: hem doğru hem PVSK'da ölçülmüş. Süre birimi tek olmalı: "otuz gün" çeldiricisi ay birimine çevrilmez (anlamı değişir); süre şıkları ay birimiyle kurulursa PVSK değeri ihtar ya da geçicilik unsuruyla taşınır. | PVSK md 8 iki soru |
| 3 | ◆ 5/6 (↔ CMK 139/7, 140, 128, 135) | K, İ. Olumsuz kök: bu Kanunun suçları bakımından uygulanabileceği **özel olarak öngörülen** CMK tedbirleri arasında sayılmamıştır. | zor | doğru önermeler: taşınmaz, hak ve alacaklara elkoyma; iletişimin tespiti; gizli soruşturmacı (örgüt kaydıyla birlikte yazılabilir); teknik araçlarla izleme. Yanlış öğe CMK'dan, kolluğun sık andığı bir tedbir. | Yanlış öğe CMK'da her suça uygulanabilen bir tedbir olursa (ör. arama, bilgisayarda arama) "uygulanamaz" okuması tartışma doğurur: kök "sayılmamıştır" diye listeye bağlanır, "uygulanamaz" denmez. Alternatif kök (İ): gizli soruşturmacı görevlendirmesinde örgüt şartının durumu; ikisinden yalnız biri. Partinin tek olumsuz kökü. | CMK 139: 7 soru; CMK 140: 6 soru |
| 4 | 5/7–8 (↔ CMK katılma, 5/1) | Sn, M. Doğrudan: bu Kanunda tanımlanan suçlardan açılan davada başvurması hâlinde Spor Toto Teşkilat Başkanlığının usuldeki konumu. | orta | "şikâyetçi sıfatıyla dinlenir"; "tanık olarak dinlenir"; "yalnız iddianame kendisine tebliğ edilir" (8. fıkranın ilk cümlesi; eksik doğru); "kovuşturmaya yer olmadığı kararına itiraz edebilir" (7. fıkra; başka evre) | Eksik doğru çeldiricisi (yalnız tebliğ) "ikinci doğru" sayılmasın diye kök sonucu sorar, "aşağıdakilerden hangisi doğrudur" demez. PAEM değeri O: kolluk bağı zayıf. Gözcü sınav değerini < 3 bulursa boş kalır. | yok |

**Yedek:**
- 5/1 (a)–(ç): dört suç tipinden hangisi için hapis yanında adli para cezası öngörülmemiştir (F). (d) şıkta yer almaz (o da adli para cezası taşımaz: ikinci doğru). Değer O−; karşılaştırma kökü yapay kokar.
- 5/4: bu suçlarla ilgili erişim engelinde uygulanacak kanun (atıf). D+.

**Dışarıda:** §6 listesi.

**Partiler arası temas.**
- 4207-p1 #1 ↔ 4250-p1 #2: çapraz ipucu (küçüğe satışta ceza kanunu). Kök kuralı: §8 kural 5.
- 4250-p1 #1 ↔ 7258-p1 #1: ikisinde de mülkî amir doğru cevabın parçası. Bir oturumda birlikte çıkarsa "mülkî amir" sezgisini besler; gözcü kör çözümü ayrı dosyalarla yapar.
- 7258-p1 #2'nin kökü merciyi yazmaz.

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce komşu bankaya bak.** Her yuva için §2'deki dosyada aynı hükmü ara (5326 md 34 ve 39, PVSK md 8 ve 12, 2918 Ek 12, 7068 md 8, 5326 konusundaki "market" sorusu). Kökü ya da şıkkı cevabını yazıyorsa yuva boş kalır.
2. **TL yok.** Tutar, eşik, "yüksek miktarda", "piyasa değeri kadar", "her bir litre"; açıklamada da yok. Ölçü sorulabilir ("her bir kişi için"), tutar sorulamaz.
3. **ESKİ AD doğru şık olmaz.** Kurum, Kurul, Tekel, İnhisarlar İdaresi, Bakanlar Kurulu. 4250-p1 #1 dışında çeldirici olarak da yazılmaz. Açıklama Kurumun kapatıldığını yazmaz (⚑); yalnız metindeki merci listesini verir.
4. **Kök açılışı.** "4207 sayılı Kanun'a göre," / "4250 sayılı Kanun'a göre," / "7258 sayılı Kanun'a göre,". Bu kanunların uzun adı köke girmez; madde numarası yazılmaz. Vaka en çok parti başına bir, 1–2 cümle, unvanlı ("işletme sorumlusu", "satıcı"), ad yok.
5. **Çapraz ipucu.** 4207-p1 #1 ile 4250-p1 #2 aynı kavram çiftine dokunur. 4250 sorusunun kökü TCK madde adını ve numarasını yazmaz. 4207 sorusunun şıklarında "şarta bağlı" kalıbı yalnız çeldirici olarak, 4250'nin şartı söylenmeden yer alır.
6. **Varsayılanı çeldiriciye bağla.** Bu metinlerde "mahallî mülkî amir" varsayılandır. Doğru şık bu varsayılan merciyse en güçlü çeldirici kolluk olmalı ve kök kolluk sezgisini tetikleyen olguyu içermelidir (kumar benzerliği, tüketen kişinin varlığı).
7. **Güncel değişiklik (4250-p1 #1).** Açıklama 7584'ü ve 20/6/2026 yürürlük tarihini anar. "2026 uygulamasına göre" kökü yazılmaz.
8. **Olumsuz kök** üç partide toplam en çok iki (önerilen: 7258-p1 #3; gerekirse 4250 yedeği). "Hangisi doğrudur" kökü yok. Öncüllü yalnız 4250-p1 #1.
9. **Sayı şıkları** tek birim, artan sıra, yazıyla. 4250-p1 #4'te gerçek çeldirici sınırlıdır (§7); uydurma değer sağduyuyla elenmeyecek aralıkta olur.
10. **Doğru şık harfi.** 5326 bankasındaki B yığılmasını izleme: doğru şık D ve E'ye de düşsün.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (TL, ESKİ AD doğru şıkta, stadyum, 6/11 ilk cümle, 6/1 beşinci cümle, 7258 md 1–4)?
2. Kör çözüm: "mülkî amir", "kolluk", "on sekiz yaş", "otuz gün", "22:00" varsayılanlarıyla bulunan soru var mı? Özellikle 4207-p1 #2, 4207-p1 #5 ve 7258-p1 #1.
3. Mevzuat gözcüsü:
   - 4250-p1 #1: 7/4'ün 7584 sonrası hâli; her öncülün 7/1'de hangi bende düştüğü;
   - 4250-p1 #2: 7/2'nin "ayrıca" kaydı;
   - 7258-p1 #2: ruhsat iptalinin şıklarda olmadığı;
   - 7258-p1 #3: yanlış öğenin 5/6'da gerçekten bulunmadığı ve "sayılmamıştır" kökü;
   - 4207-p1 #3: 3/8 ile yarı doğru çeldirici.
4. Çapraz ipucu: 4207-p1 #1 ↔ 4250-p1 #2; 4250-p1 #1 ↔ 7258-p1 #1 (§7).
5. Kalite gözcüsü `-benzer.txt`'te 5326 md 34 ve 39, PVSK md 8 ve 12, 2918 Ek 12, CMK 139 ve 140 ile 5326 konusundaki market sorusuna ayrıca bakar.
6. Sınav değeri: 7258-p1 #4 ve 4207-p1 #4 için < 3 çıkarsa RED olağandır; yerine yedek yazılması zorunlu değildir.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. **7258 md 1–4, md 2/2–6, Ek 2, Geçici 1–3:** AYM 7/12/2023, E. 2021/125, K. 2023/213 bu hükümleri kaldıran KHK 703 hükmünü iptal etti (yürürlük 5/6/2025). Resmî metin hükümleri hâlâ "Mülga" gösteriyor; banka metninde bu dipnot hiç yok. Hükümlerin yeniden yürürlüğe girip girmediği **doğrulanamadı**. Madde özeti, konu özeti ya da bilgi kartı bu maddelere dokunuyorsa kontrol edilmeli.
2. **7258 md 2 son fıkrası** (7061) "bu maddenin üçüncü fıkrasının (2) numaralı bendi"ne atıf yapar; üçüncü fıkra metinde "Mülga" görünür (resmî de aynı). Atfın bugünkü konusu belirsiz.
3. **4250 6/1 beşinci cümle** (7584): Geçici 2/1'e göre mevcut işyerlerine **20/6/2027'ye kadar** uyum süresi var. Banka metninde yürürlük ve uyum notu yok; özet ya da kartta "bulundurulamaz" diye mutlak anlatılırsa yanıltır.
4. **ESKİ AD:** 4207 4/2, 4/6, 4/7, 5/3, 5/12 ve 4250 6/8, 7/4, 7/5, md 9, Geçici 1'de Tütün ve Alkol Piyasası Düzenleme Kurumu ve Kurulu (KHK 703, 2018: görevler Tarım ve Orman Bakanlığında); 4207 md 10 "Bakanlar Kurulu"; 4250'de İnhisarlar İdaresi, Tekel, Maliye ve Gümrük Bakanlığı, Gümrük ve İnhisarlar Vekili. Resmî metin de böyle; kullanıcıya görünen özet ve kartta bugünkü makam yazılıyorsa dayanağı metinde yoktur.
5. **4250 md 24, 25, 37–39:** 1918 sayılı Kanuna (yürürlükte değil; bugün 5607) ve 3437 sayılı Kanuna atıf, lira cinsinden "ağır para cezası". Uygulanabilirlik **doğrulanamadı**. Bu maddelerden içerik üretilmemeli.
6. **4250 6/11 ilk cümle ↔ 2918 Ek 12:** istisna ifadesi farklı ("meskûn mahaller" ↔ "belediye mücavir alanları"). Bankadaki 2918 sorusu 2918'in ifadesine dayanır, doğru. 4250 özetinde iki ifade karıştırılmamalı.
7. **4250 6/11 ikinci cümle ↔ 6222 md 12/1:** stadyumda satış bakımından iki kanun farklı düzen kuruyor. İçerikte stadyum öğesi tek başına anlatılmamalı.
8. **4207 md 5 "16)"**: fıkra numarası açılış parantezsiz; resmî metinde de öyle. Biçimsel.
9. **Ekteki beklenti:** "4207'de 2024–2025 değişiklikleri" resmî cetvelde yok (son değişiklik 7151, 5/12/2018). Başka bir kaynakta görüldüyse kaynak belirtilmeli; bu rapor bulamadı.
10. **4250-notlar, 4207-notlar, 7258-notlar** yalnız "konsolide metin" satırı taşıyor. `effective_info`'da 7584 ve AYM 2023/213 bilgisi yok; doldurulması önerilir.

**Bankadaki sorular**

| Soru (ilk 60 karakter) | Bulgu | Öneri |
|---|---|---|
| "Bir market işletmecisinin 18 yaşını doldurmamış bir müşteriye…" (5326 konusunda) | 4250 sorusu yanlış konuda duruyor. Kök "2026 idarî para cezası uygulamasına göre" (2027'de eskir). A şıkkı "yüksek miktarda" diye belirsiz tutar ima ediyor. İçerik bugün metinle tutarlı (7/1-b mülkî amir, 7/3). | konu etiketi 4250'ye taşınmalı; kök kullanıcı kararı (5326 raporu da bildirdi) |
| "Kolluk uygulamasında farklı kanunlardaki idarî para cezalarının tekerrür…" (D: 4207 md 5) | D önermesi 5/16 ile tutarlı. Soru üç konu dosyasında görünüyor (5326, 1774 ve 6458 diğer-konu). | bilgi |
| 7068 md 8 bahis soruları | [302] resmî; bankada aynı fiilin öncüllü bir sorusu daha var. 7258 5/1-d'nin genel yaptırımıyla çelişki yok. | bilgi |
