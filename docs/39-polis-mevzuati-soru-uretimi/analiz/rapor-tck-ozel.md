# Türk Ceza Kanunu ÖZEL HÜKÜMLER: sınav ve kaynak analizi (5237, md 76–345)

Doc 39, 24 Kas 2026 (19. ek). Kapsam yalnız İkinci Kitaptır; md 1–75 başka analisttedir ve burada yuva açılmaz. Kaynaklar:
- `mevzuat/5237.txt` (349 madde başlığı; özel hükümler 273 başlık: md 76–345, 123/A, 217/A, 245/A);
- `mevzuat/5237-madde-kapsam.txt`; `mevzuat/5237-mevcut-sorular.txt` (912 soru; dosyada 916 blok, dört soruda olay ile soru ayrı blok);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: **TCK dersinin resmî soruları bu iki korpusta yok** (yalnız şık ve sınır olarak beş anma). PAEM'in TCK'yı nasıl sorduğu bankanın kendisinden okundu (§1);
- komşu dökümler (çakışma taraması): `5271-`, `5326-`, `2559-`, `2911-`, `arama-`, `yakalama-mevcut-sorular.txt`.

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/tck-ozel/indirilen/5237-iframe.html`), düz metne çevrildi (`resmi.txt`) ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı (`betik/karsilastir.py` → `karsilastirma.txt`; dipnotlar `dipnotlar.json`, madde gövdeleri `resmi-maddeler.json`). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **F** fiil→yaptırım · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer. **⚑ metinde yok**: öğreti, içtihat, gerekçe ya da başka kanun; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluğun sahada karşılaştığı ya da failin kolluk görevlisi olabildiği hüküm. **YENİ**: 2025–2026'da değişen ya da eklenen hüküm.

**Okuma notu.** §4 ve §5 hükümlerin içeriğini değeriyle yazar; üretici ve mevzuat gözcüsü içindir, **sınav gözcüsüne verilmez**. §7 yuva satırlarında cevap yoktur.

## 0. Özet

| Ölçü | Değer |
|---|---|
| Konudaki soru | 912 (genel hükümlere etiketli 465 · özel hükümlere etiketli 331 · etiketsiz 116) |
| Etiketsizlerden özel hükümlere değen | ≈12 (kasten öldürmenin nitelikli hâli vakası 2; Adalet Bakanı izni; taksirle işlenebilen suçlar; ekonomi suçları bölümü; kadına karşı nitelikli hâl; uluslararası suçlar; örgütte üye sayısı; md 13 listeleri 2; mükerrer oy; hakarette şikâyet süresi). Kalanı genel hükümler, Anayasa ve 6706. |
| Özel hükümlerde madde | 273 başlık · **121'i sorusuz** (>200 krkt) · 71'i 1–2 sorulu |
| Biçim (331 soru) | olumsuz kök 135 (%41) · vaka 89 (%27) · öncüllü 31 · "hangisi doğrudur" 30 · beş şıklı 330, dört şıklı 1 ([184]) |
| Doğru harf | A56 B75 **C82** D59 E59 |
| Bölüm yoğunluğu | hayat–vücut–işkence 53 · malvarlığı 43 · hürriyet 42 · kamu idaresi 30 · genel tehlike–sağlık 23 · cinsel 21 · **adliye 18** · uluslararası 18 · kamu barışı 17 · şeref 14 · özel hayat 12 · kamu güveni 12 · devlet 10 · bilişim 7 · ekonomi 6 · **genel ahlak 0 · aile 0 · ulaşım araçları 0** |

- **Banka iki katmandan oluşuyor.** (a) Açıköğretim üsluplu büyük katman ("Yasası", "ergin", "seçimlik hareketli", "bağlı hareketli", "özgü suç", "somut tehlike suçu"): öğreti sınıflandırması ve uzun vaka; (b) resmî sınav üsluplu ince katman ("5237 sayılı Türk Ceza Kanunu’na göre, …"): ceza miktarı, liste, kısa vakada nitelendirme, şikâyet, şahsi cezasızlık. Yeni soru (b)'ye benzer; (a)'nın sınıflandırma soruları taklit edilmez (öğreti yasağı).
- **PAEM'in açısı (§1).** Dökümde kaynak etiketi yok; resmî üsluplu sorulardan okunan: (1) ceza miktarı ve alt sınır; (2) "hangi suç grubunda"; (3) 1–3 cümlelik vakada suçun adı; (4) şikâyete bağlılık ve şahsi cezasızlık; (5) **yeni değişen hüküm** (7406 ile gelen "kadına karşı" alt sınırı; 7531 ile gelen hakarette iki yıllık şikâyet tavanı şık olarak). (1) bu turda yasak (ceza ezberi); (3)–(5) yuvaların ana kaynağıdır.
- **Dolu kümeler:** kasten öldürme ve yaralama (md 81–87), intihara yönlendirme, işkence–eziyet, cinsel suçlar, tehdit, hürriyetten yoksun kılma (temel ve nitelikli), hakaret, hırsızlık–yağma–dolandırıcılık–güveni kötüye kullanma nitelendirmesi, şahsi cezasızlık (167/1), zimmet–irtikâp–rüşvet, iftira–suç uydurma–yalan tanıklık, uyuşturucu (188, 191, 192/1, 192/4 ilk cümle), 217/A, 220.
- **Boş ve değerli kümeler:** adliyeye karşı suçların kolluğa değen yarısı (md 268, 279, 283/3, 284, 285, 289–295), kamu idaresine karşı suçların "görevli fail" yarısı (md 256, 258, 264, 266), malvarlığının yan hükümleri (md 146, 152, 165, 166), genel ahlak ve aile (md 228, 229, 233, 234), 2025–2026 değişiklikleri (md 155/3, 158/4, 170, 220/5, 223, 233/4).
- **Dürüst sayım.** 121 sorusuz maddenin büyük kısmı nadir suç tipidir (devlet sırları, savaş, casusluk, çevre, parada sahtecilik, iflas, ekonomi) ve yuva olmaz. Kestirmesiz, bankada ölçülmemiş, metinden tek adımda çözülen ve kolluk değeri taşıyan yuva **26**'dır (Y 18, O 8); beş partiye dağıtıldı. **Beklenen KABUL 11–14.** O değerli sekiz yuvanın yarısının kör çözümde düşmesi beklenir.
- **Metin.** Banka metni özel hükümlerin 273 başlığının 273'ünde resmî gövdeyle sözcük sözcük aynıdır. Fark yalnız dipnot işaretleri ve başlıklardır (dört başlık bozuk, altı başlık boş). 7550, 7571, 7589 ve 7593 değişiklikleri bankaya işlenmiş. AYM'nin 220/6 ve 314/3 iptali bankada yazılı.
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur: "akraba saklarsa ceza almaz", "kamu görevlisi işlerse ceza artar", "pişman olan az ceza alır", "çocuk varsa ceza artar", "kumar oynatmak suçtur". Soru bu sezgiyi kıran koşulla kurulur; kıramıyorsa yazılmaz.

**◆ Kolluğa doğrudan değen hükümler ve bankadaki durumu**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| md 120 haksız arama | fail kamu görevlisi | 3 soru | tükendi |
| md 94–96 | işkence, eziyet | 10 soru | tükendi |
| **md 256** | zor kullanma yetkisinde sınırın aşılması | 0 | p1 #1 |
| md 257 | görevi kötüye kullanma | 2 vaka | sorulmaz (tali norm tartışması) |
| **md 258** | göreve ilişkin sır | 0 | p1 #6 |
| md 265 | görevi yaptırmamak için direnme | 2 (265/2 ceza; vaka + yaralama) | 265/3–4 açık: p2 #4 |
| **md 266** | görev aracıyla suç | 0 | p1 #3 |
| **md 268** | başkasının kimliğini verme | 0 | p2 #1 |
| **md 279** | kamu görevlisinin suçu bildirmemesi; adlî kolluk | 0 (yalnız şık adı) | p1 #2 |
| md 283 | suçluyu kayırma | 1 vaka (suçun adı) | 283/3 açık: p2 #3 |
| **md 285** | soruşturmanın gizliliği; görüntü yayını | 0 (ön ödeme sorusunda ad) | p1 #5 |
| **md 292–295** | kaçma, kaçırma, muhafız | 0 (bileşik suç sorusunda ad) | p2 #2, p1 #4, p5 #5 |
| md 170, 179 | ateş etme; alkollü araç | 4 + 2 | 170'in 7571 eki açık: p4 #2 |
| **md 223** | araç durdurma, yol kesme; toplantı istisnası | 0 | p4 #1 |
| **md 228, 229** | kumar oynatma; çocuğu dilendirme | 0 | p5 #1, #2 |
| md 86/2–3, 106/1, 116, 123, 123/A, 125, 131 | şikâyete bağlılık | dolu | sorulmaz |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi (24 Kas 2026). Betik resmî sayfada 349, bankada 349 madde başlığı buldu. Özel hükümlerin 273 başlığında gövde farkı **yok**. Betiğin bulduğu yedi satırın hepsi dipnot işareti ya da boşluk farkıdır (82/1-i, 87/2, 142/2-g, 190/2–3, 277/1, 328). "(…)" ile gösterilen çıkarılmış ibareler (125/1, 142/2-g, 168/1, 267/5, 272/6, 277/1, 293/1) bankada da aynı yerde. Kesik, kaymış ya da eksik fıkra yok.

**Resmî değişiklik cetveli: son üç yıl (özel hükümler)**

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 7445 | 79, 188, 191 | 5/4/2023 |
| 7499 | 220, 314 (63 genel) | 12/3/2024 |
| 7531 | yok (73, 75 genel) | 14/11/2024 |
| 7550 | 86, 87, 106, 179 (35 genel) | 4/6/2025 |
| **AYM 5/11/2024, E. 2024/81, K. 2024/189** | **220, 314** | 9/7/2025 |
| 7571 | 89, 155, 170, 220, 223 (32, 57, 75 genel) | 25/12/2025 |
| 7589 | 158 | 31/7/2026 |
| 7593 | 233 (31 genel) | 18/8/2026 |

Cetvelde yürürlüğü ileri tarihli özel hüküm yok. Ertelenmiş iptallerin hepsinin süresi dolmuş (en son 9/7/2025).

**Değişen hükümlerin bugünkü lafzı (resmî metinden doğrulandı; banka aynı)**

| Hüküm | Resmî not | Bugünkü metin | Kullanım |
|---|---|---|---|
| 79/1 | [32] 7445: "üç yıldan" → "beş yıldan" | beş yıldan sekiz yıla | ceza; sorulmaz |
| 86/1–2 | 7550 md 9: ceza aralıkları değişti | 86/1 "bir yıl altı aydan üç yıla"; 86/2 "altı aydan bir yıl altı aya"; kadına karşı alt sınır "dokuz ay" | ceza; sorulmaz. Eski aralıklar çeldirici de olmaz. |
| 87/1, 2, 4 | 7550 md 10 | alt sınırlar yükseldi | ceza; sorulmaz |
| 89/1, 2 | [47][48] 7571 md 17 | "dört aydan iki yıla"; "dokuz aydan beş yıla" | ceza; sorulmaz |
| 106/1 | 7550 md 11: "iki aydan" eklendi; 106/2 "yedi yıla" | bankadaki gibi | ceza; sorulmaz |
| **155/3** | **7571 md 18 ek** | suçun konusu motorlu kara, deniz veya hava taşıtı ise ceza bir kat artırılır | p4 #4 |
| **158/4** | **7589 md 13 ek (31/7/2026)** | iştirak, ödeme aracını ya da hesap bilgisini başkasına vermekle sınırlıysa ceza yarı oranında indirilir | p4 #5 |
| **170/1 son cümle, 170/2** | **7571 md 19**: 170/1 cezası "bir yıldan beş yıla"; ses ve gaz fişeği atabilen silah cümlesi ve toplu yer fıkrası eklendi; eski (2) → (3) | bankadaki gibi | p4 #2. Bankadaki dört 170 sorusu fıkra numarası yazmıyor; etkilenmiyor. |
| 179/2–3 | [77] 7550 md 12: 179/2 "dört aydan"; 179/3 kendi cezasını aldı | bankadaki gibi | ceza; sorulmaz |
| 188/4-a | [82] 7445: madde listesi genişledi | bankadaki gibi | liste ve ceza; sorulmaz |
| 191/2 son cümle, 191/3 | 7445 md 18 | erteleme kararı kolluk birimlerine de bildirilir; asgari bir yıl, en fazla iki yıl uzatma | 191/3 bankada; 191/2 son cümle açık ama düşük (yedek) |
| **220/1, 220/5** | [92] 7571 md 20: cezalar; (5)'e ilk cümle eklendi | çocukların araç olarak kullanılması hâlinde örgüt yöneticilerinin cezası artar | yedek (p4) |
| **220/6** | 7499 md 10 ile değişik; **AYM iptali (9/7/2025)** | fıkra yok | **yuva açılmaz; soruda, şıkta, açıklamada anılmaz** |
| **223** | **7571 md 21: başlığıyla birlikte yeniden yazıldı** | beş fıkra; (5) toplantı ve gösteri yürüyüşü istisnası | p4 #1 |
| **233/1–3, 233/4** | [99] 7593 md 3: cezalar; **(4) eklendi (18/8/2026)** | bankadaki gibi | p4 #3 |
| **314/3** | [118] 7499 md 11 ek; **AYM iptali (9/7/2025)** | fıkra yok; eski (3) şimdi (4) | **yuva açılmaz; anılmaz.** Bankadaki [314] sorusunun II. öncülü bu fıkranın içeriğine değiyor (Şüpheli noktalar). |

**Eski tarihli AYM iptalleri (bankada şerhi var, içerik yok)**

| Hüküm | Karar | Kullanım |
|---|---|---|
| 103/1 | 2015/100 ve 2016/46; 6763 ile yeniden düzenlendi | bankada dolu; sorulmaz |
| 230/5–6 | 2015/51 | fıkralar yok; anılmaz |
| 267/5, 272/6 | 2013/56; 2015/4 ("süreli hapis…" ibaresi) | ibare "(…)"; ceza; sorulmaz |
| 267/7 | 2011/154 | fıkra yok |
| 278 | 2011/113; 6352 ile yeniden yazıldı | bugünkü metin geçerli |
| 297/2 | 2011/116; 6763 ile yeniden düzenlendi | bugünkü metin geçerli |

- Dipnotların hepsi metne işlenmiş. "Yönünden" iptal özel hükümlerde yalnız 103/1'de var (genel hükümlerde md 53; kapsam dışı).
- **Adlî para cezası gün sayıları ve TL** hiçbir yuvada ölçülmez.
- md 345 "Bakanlar Kurulu yürütür" der (eski organ); md 222 ve 263 mülga. Sorulmaz.
- **Şüpheli sayılan ve yuva açılmayan hükümler:** 220/6, 314/3 (iptal; yeni düzenleme yapılıp yapılmadığı cetvelde yok, **doğrulanamadı**); 233/4'te iki suçu bağlayan "ve" (p4 #3 riskli olarak işaretlendi); 279/1'de "kamu adına soruşturma ve kovuşturmayı gerektiren suç"un şikâyete bağlı suçları dışlayıp dışlamadığı ⚑.

---

## §1 PAEM bu kanunu nasıl soruyor (bankadaki resmî üsluplu sorular)

Dökümde kaynak etiketi yok; sınav kimliği **kesinleştirilemedi**. Aşağıdakiler kıvrık kesme ve "…’na göre," kalıbıyla resmî kitapçık üslubunu taşıyan özel hüküm sorularıdır.

| Etiket | Hüküm | Açı | Kök ve şık | Not |
|---|---|---|---|---|
| [94] | 94/1 son cümle (7406) | S | "alt sınırı kaç yıldan az olamaz"; ardışık sayı dizisi | yeni değişiklik, ceza |
| [102] | 102/1 | S | "hapis cezasının süresi"; beş aralık | ceza |
| [103] | 103/1–6 | S | "yanlıştır"; tırnaklı başlık; yanlış önerme sayı değiştirme | ceza |
| [158] | bölüm adı | K | "mal varlığına karşı işlenen suçlar kapsamındadır" | sınıflama |
| [184] | 184/3 | S | "çevreye karşı suçlar … doğrudur"; **4 şık** | ceza |
| [265] | 265/2 | S | "verilecek ceza hangisidir" | ceza |
| etiketsiz | md 73/2 (7531) | S | şıkta "iki yılı geçemez" | **yeni değişiklik** |
| [102], [163], [99], [109], [250], [106], [116], [167] | — | V | 1–3 cümle, adlı kişiler (Ali, Selin, Ahmet…), "fiili hangi suçu oluşturur" ya da "hangisi doğrudur" | PAEM 9–10 üslubu; nitelendirme, şikâyet, şahsi cezasızlık |
| [150], [207], [267], [130] | — | Ş | "5237 sayılı TCK'ya göre … yanlıştır"; önermeler madde cümlesi | önerme |

**Çıkarım.**
- Resmî soruların yarısı ceza miktarıdır. Bu turda ceza miktarı yuva olmaz; kullanıcı ölçütü "ezber değil muhakeme"dir.
- Kalan yarı üç kalıptır: **kısa vakada suçun adı**, **madde cümlelerinden "yanlıştır"**, **şikâyet ve şahsi sebep**. Yuvalar bu üç kalıba oturtuldu.
- PAEM yeni değişikliği soruyor ([94]: 7406; md 73: 7531; Kabahatler raporu [142]: 7499). 7571, 7589 ve 7593'ün getirdiği altı hüküm bankada hiç yok: p4.
- Vaka oranı bu derste öteki derslerden yüksektir (bankada %27). Parti başına iki vaka kabul edilebilir; `rapor-polis-mevzuati.md` §9'daki %10 tavanı bu kapsamda %30'a çıkarılabilir (orkestratör kararı).

## §2 Bankada ölçülenler (yuva düşünülen maddeler; yeniden sorulmaz)

| Hüküm | Bankadaki soru ve açısı | Sızıntı ve karar |
|---|---|---|
| md 83 | etiketli 0; md 98 vakalarında ve etiketsiz bir vakada "ihmali davranışla kasten öldürme" yanlış şık | 83/2'nin iki kaynağı ölçülmemiş; öğretiye (garantörlük) kaydığı için **yuva açılmadı** |
| md 86/2–3 | 3 vaka: basit yaralama şikâyete bağlı; iki kişinin birlikte tokadı resen değil | şikâyet rejimi dolu; sorulmaz |
| md 109 | 6: nitelikli hâller, kesintisiz suç, içtima | dolu. **md 110 hiç yok.** |
| md 116 | 3; E şıkkı 142/4'ü doğru önerme olarak basıyor (hırsızlık amacıyla girişte şikâyet aranmaz) | 142/4 sorulmaz |
| md 119, 120 | 4 + 3 | tükendi |
| md 123, 123/A | 2 + 1 (öncüllü: 123 ayrıca uygulanmaz; tedbir kararı artırır; şikâyete bağlı) | 123/A/2-a ve b açık; düşük (yedek) |
| md 125, 129, 130, 131 | 5 + 5 + 3 + 1 | dolu. 126, 127/1 2–3. cümle, 128 açık; kolluk değeri düşük (yedek) |
| md 132–135 | 2 + 4 + 3 + 3; [134] IV "şikâyete bağlıdır" doğru öncül | 139'un istisnası açık; biçimi [131]'in kopyası olur (yedek) |
| md 141–143 | 10 + 2 + 1 (nitelendirme; hayvan bendi; gece) | 142 listeleri ezber; sorulmaz |
| md 144, 159 | [159] E: "alacağı tahsil amacıyla" nitelikli hâl değildir | 144 ve 159'un içeriği sızmış; sorulmaz |
| md 146 | 0; [131] E ve [163] D yalnız adını anıyor ([131] şikâyete bağlı olduğunu basıyor) | ikinci cümle (istisna) açık: p3 #3 |
| md 147 | 3 | tükendi |
| md 150 | 1 "yanlıştır": 150/1 ve 150/2 doğru önerme | sorulmaz |
| md 151, 152 | 151: 1 (şahsi cezasızlık vakası); **152: 0**; [119] "nüfuz kötüye kullanma mala zarar vermede nitelikli hâl değildir" | p3 #2 |
| md 155 | 4 vaka (suçun adı) | 155/3 (7571) açık: p4 #4 |
| md 158 | 1 (bölüm adı); 158/1 bentleri [159]'da şık | 158/4 (7589) açık: p4 #5 |
| md 163, 168/5 | 2 + 1 | dolu |
| md 165, 166 | **0** | p3 #1 |
| md 167 | 4 (167/1 a–c; evlilik sonradan) | 167/2 açık; 167/1'in aynası (yazılmaz) |
| md 168/1–3 | 2 ([150] ve "yarısına kadar") | 168/4 açık; düşük |
| md 170 | 4 (seçimlik hareket listeleri; somut tehlike) | 7571 ekleri açık: p4 #2 |
| md 179, 180 | 2 vaka + 2 | dolu |
| md 191, 192 | 4 + 2 (192/1; 192/4 ilk cümle) | 192/4 son cümle açık: yedek |
| md 203, 205, 208 | 0 | 203: p5 #4; 205: iki doğru riski (§6) |
| md 204, 206, 207, 209, 210, 212 | 6 + 1 + 2 + 1 + 1 + 1 | dolu |
| md 213–218 | 9; 214/3 ve 218 ölçülmüş | sorulmaz |
| md 220, 221 | 4 + etiketsiz 1; 221: "yanlıştır" dört fıkrayı basıyor | 220/5 ilk cümle (7571) açık: yedek |
| md 223, 225–234 | **0** ([97] II öncülü 233/2'yi "terk suçu değildir" diye dolaylı ölçüyor) | p4 #1, #3; p5 #1–#3 |
| md 247–252, 254, 255, 257, 259 | 4 + 2 + 6 + 1 + 9 + 1 + 2 + 2 + 1 | dolu |
| md 256, 258, 260–262, 264, 266 | **0** ([75] ön ödeme sorusu 264'ün cezasını basıyor) | p1 #1, #3, #6; p2 #5 |
| md 265 | 2 (265/2 ceza; 265/5 vaka) | 265/3–4 açık: p2 #4 |
| md 267, 270, 271 | 4 + 1 + 2 | 269 oran ezberi; 270 son cümle açık: yedek |
| md 268 | **0** | p2 #1 |
| md 272–275 | 2 + 2 + 0 + 1 | dolu |
| md 278, 280, 281, 283 | birer vaka (suçun adı); 281/1 son cümle "şahsi cezasızlık" olarak ölçülmüş | 278/4, 281/2–3, 283/2–3 açık |
| md 279, 284–286, 288–296 | **0** | p1 #2, #4, #5; p2 #2, #3; p5 #5 |
| md 297 | 1 (fikri içtima vakası) | 297/2–4 açık; ceza infaz işi (yazılmaz) |
| md 299–343 | 10 (izin şartı, yanlış önermeler) | nadir; yazılmaz |

**Banka kökü ve şık sızıntıları (yeni soru bunların verdiği cevaba dayanamaz):**
- [116] E → 142/4; [131] E → kullanma hırsızlığı şikâyete bağlı; [159] E → 159; [150] A–B → 150/1–2.
- [75] ön ödeme soruları → 264, 171, 116, 285 ve 278'in ceza aralıkları.
- [221] "yanlıştır" → 221/1–5. [220] "yanlıştır" D şıkkı → 220/5 ikinci cümle.
- [123/A] öncülleri → 123/A/2-c ve 123/A/3.
- [280] B şıkkı ve [217] E şıkkı → "kamu görevlisinin suçu bildirmemesi" ve "suçu bildirmeme" adları (içerik değil).
- [42] bileşik suç soruları → "cebir kullanarak hükümlü veya tutuklunun kaçmasını sağlama" (294/3'ün varlığı).
- CMK md 98 soruları (`5271-mevcut-sorular.txt`) → "yakalanmış iken kolluk görevlisinin elinden kaçan şüpheli" hakkında yakalama emri. p2 #2'nin sınır sorusudur.

## §3 Değer tablosu (yalnız aday maddeler)

### Kişilere karşı suçlar (md 81–140)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 83 | O | K | | | boş | öğreti (garantörlük); 83/2'de yalnız iki bent | yazılmaz |
| 88 | D | F | | | boş | 83'e atıf | yazılmaz |
| **110** | Y | Ş, A | ◆ | evet | boş | "pişmanlık → indirim" sezgisi sonucu verir; **zaman eşiğini vermez** | **p3 #4** |
| 123/A/2 | O | K | ◆ | | 2-c ve (3) dolu | liste; 2-c bankada | yedek |
| 126, 127, 128 | O | Ş | | | 127/1 ilk cümle ve 127/2 dolu | 128: sağduyu | yedek (128) |
| 137, 139 | O | İ | ◆ kısmen | | 134'ün şikâyete bağlılığı dolu | biçim [131]'in kopyası | yedek |

### Malvarlığına karşı suçlar (md 141–169)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 144, 150/1, 159 | Y | A | ◆ | | sızmış | — | sorulmaz |
| 145, 150/2, 249 | O | A | | | 150/2 dolu | kesir ezberi | yazılmaz |
| **146** | Y/O | İ | ◆ | evet | boş | ilk cümle sezgiyle bulunur; **istisna bulunmaz** | **p3 #3** |
| **152/1** | Y | K, V | ◆ | evet | boş | "kamu malı → ağır" sezgisi (a) bendini verir; (g) bendini vermez | **p3 #2** |
| 154 | D/O | K | | | boş | taşınmaz, köy malı | yazılmaz |
| **155/3** | O | F | ◆ | | boş | YENİ; "artırılır" varsayılanı | **p4 #4** |
| **158/4** | Y | Sn | ◆ | evet | boş | YENİ; "yardım eden az ceza alır" sezgisi kısmen verir | **p4 #5** |
| 158/3 | O | S | | | boş | "üç veya daha fazla" ✱ (188/5) | yazılmaz |
| **165 ↔ 166** | Y | A, V | ◆ | evet | boş | "çalıntı mal alan suç işler" sezgisi 165'i verir; **166'yı vermez** | **p3 #1** |
| 167/2 | O | Sn | ◆ | | 167/1 dolu (4) | ayna | yazılmaz |
| 168/4 | O | Ş | | | boş | sağduyu | yazılmaz |

### Topluma karşı suçlar (md 170–246)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| **170/1 son cümle, 170/2** | Y | K, F | ◆ | evet | boş | YENİ; "kurusıkı silah sayılmaz" sezgisi yanlışa götürür (lehte) | **p4 #2** |
| 183 | D | K | | | boş | Kabahatler md 36 ile karışır ⚑ | yazılmaz |
| 192/2, 192/3 | O | Ş | ◆ | | 192/1, 192/4 dolu | "haber alınmadan önce" eşiği 192/1 sorusunda | yazılmaz |
| 192/4 son cümle | O | İ | ◆ | evet | boş | sağduyu kısmen verir | yedek (p5) |
| **203** | O | K, V | ◆ | evet | boş | suçun adı vakadan sezilir; ikinci seçimlik hareket sezilmez | **p5 #4** |
| 205, 208 | O | A | ◆ | | boş | 281 ile iki doğru riski | yazılmaz |
| 211 | D/O | F | | | [207] C şıkkı basıyor | — | sorulmaz |
| 220/5 ilk cümle | O | F | ◆ | | boş | YENİ; "çocuk varsa artar" sezgisi; kimin cezası sorusu sezilmez | yedek (p4) |
| **223/5** (↔ 223/1–3) | Y | İ | ◆ | evet | boş | YENİ; "yasal gösteride suç olmaz" sezgisi istisnayı verir; **kapsamını vermez** | **p4 #1** |
| 225 | O | K | ◆ | | boş | iki fiil; sağduyu | yazılmaz |
| **228** (1, 2, 6) | Y | A, K | ◆ | evet | boş | "kumar suçtur" sezgisi oynayanı da fail sayar: yanlışa götürür (lehte) | **p5 #1** |
| **229** | Y | A, F | ◆ | evet | boş | "dilenmek suçtur" sezgisi yanlış; 229/2 sezgiye aykırı değil | **p5 #2** |
| 232 | O | K | ◆ | | boş | kapsamı gerekçede ⚑ | yazılmaz |
| **233/4** | Y/O | Ş, İ | ◆ | evet | boş | YENİ; "ve" bağlacı iki okumalı | **p4 #3** (riskli) |
| 233/2 | O | K | | | [97] dolaylı | — | sorulmaz |
| **234** (1–3) | Y/O | A, V | ◆ | evet | boş | "çocuk kaçırma → hürriyetten yoksun kılma" sezgisi yanlışa götürür (lehte) | **p5 #3** |
| 243–245/A | O | K | | | 7 | öğreti ağırlıklı | yazılmaz |

### Kamu idaresine ve adliyeye karşı suçlar (md 247–298)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| **256** | **Y** | Sn | ◆ | evet | boş | varsayılan ("görevi kötüye kullanma") YANLIŞ şıktır (lehte) | **p1 #1** |
| **258/2** | O/Y | İ | ◆ | evet | boş | "sıfat bitti, suç olmaz" sezgisi yanlışa götürür (lehte) | **p1 #6** |
| 260/1 son cümle | O | S | | | boş | "üçten fazla" ✱ (296/1); kolluk değeri düşük | yazılmaz |
| 261, 262 | D/O | K | | | boş | nadir | yazılmaz |
| **264** | O | Ş | ◆ | | boş (cezası [75]'te) | iki unsur; sağduyu kısmen | **p2 #5** |
| **265/3–4** | Y | K | ◆ | | boş | liste; 106/2 ve 119/1 listeleriyle karışır (lehte) | **p2 #4** |
| **266** | Y | Ş, İ | ◆ | evet | boş | "kamu görevlisi → artar" sezgisi kuralı verir; **istisnayı vermez** | **p1 #3** |
| **268** | **Y** | Sn, V | ◆ | evet | boş | "sahte kimlik → sahtecilik" ve "yalan beyan" sezgileri yanlışa götürür (lehte) | **p2 #1** |
| 269 | O | S | | | 269/3-c dolu | kesir merdiveni | yazılmaz |
| 270 son cümle | O | İ | ◆ | evet | boş | "akraba → ceza yok" sezgisi kısmen yanlış (lehte) | yedek (p2) |
| 274 | O | Ş | | | [273] öncülü kısmen | kesir | yazılmaz |
| 278/4 | O | İ | | | boş | ikinci cümle (önleme yükümlülüğü) öğretiye açılır | yazılmaz |
| **279** | **Y** | F, A | ◆ | evet | boş | "polis bildirmezse ağır" sezgisi 279/2'yi verir; üç bildirmeme suçunun ayrımı sezilmez | **p1 #2** |
| 281/2–3 | O | F | ◆ | | 281/1 dolu | "kamu görevlisi → artar" | yazılmaz |
| **283/3** | Y | İ, V | ◆ | evet | boş | akraba kısmı sezilir; **akraba olmayan kişi sezilmez** | **p2 #3** |
| 284 | O | K | ◆ | | boş | 283/3'ün akraba hükmüyle ayna | yedek |
| **285/5** (↔ 285/1, 285/6) | Y | K, A | ◆ | evet | boş | "haber yapmak serbesttir" sezgisi yanlışa götürür (lehte) | **p1 #5** |
| 286 | O | K | ◆ | | boş | tek cümle; sağduyu | yazılmaz |
| 289/4 | O | K | ◆ | | boş | 247/3 ile iki doğru riski | yazılmaz |
| 290/2 | O | Sn | | evet | boş | "kendi malını alan suç işlemez" sezgisi yanlış (lehte); kolluk değeri düşük | yedek |
| **292/1 (↔ 294/1, 292/5)** | Y | A | ◆ | evet | boş | "kaçan herkes suç işler" sezgisi yanlışa götürür (lehte) | **p2 #2** |
| 293 | O | S | | | boş | "altı ay" eşiği; kesir merdiveni | yazılmaz |
| **294/6** | Y | İ, A | ◆ | evet | boş | "akraba → ceza yok" sezgisi YANLIŞ şıktır (lehte) | **p5 #5** |
| **295/2–3 (↔ 294/8, 295/1)** | Y | A | ◆ | evet | boş | varsayılan ("görevi kötüye kullanma") 295/1'dir; kökteki koşul onu eler | **p1 #4** |
| 296, 297, 298 | D/O | K | | | 297: 1 | ceza infaz kurumu işi | yazılmaz |

Devlete karşı suçlar (md 299–343), uluslararası suçlar (76–80), çevre (181–184), kamu sağlığı (185–196 içinde 185–187, 193–196), parada ve mühürde sahtecilik (197–202), ekonomi (235–242): **aday yok** (nadir suç tipi ya da ceza ve liste ezberi).

## §4 Değer tabloları (üretici ve mevzuat gözcüsü için)

**Yakın akraba hükümleri (adliyeye karşı suçlar)**

| Suç | Kim | Sonuç | Bankada |
|---|---|---|---|
| 270 suç üstlenme | üstsoy, altsoy, eş veya kardeşi cezadan kurtarmak amacıyla | cezanın dörtte üçü indirilebilir ya da tamamen kaldırılabilir (takdir) | boş |
| 273/1 yalan tanıklık | kendisi ve aynı yakınlar; çekinme hakkı hatırlatılmadan | indirim ya da ceza vermekten vazgeçme (takdir) | dolu |
| 278/4 suçu bildirmeme | tanıklıktan çekinebilecek kişiler | cezaya hükmolunmaz | boş |
| 281/1 son cümle | kendi suçunun delili | ceza verilmez | dolu |
| **283/3 suçluyu kayırma** | üstsoy, altsoy, eş, kardeş **veya diğer suç ortağı** | cezaya hükmolunmaz | boş |
| 284/4 yer ve delil bildirmeme | üstsoy, altsoy, eş veya kardeş | cezaya hükmolunmaz | boş |
| **294/6 kaçmaya imkân sağlama** | üstsoy, altsoy, eş veya kardeş | **ceza verilir**; üçte biri oranında indirilir | boş |
| 167/1–2 (malvarlığı) | eş, üstsoy–altsoy, aynı konuttaki kardeş… | cezaya hükmolunmaz / şikâyet üzerine yarı indirim | 167/1 dolu |

Varsayılan: "yakın akrabaya ceza verilmez". Varsayılanı kıran iki hüküm: 294/6 (ceza var) ve 270 (takdir). Varsayılanı genişleten hüküm: 283/3 (suç ortağı).

**Etkin pişmanlıkta zaman eşiği**

| Hüküm | Eşik | Sonuç | Bankada |
|---|---|---|---|
| **110** | soruşturmaya başlanmadan önce; mağdurun şahsına zarar vermeden; kendiliğinden; güvenli bir yerde serbest bırakma | üçte ikisine kadar indirim | boş |
| 168/1–2 | kovuşturma başlamadan önce / hükümden önce | indirim | dolu |
| 168/5 | soruşturma tamamlanmadan önce | kamu davası açılmaz | dolu |
| 192/1–2, 254 | resmî makamlarca haber alınmadan / öğrenilmeden önce | cezaya hükmolunmaz | dolu |
| 221/1 | soruşturmaya başlanmadan ve amaç suç işlenmeden önce | cezaya hükmolunmaz | dolu |
| 248 | soruşturma başlamadan / kovuşturma başlamadan / hükümden önce | indirim | dolu |
| 269, 274 | basamaklı | indirim merdiveni | kısmen |
| 289/2 | kovuşturma başlamadan önce | beşte dördü indirilir | boş |
| 293 | kendiliğinden teslim; altı ayı geçerse indirim yok | indirim | boş |

110'un eşiği ("soruşturmaya başlanmadan önce") malvarlığı suçlarındaki eşikten ("kovuşturma başlamadan önce") farklıdır; komşu değer gerçek ve bankada ölçülmüş: en güçlü çeldirici.

**"Hangi suça ilişkin hükümler uygulanır" yollamaları**

| Hüküm | Yollama | Bankada |
|---|---|---|
| **256** | kasten yaralama | boş |
| **268** | iftira | boş |
| 290/2 | hırsızlık / yağma / dolandırıcılık / mala zarar verme | boş |
| 295/1 | görevi kötüye kullanma | boş |
| **295/3** | kaçmaya kasten imkân sağlama (294) | boş |
| 150/1 | tehdit veya kasten yaralama | dolu |
| 251/1 | işlenen suçun müşterek faili | dolu |
| 214/3 | azmettiren | dolu |
| 267/4 | hürriyetten yoksun kılma, dolaylı fail | [267] sorularında |

**"Görevli fail" artırımları**

| Hüküm | Koşul | Sonuç |
|---|---|---|
| 266 | görevi gereği elindeki araç ve gereci suçta kullanma; suçun tanımında kamu görevlisi sıfatı **esasen göz önünde bulundurulmamışsa** | üçte biri oranında artırım |
| 279/2 | adlî kolluk görevini yapan kişi | yarı oranında artırım |
| 281/2, 283/2, 284/3 | kamu görevlisi, göreviyle bağlantılı | yarı oranında artırım |
| 285/4 | kamu görevlisi, görevinin sağladığı kolaylık | yarısına kadar artırım |
| 294/5 | muhafaza veya nakille görevli | üçte biri oranında artırım |
| 297/3 | muhafazayla görevli | bir kat artırım |
| 137 | kamu görevlisi, yetkiyi kötüye kullanma | yarı oranında artırım |

Kesirler ✱ ve ezberdir; **hiçbir yuvada kesir ölçülmez**. Ölçülen: artırımın koşulu ya da kime uygulandığı.

**2025–2026 ekleri (bankada soru yok)**

| Hüküm | Kanun | İçerik |
|---|---|---|
| 155/3 | 7571 | güveni kötüye kullanmada konu motorlu kara, deniz veya hava taşıtı: bir kat artırım |
| 158/4 | 7589 | dolandırıcılığa iştirak, ödeme aracını ya da hesap bilgisini vermekle sınırlı: yarı oranında indirim |
| 170/1 son cümle | 7571 | ses ve gaz fişeği atabilen silahla ateş: suç oluşur, ayrı ve daha az ceza |
| 170/2 | 7571 | kişilerin toplu olarak bulundukları yerde: yarı oranında artırım |
| 220/5 ilk cümle | 7571 | örgüt faaliyetinde çocukların araç olarak kullanılması: **örgüt yöneticilerinin** cezası artar |
| 223 | 7571 | kara aracını engelleme ya da durdurma; başka yere götürme; deniz ve demiryolu; hava; (5) kanuna uygun toplantı ve gösteri yürüyüşünde **yalnız (1) ve (2)** suç oluşturmaz |
| 233/4 | 7593 | (1) ve (3)'teki ihmal nedeniyle çocuk sayılan suçları işlerse: şikâyet aranmaz, ceza yarısından iki katına kadar artar |

## §5 Ayırt etme malzemesi (üretici ve mevzuat gözcüsü için)

- **278 ↔ 279 ↔ 280: üç "bildirmeme"** ◆ [K→K]
  - 278: herkes; **işlenmekte olan** suç (ya da neticeleri hâlen sınırlandırılabilen suç).
  - 279: kamu görevlisi; **göreviyle bağlantılı olarak öğrenme**; kamu adına soruşturma ve kovuşturmayı gerektiren suç; ihmal ya da gecikme; adlî kolluk görevini yapan için artırım.
  - 280: sağlık mesleği mensubu; görevini yaparken **belirti**.
  - Bankada 278 ve 280 birer vakayla ölçüldü; 279 yalnız şık adı.
- **292 ↔ 294 ↔ 295: kaçan, kaçıran, göz yuman** ◆ [K→K]
  - 292/1'in faili "tutuklu veya hükümlü"dür; 292/5 kurum dışında çalıştırılan hükümlüyü ve adlî para cezasından çevrilmiş hapsi ekler. Gözaltına alınan kişi 292'de sayılmaz.
  - 294/1 "gözaltına alınanın veya tutuklunun", 294/2 "hükümlünün" kaçmasını sağlayanı cezalandırır.
  - 294/8: görevlinin dikkat ve özen yükümlülüğüne aykırılığından yararlanılarak kaçma (görevlinin cezası).
  - 295/1: görevin gereklerine aykırılık → görevi kötüye kullanma hükümleri; 295/2: geçici uzaklaşmaya izin; 295/3: kişi bu fırsatla kaçarsa kaçmaya **kasten** imkân sağlama hükümleri.
  - Sınır: CMK md 98 (kolluğun elinden kaçan şüpheli hakkında yakalama emri) bankada üç kez; yeni soru yakalama emrini ölçmez.
- **256 ↔ 94, 96, 257, md 27** ◆: 256 yalnız yollamadır (kasten yaralama). İşkence, eziyet ve görevi kötüye kullanma ayrı suç tipleridir. md 27 (sınırın aşılması) ile ilişkisi öğretidedir ⚑; şık olmaz.
- **268 ↔ 206 ↔ 204 ↔ 270 ↔ Kabahatler md 40** ◆ [K→K]: 268'in üç unsuru kökte olmalı: (i) işlediği bir suç var; (ii) amaç kendisi hakkında soruşturma ve kovuşturmayı engellemek; (iii) **başkasına ait** kimlik ya da kimlik bilgisi. Biri eksikse nitelendirme tartışmalıdır ⚑.
- **165 ↔ 166** ◆ [K→K]: 165 suçtan elde edilen eşyayı (iştirak etmeksizin) satan, devreden, satın alan, kabul eden. 166 hukuki ilişkiyle edindiği eşyanın suçtan geldiğini **sonradan öğrenip** vakit geçirmeksizin bildirmeyen. Ayrım "öğrenme anı"dır.
- **146 iki cümle** [K→K]: geçici kullanıp iade etmek üzere alma → şikâyet üzerine, indirim; mal **suç işlemek için kullanılmışsa** hüküm uygulanmaz.
- **151 ↔ 152** ◆: 151 şikâyet üzerine; 152/1 yedi bent. (g) bendi: **sona ermiş olsa bile**, görevinden ötürü öç almak amacıyla bir kamu görevlisinin zararına. 152'de "kamu görevinin sağladığı nüfuz" bendi yok (bankada ölçülmüş).
- **265/3–4 ↔ 106/2 ↔ 119/1 ↔ 149/1** ◆: dört listede ortak öğeler (silah; tanınmayacak hâle koyma; birden fazla kişi; örgütün korkutucu gücü). 106/2-b ve 119/1-b'deki "imzasız mektupla veya özel işaretlerle" 265'te yok. 119/1-e "kamu görevinin sağladığı nüfuz" 265'te yok. 265/2 "yargı görevi yapan kişilere karşı" yalnız 265'te.
- **285/1 ↔ 285/5 ↔ 285/6 ↔ 286** ◆: (1) soruşturmanın gizliliğini **alenen** ihlal, iki koşuldan biriyle; (5) soruşturma **ve kovuşturma** evresinde kişilerin suçlu olarak algılanmasına yol açacak şekilde görüntü yayını; (6) haber verme sınırları aşılmaksızın haber suç değildir; 286 işlemler sırasındaki ses ve görüntüyü yetkisiz kayda alma ya da nakletme.
- **228 ↔ Kabahatler md 34** ◆: TCK yalnız **yer ve imkân sağlayanı** cezalandırır; kumar tanımı 228/6'da (kazanç amacı; kâr ve zarar talihe bağlı). Oynayan hakkındaki kabahat 5326'dadır ⚑ bu kanun yönünden (5326 bankasında beş kez ölçülmüş; yeni soruda değerle yazılmaz).
- **229 ↔ Kabahatler md 33** ◆: TCK çocukları ya da kendini idare edemeyecek kişileri **dilencilikte araç olarak kullananı** cezalandırır; 229/2 üçüncü derece dâhil kan veya kayın hısmı ya da eş için artırım; 229/3 örgüt.
- **234 ↔ 109** ◆: 234/1 faili velayeti elinden alınmış ana ya da baba veya üçüncü derece dâhil kan hısmıdır; çocuk on altı yaşını bitirmemiştir; cebir ve tehdit yoktur. 234/2 cebir, tehdit ya da on iki yaş. 234/3 evi terk eden çocuğu, rızasıyla da olsa, haber vermeden yanında tutma: şikâyet üzerine.
- **203 ↔ 202 ↔ 290 ↔ Kabahatler md 32**: 203'ün iki hareketi var: mührü kaldırma; **konuluş amacına aykırı hareket** (mühür yerinde dururken de işlenir).
- **258/1 ↔ 258/2**: sıfat sona erdikten sonra da aynı ceza. 285, 136, 239, 329–330 ile vaka çakışır; vaka kurulmaz, kural sorulur.
- **266**: genel artırım; koşulu suçun tanımında kamu görevlisi sıfatının esasen gözetilmemiş olması. Zimmet, irtikâp, haksız arama gibi özgü suçlarda uygulanmaz (metnin karşıt okuması; tek adım).

**Bilmeyen adayın sezgiyle bulacağı hükümler (tek başına soru olmaz):** 110'un sonucu; 126; 128; 143; 145; 147; 153; 168/4; 192/4 ilk cümle; 225; 229/3; 232; 264/1'in "yetkisi olmaksızın" unsuru; 281/2; 283/2; 284/3; 286; 291; 296.

## §6 Kaçınılacaklar (BAĞLAYICI)

- **Ceza miktarı:** yıl, ay, gün, alt sınır, üst sınır, "hangisinin cezası daha ağır". Doğru şıkta, çeldiricide, vakada ve açıklamada yok. 7550, 7571 ve 7593 ile değişen aralıkların eski değerleri de yazılmaz.
- **Kesir merdivenleri:** 110, 168, 248, 269, 274, 289/2, 293, 294/3–6 oranları ölçülen unsur olmaz. Nitel sonuç ("cezaya hükmolunmaz", "indirilir", "artırılır", "ayrıca ceza verilir") ölçülebilir.
- **İptal edilen fıkralar:** 220/6, 314/3 (ve 230/5–6, 267/7). Soru, şık ve açıklamada hiçbir biçimde anılmaz. "Örgüt adına suç işleyen" ve "örgüt üyesi olmamakla birlikte" kalıpları 220 ve 314 bağlamında yazılmaz (221/4'te geçer; o da sorulmaz).
- **Öğreti sınıflandırmaları** (bankanın büyük katmanı): seçimlik ya da bağlı hareketli, özgü suç, somut ya da soyut tehlike suçu, kesintisiz suç, karma hukuksal konu, "hangi kastla işlenir", teşebbüse elverişlilik, iştirak biçimi, "hukuka uygunluk nedeni olur mu". Yeni soru bunları ölçmez, şık yapmaz.
- **İçtima tartışmaları:** hırsızlık + konut dokunulmazlığı, 212, 142/4, 297/1 son cümle, 277/2, "bileşik suç mu gerçek içtima mı". Vakada birden çok suçu sayan şık ("X ve Y'den sorumludur") yazılmaz; ölçülen tek hükümdür.
- **İki doğru riski taşıyan nitelendirmeler** ⚑:
  - 205 ↔ 281 (gerçek resmî belge aynı zamanda delilse);
  - 289/4 ↔ 247/3 ↔ 257 (el konulan eşyayı kullanan kamu görevlisi);
  - 258 ↔ 285 ↔ 136 ↔ 239 (açıklanan bilginin niteliği);
  - 268 ↔ 206 ↔ Kabahatler md 40 (suç işlememiş kişinin yanlış kimlik vermesi);
  - 256 ↔ md 27 ↔ 94 (aşırı kuvvetin kastı ve amacı);
  - 232 ↔ 96 ↔ 86 (kötü muamelenin kapsamı gerekçede);
  - 83 ↔ 98 (yükümlülüğün kaynağı);
  - 257 ↔ her özel görev suçu ("kanunda ayrıca suç olarak tanımlanan hâller dışında").
- **279/1'de "kamu adına soruşturma ve kovuşturmayı gerektiren suç"**: şikâyete bağlı suçların kapsam dışı olduğu sonucu metinde açık yazmaz ⚑. Vaka resen soruşturulan bir suçla kurulur; şikâyete bağlı suç olgusu kullanılmaz.
- **233/4'te "kasten öldürme … ve neticesi sebebiyle ağırlaşmış yaralama"**: bağlaç iki okumalı. Soru iki suçtan birinin yeterli olup olmadığına dayanmaz; kök sayılan suçları kanundaki sözle birlikte anar ya da yuva boş kalır.
- **Başka kanuna dayanan çapraz soru** ⚑: Kabahatler md 33, 34, 36, 40, 43; 6136 ve 5729 (ses ve gaz fişeği atabilen silahlar); 2911 (yol kesme, toplantının kanuna uygunluğu); 5395; 6284 (tedbir kararı); 5275 (ceza infaz); CMK md 98, 157, 253. Kök ve açıklama yalnız TCK lafzına dayanır; öbür kanunun kuralı değerle yazılmaz.
- **Uzlaştırma, ön ödeme, zamanaşımı, şikâyet süresi:** genel hükümler ve CMK analistlerinin alanı.
- **Bankada dolu kümeler:** md 81–87, 94–96, 102–106, 109, 116, 119, 120, 125, 129–131, 141, 147–149, 155 (nitelendirme), 157, 163, 167/1, 168/1–3, 168/5, 170 (liste), 179, 191, 192/1, 204, 217/A, 220/1–4, 221, 247, 248, 250, 252, 254, 267, 271–273.
- **Sızmış hükümler:** 142/4, 144, 146 ilk cümlesinin şikâyet unsuru, 150/1–2, 159, 211, 214/3, 281/1 son cümle.
- **Liste ezberi:** 142/1–2, 158/1, 188/4, 77, 80, 152/2, 297/2 bentleri "sayılmamıştır" sorusu olmaz. İstisna: 265/3–4 (kolluk değeri; komşu listelerle gerçek çeldirici) ve 152/1 (tek bent, koşul → kural).
- **Nadir suç tipleri:** md 76–80, 90–93, 99–101, 111–115, 117–118, 121–122, 153–154, 161–164, 172–178, 181–187, 193–202, 219, 224, 226–227 (uzun ve tartışmalı), 230–231, 235–246, 260–263, 276–277, 288, 296–343.
- **Eski organ ve mülga:** md 345 "Bakanlar Kurulu", 222, 263, 141/2, 151/2, 257/3.
- **Sağduyuyla çözülen:** §5 sonundaki liste.
- **Biçim:** "hangisi doğrudur" kökü (bankada 30); öncüllü soru (bankada 31; bu kapsamda en çok bir tane); eşleştirme; adlı kişilerle uzun hikâye; "TCK m. 157'de …" gibi madde numaralı kök.

## §7 Parti önerisi

Beş parti, 26 yuva. Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır. **Yuva satırlarında cevap yazılmamıştır;** "ölçülen" sütunu hükmün yerini ve açısını verir.

### `5237o-p1` görevli fail: kamu görevlisinin işleyebildiği suçlar (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi / ölçülen | Zorluk | Çeldirici kaynağı (metinden) | Neden boş | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 256 | Sn [K→K]. Koşul kökte: zor kullanma yetkisine sahip kamu görevlisi, görevini yaptığı sırada, görevin gerektirdiği ölçünün dışında kuvvet kullanmıştır. Sorulan: uygulanacak suç hükümleri. Vaka değil, doğrudan soru. | orta | md 94 (işkence), md 96 (eziyet), md 257 (görevi kötüye kullanma), md 108 (cebir), md 120 (haksız arama) | etiketli 0; anahtar sözcük taraması 0 | md 27 (sınırın aşılması) şık olmaz ⚑. Kökte amaç, aşağılama, sistematiklik gibi 94 ya da 96'ya kaydıran olgu yazılmaz. Şıklar yalnız suç adıdır. |
| 2 | ◆ md 279 (↔ 278, 280) | A [K→K]. Kısa vaka: bir kamu görevlisi, resen soruşturulan ve tamamlanmış bir suçun işlendiğini göreviyle bağlantılı olarak öğrenir ve bildirimde gecikir. Sorulan: oluşan suç. İkinci seçenek (tercih edilen yedek açı): 279/2'deki artırımın hangi görevi yapan kişi için öngörüldüğü. | orta/zor | md 278 (suçu bildirmeme), md 280, md 257/2 (ihmal suretiyle görevi kötüye kullanma), md 283 (suçluyu kayırma), md 284 | etiketli 0; ad yalnız [280]'in B şıkkında | 257/2 "kanunda ayrıca suç olarak tanımlanan hâller dışında" der; 279 özel hükümdür, kök bunu olgularla sabitler. Görevli sağlık mesleği mensubu olmaz (280). Suç şikâyete bağlı olmaz (§6). İki açı birlikte yazılmaz. |
| 3 | ◆ md 266 | Ş, İ [K→K]. Sorulan: görevi gereği elinde bulunan araç ve gereci suçta kullanan kamu görevlisi hakkındaki artırımın **uygulanma koşulu** (ya da uygulanmadığı hâl). Soyut kök; suç adıyla vaka kurulmaz. | zor | 281/2, 283/2, 284/3 ("göreviyle bağlantılı olarak"), 285/4 ("görevinin sağladığı kolaylık"), 137/1-a ("yetki kötüye kullanılmak suretiyle"), 264/2 ("elbisenin sağlayacağı kolaylık") | etiketli 0; "araç ve gereç" taraması 0 | Belirli bir suça uygulanıp uygulanmadığı tartışmalı olabilir (86/3-d, 109/3-d nüfuz bentleri) ⚑: örnek suç verilmez. Kesir şıkta yer almaz. |
| 4 | ◆ md 295/2–3 (↔ 294/8, 295/1) | A [K→K]. Koşul kökte: gözaltına alınan kişinin nakliyle görevli kişi, görevinin gereklerine aykırı olarak onun bulunduğu yerden geçici bir süre uzaklaşmasına izin vermiş, kişi bu fırsattan yararlanarak kaçmıştır. Sorulan: görevli hakkında uygulanacak hükümler. | zor | 295/1 (görevi kötüye kullanma), 294/8 (dikkat ve özen yükümlülüğüne aykırılık), 292 (kaçma), 283/2 (suçluyu kayırma) | md 292–295 etiketli 0 | Kökte "izin verme" ile "dikkatsizlik" karışmamalı. p2 #2 ile aynı madde kümesi: iki soru birbirinin cevabını vermez, ama açıklamalar öbürünün kuralını değeriyle yazmaz. |
| 5 | ◆ md 285/5 (↔ 285/1, 285/6, 286) | K, A. “Gizliliğin ihlali” tırnaklı başlığıyla olumsuz kök ya da [K→K]: soruşturma evresinde bir şüphelinin, suçlu olarak algılanmasına yol açacak şekilde görüntüsünün yayınlanması. Sorulan: fiilin hukuki durumu ya da maddeye ilişkin yanlış önerme. | orta/zor | 285/6 (haber verme sınırı), 285/1-a–b (iki koşul), 285/3 son cümle (aleniyet aranmayan hâl), 285/4, md 286, md 134 | etiketli 0; ad yalnız ön ödeme sorularında | Olumsuz kök seçilirse partinin tek olumsuz köküdür. "Haber verme sınırı"nın ne olduğu ⚑. CMK md 157 değerle yazılmaz. |
| 6 | ◆ md 258/2 | İ [K→K]. Koşul kökte: kişi, kamu görevlisi sıfatı sona erdikten sonra, görevi nedeniyle edindiği gizli kalması gereken belgeyi açıklamıştır. Sorulan: sonuç. | orta | "suç oluşmaz" (sezgi), md 239 (ticari sır; şikâyete bağlı), md 136, md 285, 258/1'in indirimli uygulanması (uydurma; en çok bir) | etiketli 0 | Belgenin niteliği kökte 258/1'in sözleriyle verilir; devlet sırrı, kişisel veri ya da soruşturma belgesi olmaz (§6). Kör çözümde "aynı ceza" kestirmesi çıkarsa RED beklenir. |

**Yedek:** 290/2 (resmen teslim olunan hacizli malı muhafızın elinden alan malik: uygulanacak hükümler); 281/3 (gizlenen delili hükümden önce teslim eden).

### `5237o-p2` adliyeye ve kamu idaresine karşı suçlar: sahada karşılaşılan (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi / ölçülen | Zorluk | Çeldirici kaynağı (metinden) | Neden boş | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 268 | Sn, V [K→K]. Kısa vaka (üç unsur kökte, §5): suç işleyen kişi, hakkında soruşturma yapılmasını engellemek amacıyla kolluğa başkasına ait kimlik bilgilerini verir. Sorulan: hangi suça ilişkin hükümlere göre cezalandırılır. | orta/zor | md 206 (resmî belgenin düzenlenmesinde yalan beyan), md 204, md 270 (suç üstlenme), md 271 (suç uydurma), md 281 | etiketli 0; tarama 0 | En güçlü çeldirici 206'dır; kökteki amaç unsuru onu eler. Uydurma (kimseye ait olmayan) kimlik olgusu yazılmaz ⚑. |
| 2 | ◆ md 292/1, 292/5 (↔ 294/1) | A. Sorulan: “hükümlü veya tutuklunun kaçması” suçunun **failinin kapsamı** (kimin kaçması bu suçu oluşturur ya da oluşturmaz). Şıklar aynı karar uzayından: kişinin hukuki durumu. | zor | 292/5'in iki grubu, 294/1'in üç grubu, CMK'dan bilinen "yakalanan" (yalnız ad olarak) | md 292–294 etiketli 0 | Olumsuz sonuç metnin sayımından çıkar (292/1 ve başlık); açıklama yalnız bunu yazar. 294 ile birlikte sorulursa bileşik şıkta ızgara kuralı. p1 #4 ile açıklama teması. |
| 3 | ◆ md 283/3 | İ, V [K→K]. Sorulan: suçluyu kayırma suçunda cezaya hükmolunmayan kişiler; ölçülen unsur **yakın akrabalar dışında sayılan kişi**. Kısa vaka ya da "aşağıdakilerden hangisi hakkında cezaya hükmolunmaz". | zor | 283/2 (kamu görevlisi: artırım), 294/6, 270, 273/1, 278/4 (tanıklıktan çekinebilecekler), 167/1-c ("aynı konutta yaşayan kardeş") | [283] yalnız suçun adını ölçtü | "Akrabaya ceza yok" sezgisi doğruya götürür: doğru şık akraba olmamalı. Şıklarda birden çok akraba türü yer alırsa iki doğru olur; akraba şıkkı yazılmaz ya da en çok biri yanlış kurulur (ör. derece dışı hısım). p5 #5 ile aynı partide yazılmaz. |
| 4 | ◆ md 265/3–4 (↔ 265/2) | K. Olumsuz kök: görevi yaptırmamak için direnme suçunda cezayı artıran hâllerden biri değildir. Doğru önermeler 265/2–4'ün öğeleri. | orta | Yanlış öğe komşu listeden: 106/2-b ya da 119/1-b'nin 265'te bulunmayan öğesi; 119/1-e; 116/4 (gece vakti) | [265] iki soru başka unsur ölçtü | Liste sorusu; değeri kolluk bağından gelir. Partinin tek olumsuz kökü. Bankada aynı kalıpta üç soru var (106, 119, 149): şık dizilişi onlardan kopyalanmaz. Kesir yazılmaz. |
| 5 | ◆ md 264/1 | Ş. Boşluk doldurma (iki boşluk) ya da doğrudan: resmî elbiseyi yetkisi olmaksızın giyme fiilinin suç oluşturması için aranan iki nitelik. | orta | 264/2 ("kolaylık ve olanaklardan yararlanarak"), 142/2-f ("resmî sıfat takınarak"), 262 ("kanun ve nizamlara aykırı olarak"), 158/1-l ("kendisini kamu görevlisi olarak tanıtması") | etiketli 0; cezası [75]'te | Değer O. Boşluklu soruda 2×2 ızgara kuralı. Sağduyu bir boşluğu verir; ikisi birlikte vermez. |

**Yedek:** 270 son cümle (yakınını kurtarmak için suç üstlenme: sonucun niteliği; p2 #3 ve p5 #5 ile ayna, üçünden en çok ikisi yazılır); 284/1–2 (iki fiil; düşük).

### `5237o-p3` malvarlığı ve hürriyet: yan hükümler (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi / ölçülen | Zorluk | Çeldirici kaynağı (metinden) | Neden boş | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 166 (↔ 165) | A, V [K→K]. Kısa vaka: ikinci el eşya satın alan kişi, eşyanın bir suçtan elde edildiğini **sonradan** öğrenir ve yetkili makamlara bildirmez. Sorulan: oluşan suç. | zor | md 165, md 278 (suçu bildirmeme), md 283, md 281, md 160 | md 165 ve 166 etiketli 0; "suç eşyası", "çalıntı" taraması 0 | Öğrenme anı kökte açık olmalı; "bilerek satın aldı" izlenimi 165'i de doğru yapar. 165 doğru şıklı ayna soru aynı partide yazılmaz. |
| 2 | ◆ md 152/1 (g bendi; ↔ 151) | K [K→K]. Koşul kökte: fail, **görevinden ayrılmış** bir kamu görevlisinin malına, görevinden ötürü öç almak amacıyla zarar vermiştir. Sorulan: fiilin hukuki durumu (temel şekil mi, nitelikli hâl mi; şikâyet). | orta/zor | md 151 (şikâyet üzerine), md 265, md 125/3-a, 152/1-a (kamu malı), md 106 | md 152 etiketli 0 | Şikâyet aranmaması 152'de açık yazmaz; "şikâyet üzerine" kaydının yokluğundan çıkar. Doğru şık şikâyete değil **nitelikli hâle** dayanmalı; şikâyet ölçülen unsur olmaz. |
| 3 | ◆ md 146 ikinci cümle | İ [K→K]. Koşul kökte: mal, geçici bir süre kullanılıp iade edilmek üzere alınmış ve **bir suçun işlenmesinde kullanılmıştır**. Sorulan: kullanma hırsızlığı hükmü yönünden sonuç. | orta | 146 ilk cümle, md 145 (değer azlığı), md 147 (zorunluluk), md 144, md 168 | etiketli 0; bankada yalnız ad | "Uygulanır / uygulanmaz" ters çifti kurulmaz; şıklar farklı hükümlerin sonuçlarıdır. Ceza aralığı yazılmaz. |
| 4 | ◆ md 110 | Ş, A. Sorulan: kişiyi hürriyetinden yoksun kılma suçunda etkin pişmanlığın **en geç hangi aşamaya kadar** gösterilebileceği. Şıklar muhakeme aşamalarıdır. | orta | 168/1 (kovuşturma başlamadan), 168/2 ve 248/2 (hükümden önce), 192/1 ve 254 (resmî makamlarca haber alınmadan), 274/3 (mahkûmiyet kesinleşmeden) | md 110 etiketli 0; "serbest bırak" taraması 0 | Komşu eşiklerin hepsi bankada ölçülmüş ve gerçek. Açıklama onları değeriyle yazmaz. Öbür koşullar (zarar vermeme, kendiliğinden, güvenli yer) kökte verilir, şıkta değişken olmaz. |
| 5 | md 139 | İ. Sorulan: özel hayata ve hayatın gizli alanına karşı suçlardan soruşturulması şikâyete bağlı **olmayan**. | orta | aynı bölümün suçları (132, 133, 134), md 123, md 116 | [134] IV yalnız 134'ü basıyor | Biçim [131]'in kopyasıdır; değer O. Tavan dolmazsa yazılır. |

**Yedek:** 123/A/2-b (mağdurun okul, iş yeri ya da konut değiştirmesine neden olma: nitelikli hâl); 128 (iddia ve savunma dokunulmazlığının iki koşulu).

### `5237o-p4` 2025–2026 değişiklikleri (tavan 5; önerilen 4) — YENİ

| # | Hüküm | Açı / kök tipi / ölçülen | Zorluk | Çeldirici kaynağı (metinden) | Neden boş | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 223/5 (↔ 223/1–3) | İ [K→K]. Koşul kökte: kanunda öngörülen şekil, şart ve usullere uygun düzenlenen bir toplantı ve gösteri yürüyüşü esnasında bir ulaşım aracının hareketi engellenmiştir. Sorulan: istisnanın **hangi araç türlerini kapsadığı** (ya da hangi araçta suçun yine oluştuğu). | zor | 223/1 (kara), 223/2 (deniz, demiryolu), 223/3 (hava), 223/1'in iki fiili (engelleme, başka yere götürme) | madde 25/12/2025'te yeniden yazıldı; bankada 0 | 2911 ve toplantının kanuna uygunluğu ⚑: koşul kökte hazır verilir. "Başka yere götürme"nin istisnaya girip girmediği (223/5 "fiiller" der) ölçülmez. |
| 2 | ◆ md 170/1 son cümle (↔ 170/2) | K, V [K→K]. Kısa vaka: kişilerde korku, kaygı veya panik yaratabilecek tarzda, ses ve gaz fişeği atabilen silahla ateş edilmiştir. Sorulan: fiilin TCK'daki karşılığı. | orta | md 213, md 106/2-a, md 171, md 183, "suç oluşturmaz" (sezgi; en çok bir) | 7571 eki; "ses ve gaz" taraması 0 | 5729, 6136 ve Kabahatler ⚑: kök "5237 sayılı TCK'ya göre" ile sınırlar. 170/2 (toplu yer) aynı soruda ikinci değişken olmaz. Ceza farkı yazılmaz. |
| 3 | ◆ md 233/4 | Ş, İ. Sorulan: aile hukukundan kaynaklanan yükümlülüğün ihlali suçunda **şikâyet aranmaması ve cezanın artması** sonucunu doğuran koşul. | zor | 233/1 (şikâyet üzerine), 233/2 (hamile eşi terk), 233/3 (ahlak, güvenlik ve sağlığı tehlikeye sokma), 234/3, 232/2 | 7593 eki (18/8/2026); bankada 0 | **"ve" bağlacı iki okumalı (§6).** Kök koşulu kanunun sözüyle verir, şıklar başka koşullardır. Mevzuat gözcüsü okuma riskini ayrıca değerlendirir; şüphe sürerse yuva boş kalır. |
| 4 | ◆ md 155/3 | F. Sorulan: suçun konusunun motorlu kara, deniz veya hava taşıtı olmasının **hangi suçta** cezayı artıran hâl olarak öngörüldüğü. | orta | md 142 (nitelikli hırsızlık), md 146, md 157–158, md 151–152, md 223 | 7571 eki; "motorlu" kanunda yalnız burada geçer | Değer O. "Araç → hırsızlık" sezgisi yanlışa götürür (lehte). Oran yazılmaz. |
| 5 | ◆ md 158/4 | Sn [K→K]. Koşul kökte: kişinin dolandırıcılık suçuna iştiraki, haksız menfaat amacıyla kendi banka hesabının kullanılmasını sağlayan bilgileri başkasına vermekle sınırlıdır. Sorulan: ceza yönünden sonuç (nitel). | orta/zor | 158/3 (üç veya daha fazla kişi; örgüt), 168/1 (etkin pişmanlık), 220/7 (yardım eden), 192/3, "cezaya hükmolunmaz" | 7589 eki (31/7/2026); bankada 0 | Genel hükümlerdeki yardım etme (md 39) şık olmaz ⚑ (iki indirim tartışması). Şıklar nitel sonuçtur; kesir en çok doğru şıkta ve bir çeldiricide. |

**Yedek:** 220/5 ilk cümle (çocukların araç olarak kullanılması hâlinde artırımın muhatabı; md 37/2 ve 38/2 şık olmaz ⚑); 170/2 (toplu yer; p4 #2 yazılmazsa); 191/2 son cümle (erteleme kararının bildirildiği yer).

### `5237o-p5` suç–kabahat sınırı, genel ahlak, aile (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi / ölçülen | Zorluk | Çeldirici kaynağı (metinden) | Neden boş | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 228/1, 228/6 | A, K. Sorulan: kumara ilişkin fiillerden **hangisinin** TCK'da suç olarak tanımlandığı (fail kim); ya da 228/6'daki tanımın iki unsuru (boşluk doldurma). | orta | 228/2 (çocuklar), 228/3 (bilişim), 228/4 (örgüt), 228/5 (tüzel kişi) | "kumar" taraması TCK bankasında 0 | Kabahatler md 34 bu soruda değerle yazılmaz ⚑ (5326 bankasında beş kez). "Oynayan" şıkkı yanlış şıktır; açıklama yalnız TCK'da tanımlanmadığını söyler. |
| 2 | ◆ md 229/1–2 | A, V [K→K]. Kısa vaka: bir kişi, küçük yaştaki yakınını dilencilikte araç olarak kullanmaktadır. Sorulan: TCK'ya göre durum (suçun varlığı ve yakınlığın etkisi). | orta | 229/3 (örgüt), md 232/2 (terbiye hakkının kötüye kullanılması), md 233/3, md 97 (terk), "yalnız idarî yaptırım" (sezgi) | "dilenci" taraması 0 | Kabahatler md 33 değerle yazılmaz. Yakınlık derecesi 229/2 kapsamında seçilir (üçüncü derece dâhil); sınırda derece kullanılmaz. Oran yazılmaz. |
| 3 | ◆ md 234/1–2 (↔ 109) | A, V [K→K]. Kısa vaka: velayet yetkisi elinden alınmış ana ya da baba, on altı yaşını bitirmemiş çocuğu, cebir ve tehdit kullanmadan, velayet sahibinin yanından alıp götürür. Sorulan: oluşan suç. | orta/zor | md 109 (ve 109/3-e, f), md 233/1, md 232, md 116 | md 234 etiketli 0 | Failin sıfatı ve yaş kökte açık olmalı. Velayeti **olan** ana ya da baba olgusu yazılmaz ⚑. 234/3 aynı partide ikinci soru olmaz (yedek). |
| 4 | ◆ md 203 | K, V [K→K]. Kısa vaka: yetkili makamın emriyle mühürlenen yerde, **mühür kaldırılmadan** mührün konuluş amacına aykırı davranılmıştır. Sorulan: oluşan suç. | orta | md 202 (mühürde sahtecilik), md 290/1, md 289, md 262, "suç oluşmaz; mühür yerinde" (sezgi) | "mühür" taraması yalnız md 13 listelerinde | Değer O. Kabahatler md 32 ⚑ şık olmaz. |
| 5 | ◆ md 294/6 (↔ 283/3, 284/4) | İ, A. Sorulan: adliyeye karşı suçlardan **hangisinde** failin üstsoy, altsoy, eş veya kardeş olması cezaya hükmolunmaması sonucunu **doğurmaz**. Şıklar suç adlarıdır. | zor | md 283, md 284, md 281, md 270, md 278 | md 294 etiketli 0 | Şıklardan en çok biri "cezasızlık yok" grubunda olmalı; 270 (takdir) ve 278/4 (tanıklıktan çekinebilecekler) şıkta yer alırsa iki doğru doğar: **270 ve 278 şık olmaz.** p2 #3 ile aynı partide yazılmaz; açıklama 283/3'ün "suç ortağı" unsurunu yazmaz. |

**Yedek:** 234/3 (evi terk eden çocuğu rızasıyla da olsa haber vermeden yanında tutma; şikâyet); 192/4 son cümle (tedavi için başvuran kullanıcı yönünden 279 ve 280'deki yükümlülük); 225 (iki fiil).

**Parti arası temas.**
- p1 #4, p2 #2 ve p5 #5 aynı madde kümesindedir (292–295); üçü de KABUL olursa açıklamalar birbirinin kuralını değeriyle yazmaz.
- p2 #3 ↔ p5 #5 ↔ yedek 270: "yakın akraba" ızgarası; ikiden fazlası yazılmaz.
- p1 #2 (279) ↔ p5 yedeği 192/4: ikisi birlikte yazılmaz.
- p3 #4 (110) çeldiricileri bankadaki etkin pişmanlık sorularının doğru değerleridir; açıklama onları yazmaz.

**Dışarıda (yuva açılmayan özel hükümler):** md 76–109, 111–122, 124–127, 129–138, 140–145, 147–151, 153–154, 156–164, 167–169, 171–191, 193–202, 204–222, 224–227, 230–232, 235–255, 257, 259–263, 267, 269, 271–278, 280–282, 286–291, 296–345; ayrıca 220/6 ve 314/3 kesin olarak.

## §8 Kanuna özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** Her yuva için `5237-mevcut-sorular.txt`'te hükmün anahtar sözcüğünü (madde etiketiyle değil, sözcükle) ara; 116 soru etiketsizdir. Kök ya da şık cevabı yazıyorsa yuva boş kalır.
2. **Ceza miktarı yok.** Yıl, ay, gün, alt ve üst sınır hiçbir yerde yazılmaz. Nitel sonuç yazılır. Kesir yalnız kaçınılmazsa ve aynı soruda en çok iki şıkta.
3. **Dayanak yalnız madde lafzı.** Suç tipi sınıflandırması, kast türü, teşebbüs, iştirak, içtima, "özel norm – genel norm" gerekçesi açıklamaya girmez. Açıklama "md … şöyle der" ile kurulur.
4. **Vaka.** Parti başına en çok iki; 1–2 cümle, ≤250 krkt; unvan ya da rol ("bir polis memuru", "ikinci el eşya satan kişi"), ad ve harf yok. Hükmün bütün unsurları kökte; nitelendirmeyi tartışmalı kılan olgu (amaç, alenilik, sıfat) eksik bırakılmaz.
5. **Tek suç, tek hüküm.** "X ve Y'den sorumludur" biçimli bileşik şık yazılmaz. Şıklar suç adı ya da hüküm sonucudur, medyan ≤5 sözcük.
6. **Kök.** "5237 sayılı TCK'ya göre," ile açılır (kısa ad; kullanıcı tercihi); madde numarası yazılmaz. "Hangisi doğrudur" kökü yok. Olumsuz kök parti başına en çok bir, beş partide toplam en çok dört (adaylar: p1 #5, p2 #4, p3 #5, p5 #5); öncüllü soru en çok bir.
7. **Yeni hükümler (p4).** Kökte "2025'te eklenen", "yeni düzenlemeye göre" gibi tarih ipucu yazılmaz. Eski lafız çeldirici olmaz.
8. **İptal.** 220/6 ve 314/3 içeriği hiçbir biçimde yazılmaz; 220 ve 314'ten soru yalnız yedekteki 220/5'tir.
9. **Komşu kanun.** Kabahatler, 6136, 5729, 2911, CMK ve 5395 kuralları değerle yazılmaz; yalnız "TCK'da suç olarak tanımlanmamıştır" denebilir.
10. **Doğru şık harfi.** Bankada C %25, A %17. Yeni sorularda A, D ve E'ye ağırlık verilir.
11. **Açıklama teması.** §7 "parti arası temas" listesindeki soruların açıklamaları birbirinin değerini yazmaz.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu: ceza miktarı, kesir ölçümü, iptal fıkra, öğreti terimi, içtima, başka kanun kuralı?
2. **Mevzuat gözcüsü:** soru metni 24 Kas 2026 resmî lafzıyla (155/3, 158/4, 170/1–2, 223, 233/4 dâhil) birebir mi? 233/4 sorusu "ve" okumasına dayanıyor mu? 292 sorusunda "gözaltına alınan" 294'ten 292'ye taşınmış mı? 268 vakasında üç unsur tam mı?
3. **Kör çözüm:** "görevi kötüye kullanma", "akrabaya ceza yok", "kamu görevlisi → artar", "çocuk → artar", "pişmanlık → indirim" varsayılanlarıyla bulunan soru var mı? Bulunuyorsa RED.
4. **İki doğru:** vaka, §6'daki çiftlerden birine (205↔281, 289↔247, 258↔285, 268↔206, 256↔94) oturuyor mu? Akraba sorusunda birden çok "cezasızlık" şıkkı var mı?
5. **Kalite gözcüsü** `-benzer.txt`'te şunlara ayrıca bakar: [283], [278], [280], [270] vakaları; [106], [119], [149] liste soruları; [131]; [150]; CMK md 98 soruları; 5326 md 33–34 soruları.
6. Parti düzeyi: vaka ≤2, olumsuz kök ≤1, "doğrudur" 0, madde numarası 0, ad ve harf 0.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni (`mevzuat/5237.txt`)**
1. Gövde resmî metinle aynı; düzeltme gerektiren içerik farkı **yok**.
2. **Dört madde başlığı bozuk** (başlık yerine dipnot ya da başlık kırpığı gelmiş): md 174 ("alan “üç yıldan” ibaresi “dört yıldan” şeklinde, …": dipnot artığı), md 191 ("bulundurmak ya da … kullanmak": başlığın ikinci satırı), md 239 ("açıklanması"), md 301 ("aşağılama"). **Altı başlık boş:** md 81, 112, 179, 190, 197, 294. Kullanıcı yüzeyinde madde başlığı gösteriliyorsa görünür kusurdur.
3. md 123/A/1'de "fıziken" yazımı resmî sayfada da böyle; banka kusuru değil.
4. **220/6 ve 314/3 iptal** (AYM 5/11/2024, E. 2024/81, K. 2024/189; yürürlük 9/7/2025). Banka şerhi doğru taşıyor. İptalden sonra yeni düzenleme yapıldığına dair cetvelde kayıt yok; **doğrulanamadı**, yuva açılmadı.
5. md 345 "Bakanlar Kurulu" der; resmî metin de öyle.

**Bankadaki sorular**

| Soru | Bulgu | Öneri |
|---|---|---|
| [314] "Silahlı örgüt kurma veya yönetme suçuyla ilgili … hangileri yanlıştır?" (II. öncül: "Örgüt adına işlenen suçun cezası fail hakkında yarısına kadar indirilebilir"; anahtar E: II ve III) | Öncül, iptal edilen 314/3 ve 220/6'nın konusuna (örgüt adına suç işleme) değiyor. Anahtar öncülü "yanlış" sayıyor; bugünkü metinde (fıkra yok) anahtar tutarlı. Açıklaması iptal edilen fıkraya dayanıyorsa eskimiştir; açıklama dökümde yok, görülemedi. | açıklaması denetlenmeli |
| [184] "çevreye karşı suçlar … doğrudur" | Dört şıklı (özel hükümlerdeki tek dört şıklı soru); ceza miktarı. İçerik 184/3 ile tutarlı. | beş şık kuralı gereği hatırlatma |
| [143], [191] (iki soru), [94], [102], [103], [265] | Ceza miktarı ve süre soruları; bugünkü metinle **tutarlı** (kontrol edildi). 86, 87, 89, 106, 170, 179, 220, 233'ün eski ceza aralıklarına dayanan soru taramada **bulunmadı**. | bilgi |
| Madde etiketi | 116 soru etiketsiz; ≈12'si özel hükümlere ait. Ayrıca [217] ve [158] etiketli iki soru bölüm sınıflaması sorusudur, maddeyi ölçmez. | `doc39-madde-kapsam.ts` çıktısı okunurken dikkate alınmalı |
| Üslup | Özel hüküm sorularının büyük kısmı öğreti sınıflandırması ölçüyor ("seçimlik hareketli", "somut tehlike suçu", "özgü suç"); "Yasası", "ergin", "yargıç" sözcükleri. | bilgi; yeni sorular bu katmanı taklit etmez |

**Emin olunamayanlar**
- Dökümde kaynak etiketi olmadığı için hangi sorunun PAEM, hangisinin başka sınav olduğu **kesinleştirilemedi**; §1 üsluptan çıkarımdır.
- 233/4'teki "ve" bağlacının okunuşu.
- 279/1'in şikâyete bağlı suçları kapsayıp kapsamadığı.
- 223/5'in "başka yere götürme" fiilini kapsayıp kapsamadığı ("fiiller" sözü kapsar görünüyor; soru buna dayandırılmadı).
- CMK, Kabahatler ve PVSK bankalarındaki olası çakışmalar yalnız anahtar sözcükle tarandı (0 isabet: "yer ve imkân", "dilencilikte araç", "kimlik bilgilerini kullan", "suçlu olarak algılan", "ulaşım aracının hareket", "ses ve gaz fişeği"); tam tarama kalite gözcüsünün `-benzer.txt` adımındadır.
