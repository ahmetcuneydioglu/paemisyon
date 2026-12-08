# Kamu Malî Yönetimi ve Kontrol Kanunu: sınav ve kaynak analizi (5018)

Doc 39 / 19. ek, 24 Kas 2026. Kaynaklar:
- `analiz/resmi-idare-personel.txt` (408 soru) ve `resmi-polis-mevzuati.txt` (358 soru);
- `mevzuat/5018.txt` (115 madde başlığı: md 1–83, Ek 1–9, Geçici 1–23; **cetveller metinde YOK**);
- `5018-mevcut-sorular.txt` (1 soru), `5018-madde-kapsam.txt`;
- komşu taban: `anayasa.txt` md 160–164 + `anayasa-mevcut-sorular.txt` (md 160: 5, md 161: 8 etiketli soru; etiketsizler anahtar sözcükle tarandı), `5302-`, `5393-`, `657-`, `3628-mevcut-sorular.txt` (5018 kavramları için anahtar sözcük taraması).

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/5018/indirilen/5018-iframe.html`, `5018.pdf`; değişiklik çizelgesinin son satırı 7592 sayılı Kanun, 9/8/2026). HTML düz metne çevrildi (`tur19/5018/resmi.txt`) ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı (`tur19/5018/betik/karsilastir.py`, `kontrol2.py`; çıktı `fark.txt`). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer. **⚑ metinde yok**: banka metninde bulunmayan bilgi; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluk amirinin (harcama yetkilisi sıfatıyla) fiilen uyguladığı hüküm. **%**: değeri orana ya da para tutarına dayanan hüküm.

## 0. Özet tablo

| Kanun | Resmî doğrudan soru | PAEM / Misyon | GYS / diğer | Bankada (konu) | Asıl çakışma tabanı |
|---|---|---|---|---|---|
| 5018 | 7: [122], [124], [286] D, [329] B, [339], [380], [384] | PAEM **0** · Misyon 2 ([380], [384]; ikisi de 26 Tem 2020, dört şıklı) | Adalet GYS 1 ([124]) · KPSS Kamu Yönetimi 1 ([122]) · Kaymakamlık 2 şık ([286], [329]) · İdari Yargı Ön Sınavı 1 ([339]) | 1 ([122]'nin kendisi) | Anayasa md 160 (Sayıştay, TBMM adına denetim), md 161 (75 gün, geçici bütçe, kesin hesap, genel uygunluk bildirimi; 13 etiketli soru) |

**Dürüst yanıt: sınavlar 5018'i soruyor mu?**

- **PAEM sormuyor.** 8, 9 ve 10. dönemin `resmi-idare-personel.txt`'teki 30 sorusunda 5018'e dayanan tek soru yok. Bütçeye değen tek PAEM sorusu [226]'dır (8. dönem) ve Anayasa md 160'ı ölçer (Sayıştay kimin adına denetler).
- **Misyon Koruma iki kez sordu, ikisi de 2020'de ve ikisi de cetvel üyeliği:** "özel bütçeye tabi idare" [380], "genel bütçeye tabi idare" [384]. 2023 EGM ve JGK sınavlarında 5018 yok.
- **GYS ve diğer sınavlar iki şeyi soruyor:** (a) kurum ↔ cetvel eşleşmesi ([122], [339]; [286] ve [329]'da tek şık), (b) md 3 tanımı ([124]: "mahallî idare"). Madde 8'den sonrasına (hesap verme, harcama süreci, kamu zararı, iç kontrol, iç denetim) dayanan **tek resmî soru yok**.
- **Çıkarım.** 5018 bu sınav ailesinde çevre konudur; sorulduğunda "hangi kurum hangi bütçe türünde" sorulur. O açı da bankadaki metinle türetilemez: cetveller `5018.txt`'te yoktur (⚑) ve cetveller sık sık kanun ya da Cumhurbaşkanlığı kararnamesiyle değişir (2023'ten bugüne (II) sayılı cetvele beş değişiklik).
- **Banka boş ama boşluk değer değildir.** 100 dolu maddenin hepsi sorusuz. Bunların çoğu bütçe tekniği, takvim, oran ve "usul ve esasları kim belirler" hükmüdür; PAEM ölçeğinde düşük değerlidir.
- **Dürüst sayım.** Kolluk amirinin harcama yetkilisi olarak bilmesi gereken, metinden tek adımda çözülen, eskimeye kapalı ve Anayasa sorularıyla çakışmayan yuva sayısı **5**'tir. Tek parti (`5018-p1`, tavan 5) önerilir; **beklenen KABUL 3–4**. İkinci parti önerilmez. Bu parti hiç yazılmasa banka sınav karşısında bir şey kaybetmez; yazılırsa değeri "mali sorumluluk" kümesini (kim harcar, kim öder, kim denetler, zarar kimden tahsil edilir) bir kez ölçmüş olmaktır.
- **Metin.** Banka metni resmî konsolide metinle sözcük sözcük aynıdır (başlıklar, kısım/bölüm adları ve dipnot işaretleri dışında). 703 sayılı KHK uyumu ana maddelerde tamdır. Asıl tuzak dipnotta değil, **resmî metnin kendisinde kalan eski kurum adlarındadır** ("Çevre ve Şehircilik Bakanlığı", md 49'da tek bir "Maliye Bakanlığınca", md 83'te "Bakanlar Kurulu").
- **Ters ayırt etme riski** (§5). Bilmeyen aday şu sezgilerle doğruyu bulur:
  - "yetki sorusunun cevabı Cumhurbaşkanı ya da Hazine ve Maliye Bakanlığıdır" (md 1–83'te "Cumhurbaşkanı / Cumhurbaşkanlığı tarafından" 39, "Hazine ve Maliye Bakanlığınca / yetkilidir" 31 kez geçiyor);
  - "denetim → Sayıştay → TBMM" (Anayasa sorularından);
  - "üst yönetici bakana karşı sorumludur".
  Yuvalar bu üç varsayılanın doğru cevap OLMADIĞI hükümlerden seçildi.

## Metnin durumu (BAĞLAYICI)

**Karşılaştırma sonucu.** 115 banka maddesinin 115'i resmî metinle eşleşti. Betiğin bulduğu farkların tamamı biçimseldir:
- resmî metindeki madde başlıkları ve kısım/bölüm adları bankada yok (her maddenin sonunda "delete" olarak görünüyor);
- dipnot numaraları ("26", "32", "35", "45", "109") bankada yok; "(…)" işaretleri korunmuş;
- md 7 / Ek 7 ve md 17 / Geçici 17 eşleşmesi betikte başlık satırı yüzünden kaydı; elle doğrulandı, metinler aynı.

**Son üç yılda değişen, iptal edilen ya da yürürlüğü bekleyen hükümler**

| Hüküm | Olay | Banka metninde | Yuva |
|---|---|---|---|
| md 14 (gelir ve giderleri etkileyecek kanun teklifleri) | AYM 7/12/2023, E. 2018/117, K. 2023/212 ile **iptal**; RG 4/6/2024 | "İptal Madde" olarak yazılı | açılmaz (madde boş) |
| Ek 9 (tasarruf tedbirlerine aykırılık → disiplin) | 18/7/2024-7521/13 ile **eklendi** | yazılı, aynı | açılmaz: "tasarruf tedbirleri" metin dışı genelgelere dayanır ⚑ |
| Geçici 23 | AYM 13/10/2022, E. 2021/133, K. 2022/120 ile birinci ve ikinci cümle iptal | yalnız iptal notu var | açılmaz |
| (II) sayılı cetvel | 7432 (2023), 7471 (2023), 7545 (2025), 7553 (2025), 7592 (9/8/2026) | cetvel bankada yok | açılmaz ⚑ |
| md 1–83 gövde | Son değişiklik 7319 (25/5/2021): md 9, 16, 17, 18 ve Ek 8. 2022'den beri gövdede md 14 iptali dışında değişiklik **yok** | aynı | — |

Yürürlüğü ileri tarihli hüküm ve ertelenmiş iptal bulunmadı.

**703 sayılı KHK (2/7/2018) uyumu.** Resmî dipnotlar [3]–[119] tek tek okundu. Yuva önerilen maddelerde durum:

| md | 703 / sonrası değişiklik | Bugünkü metin | Yuva için sonuç |
|---|---|---|---|
| 3 | (h), (j): "veya Cumhurbaşkanlığı kararnamelerine/-nde" eklendi | işlenmiş | temiz |
| 10 | "Başbakana karşı" → "Cumhurbaşkanına karşı"; 7153 ile mahallî idareler için "İçişleri" → "Çevre ve Şehircilik" | işlenmiş; **bakanlık adı eski** | 10/1 son cümle soru konusu OLMAZ |
| 11 | 676 KHK ile ikinci cümle mülga; 703 ile "Bakanlıklarda en üst yönetici Cumhurbaşkanı tarafından belirlenir" eklendi | işlenmiş | 11/1'in bakanlık kısmı soru konusu OLMAZ (bakanlıkta üst yöneticinin kim olduğu metinde yazmaz ⚑); 11/2–3 temiz |
| 12 | "veya Cumhurbaşkanlığı kararnamesiyle" eklemeleri | işlenmiş | temiz |
| 31 | "Maliye Bakanlığı" → "Hazine ve Maliye Bakanlığı"; 7153 ile "veya Çevre ve Şehircilik" | işlenmiş | 31/2 (uygun görüş mercii) soru konusu OLMAZ; 31/1, 31/3, 31/6 son cümle temiz |
| 32, 33/1–2, 33/4 | değişiklik yok (33 son fıkra 703 ile yeniden yazıldı) | aynı | 33 son fıkra dışında temiz |
| 55–58 | 55/2 ve 58 son: "Maliye Bakanlığınca" → "Hazine ve Maliye Bakanlığınca" | işlenmiş | tanım ve kapsam fıkraları temiz |
| 60 | "Maliye Bakanlığı" → "Hazine ve Maliye Bakanlığı"; yönetmelik Cumhurbaşkanına | işlenmiş; **60 son fıkrada "Öğrenci Seçme ve Yerleştirme Merkezi" eski ad** | 60/4 (birleşmezlik) temiz; uzman yardımcılığı fıkraları sorulmaz |
| 61, 62 | "Hazine ve Maliye Bakanlığı" | işlenmiş; **62/1-d "olumsuz sicil" (sicil 2011'de kaldırıldı)** | 61/3–6 temiz; md 62 sorulmaz |
| 63, 64 | değişiklik yok | aynı | temiz |
| 65, 66, 67 | 65: yönetmelik Cumhurbaşkanına; 66: "Hazine ve Maliye Bakanlığına bağlı … yedi üye" (703 ile yeniden yazıldı) | işlenmiş | teşkilat ayrıntısı; sorulmaz |
| 68, 69 | değişiklik yok | aynı | Anayasa md 160 ile dolu; sorulmaz |
| 70–74 | 71 son fıkra: yönetmelik Cumhurbaşkanına | işlenmiş | 71 son fıkra dışında temiz |
| 75 | 703 ile başlığıyla değişti: teftişi Cumhurbaşkanı ettirir | işlenmiş | varsayılan cevap; sorulmaz |

"Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı" adı kanun gövdesinde **hiç geçmez**: 703, eski "Maliye Bakanlığı" (bütçe) ve "Devlet Planlama Teşkilatı Müsteşarlığı" yetkilerini "Cumhurbaşkanlığı" ya da "Cumhurbaşkanı" diye devretti (md 9, 13/k, 16, 17, 18, 20, 21, 25, 30, 41). Başkanlığın adı yalnız (I) sayılı cetvelde vardır. Bu yüzden "bütçe teklifleri hangi kuruma gönderilir" türü soruda metne göre doğru cevap "Cumhurbaşkanlığı", uygulamada bilinen cevap "Strateji ve Bütçe Başkanlığı"dır: **iki okumalı; soru konusu olmaz.**

## §1 Resmî sorular

| # | Sınav | Ölçtüğü | Dayanak bankada var mı |
|---|---|---|---|
| [122] | 2025 KPSS Kamu Yönetimi | kurum ↔ cetvel eşleştirmesi, olumsuz kök (beş kurum) | hayır (cetvel) ⚑ |
| [124] | 2023 Adalet GYS | md 3/e tanımı verilir, kavram sorulur (mahallî idare) | evet; soru bankada 5302 konusunda kayıtlı |
| [286] D | 2022 Kaymakamlık | KVKK kurumu: "(III) sayılı cetvelde yer alır" doğru önerme | hayır ⚑ |
| [329] B | 2023 Kaymakamlık | düzenleyici ve denetleyici kurumlar "(III) sayılı cetvelde yer alır" doğru önerme | md 3/c, 12/5 |
| [339] | 2024 İdari Yargı Ön Sınavı | (III) sayılı cetvelde yer almayan kurum | hayır ⚑ |
| [380] | 2020 Misyon Koruma | özel bütçeye tabi idare (dört kurum) | hayır ⚑; **cevap eskimiş olabilir, bkz. şüpheli noktalar** |
| [384] | 2020 Misyon Koruma | genel bütçeye tabi idare (dört kurum) | hayır ⚑ |
| [226] | PAEM 8. dönem | Sayıştay kimin adına denetler (Anayasa md 160) | Anayasa; 5018 md 68 ile aynı içerik |

Üslup notu: yedi sorunun beşi kurum adı listesidir; kök "5018 sayılı Kamu Malî Yönetimi ve Kontrol Kanunu'na göre / -nda" ile açılır; hiçbiri vaka değildir, hiçbiri süre ya da oran sormaz. PAEM'in bu kanun için bir üslubu yoktur; ölçüt genel İdare Hukuku sorularının üslubudur (`rapor-polis-mevzuati.md` §2–§7).

## §2 Bankada ölçülenler (yeniden sorulmaz)

**5018 konusu (1 soru).** [122]: kurum ↔ cetvel. Şıklarında "(I) sayılı cetvel", "(II)", "(III)", "(IV)" kurum adlarıyla eşleşmiş hâlde yazıyor. Bu soru cetvel **numarası ↔ bütçe türü** bağını (md 12) vermez; kurumu verir.

**Başka konuda kayıtlı, 5018'e değenler** (anahtar sözcük taraması: harcama yetkilisi, muhasebe yetkilisi, gerçekleştirme görevlisi, kamu zararı, iç denetim, iç kontrol, ön malî kontrol, üst yönetici, örtülü/yedek ödenek, özel bütçe, genel bütçe, cetvel, hesap verme, malî saydamlık):

| Soru | Konu dosyası | Ölçtüğü | Yeni yuvaya etkisi |
|---|---|---|---|
| [124] mahallî idare tanımı | `5302-mevcut-sorular.txt` | md 3/e | md 3/e sorulmaz; "mahallî idare" tanım cümlesi şıkta ya da kökte kullanılmaz |
| (III) sayılı cetvelde yer almayan kurum | `3071-`, `6698-cakisma-sorulari.txt` | cetvel üyeliği | sınır: "düzenleyici ve denetleyici kurum = (III)" bilgisi bu soruların kökünde yazıyor; md 12 sorusunda (III) numarası sorulmaz |
| KVKK kurumu "(III) sayılı cetvelde" | `6698-mevcut-sorular.txt` | aynı | aynı |
| "Özel bütçeli kuruluşlardır" (doğru şık) | `657-cakisma-`, `teknik-takip-cakisma-` | bir kurum türünün bütçe niteliği (5018 metnine dayanmaz) | sınır yok |
| "Memurlar için harcama yetkilisi" öncülü | `3628-mevcut-`, `657-cakisma-` | mal bildirimi mercii (3628) | "harcama yetkilisi" terimi başka anlamda; etkisi yok |
| 657 md 12–13 zarar soruları (ör. "zarar … taksitlendirilerek tahsil") | `657-mevcut-sorular.txt` | memurun kişisel mali sorumluluğu | sınır: kamu zararının **tahsil usulü** sorulmaz (ayrıca 71 son fıkra yönetmeliğe bırakır ⚑) |

harcama yetkilisi (5018 anlamında), gerçekleştirme görevlisi, muhasebe yetkilisi, kamu zararı tanımı, iç kontrol, ön malî kontrol, iç denetim, malî hizmetler birimi: **bankada ve resmî korpusta sıfır soru.**

**Anayasa komşuluğu (dolu; 5018'den yeniden sorulmaz).**

| 5018 hükmü | Anayasa'da ölçülen | Bankada |
|---|---|---|
| 18/1: yetmiş beş gün | md 161 | en az 3 soru (doğrudan + iki önerme) |
| 19/3: geçici bütçe; yeniden değerleme oranı | md 161 | 3 (doğrudan 1, önerme 2) |
| 42/2: kesin hesap, Haziran sonu (Anayasa: altı ay) | md 161 | 2 önerme |
| 43/1: genel uygunluk bildirimi, yetmiş beş gün | md 161 | 2 önerme |
| 43/3: teklifin verilmesi sonuçlandırılmamış denetimleri önlemez | md 161 | 2 (ikisinde de yanlış şık bu hükümden) |
| 13/j: bütçeyi ilgilendirmeyen husus | md 161 | 1 vaka + önermeler |
| 68, 69: Sayıştay, TBMM'ye raporlama | md 160 | 5 + [226] |
| 10/2: bakanlar Cumhurbaşkanına karşı sorumlu | md 106 | en az 5 önerme |

## §3 Madde madde değer tablosu

Yalnız aday olabilecek maddeler. Geçici maddeler, yürürlük/yürütme (81–83), Ek 1–9, bütçe takvimi ve yüklenme tekniği (15–28) tabloya ayrıca alınmadı; hepsi **D** ve dışarıdadır (§6).

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap / risk | Karar |
|---|---|---|---|---|---|---|---|
| 1, 4, 5 | D | K | | | boş | amaç ve ilke listesi; ezber | sorulmaz |
| 2/1, 3/a–b, 12/1–2 | **Y** | K, A | | evet | boş (kurum soruları komşu) | "merkezî yönetim" ile "genel yönetim" karışır; sınav ailesinin sorduğu tek kümeye en yakın, metinden türetilebilen açı | **yuva 1** |
| 2/3 | D | K | | | boş | madde listesi; metin bozuk ("76 78 ncı") | sorulmaz |
| 3/c–d, 12/3–7 | O | K | | | komşu ([122], (III) soruları) | cetvel numarası bankadaki soruların kökünde/şıkkında yazıyor | yuva 1'in çeldirici kaynağı; tek başına sorulmaz |
| 3/e | O | K | | | **dolu** ([124]) | — | sorulmaz |
| 3/f–o | D | K | | | boş | tanım ezberi; "malî yıl: takvim yılı" sağduyu | sorulmaz |
| 6 | D | K | | | boş | Hazine birliği; teknik | sorulmaz |
| 7, 8 | O | K | | | boş | malî saydamlık listesi; hesap verme sorumluluğu genel cümle, sağduyu | sorulmaz |
| 9 | D | K | | | boş | stratejik plan / performans programı; yetki hep Cumhurbaşkanı | sorulmaz |
| 10/1 | D | M | | | boş | eski bakanlık adı | **şüpheli; sorulmaz** |
| 10/2 | O | M | | | Anayasa'da dolu | "Cumhurbaşkanına karşı" | yalnız yuva 2'de çeldirici |
| 10/3 | D | S | | | boş | "ilk ayı içinde" | sorulmaz |
| 11/1 | O | K | | | boş | bakanlık kısmı ⚑; vali ve belediye başkanı kısmı açık | yuva 2'nin koşulu olarak kullanılır; "bakanlıkta üst yönetici kimdir" sorulmaz |
| 11/2 | **Y** | M | | evet | boş | "Bakana" varsayılandır; ikinci merci sezgiye aykırı | **yuva 2** |
| 11/3 | O | K | | | boş | üç aracı; liste | yuva 2 yedeği |
| 13 | D | K | | | komşu (Anayasa 161) | ilke listesi; (j) dolu | sorulmaz |
| 24 | O | K, İ, % | | | boş | örtülü ödenek: konulduğu bütçe, kullanılamayacağı yerler, binde beş. Klasik bilgi sorusu; kolluk ilgisi dolaylı (istihbarat) | **yedek 1** (oran sorulmaz) |
| 29/1 | O | Ş | | | boş | dayanaksız yardım yasağı ve istisnası; "kamu yararı" sağduyu | sorulmaz |
| 31/1 | **Y** | K | ◆ | | boş | tanım; tek başına kolay | yuva 3'ün parçası |
| 31/3, 31/6 son cümle | **Y** | Sn | ◆ | evet | boş | devirde ve kurul kararında sorumluluk; "devreden kurtulur" sezgisi yanlışa götürür | yuva 3 yedeği / yuva 3'te çeldirici |
| 32 | **Y** | A | ◆ | evet | boş | harcama talimatı kimin işlemi | **yuva 3** |
| 33/1–2, 33/4 | **Y** | A | ◆ | evet | boş | gerçekleştirme görevlisinin işleri; 33/1 son cümlede ödeme emri belgesini düzenleyen "harcama yetkililerince belirlenen görevli"dir (uygulamadaki adlandırmayla iki okumalı) | yuva 3; **ödeme emri belgesini kimin düzenlediği sorulmaz** |
| 34/1, 34/3 | O | S ✱ | | | boş | beş yıl iki ayrı hükümde; emanet / zamanaşımı | yedek 3 |
| 35/5 | O | S | ◆ | | boş | avans bir ay, kredi üç ay; "ilgili kanunlarında belirtilmemiş olması halinde" kaydı var | yedek 3 |
| 35/2 | D | % | | | boş | yüzde otuz | sorulmaz |
| 40/1, 72 | O | K, Sn | ◆ | | boş | hizmet karşılığı bağış toplama yasağı ve yetkisiz tahsilatın akıbeti; yasak kısmı sağduyu | yedek 2 (yalnız 72/2'nin sonucu) |
| 40/3–5 | D | Ş | | | boş | şartlı bağış muhasebesi | sorulmaz |
| 41 | O | M | | | komşu (5393/5302 faaliyet raporu soruları) | birim → idare → genel faaliyet raporu zinciri; alıcılar Sayıştay ve Cumhurbaşkanlığı | sorulmaz (41/2'de eski bakanlık adı) |
| 44–47 | D | M | | | boş | taşınmaz yönetimi; **dört maddede eski bakanlık adı** | **şüpheli; sorulmaz** |
| 48 | O | Sn | ◆ | | komşu (657 md 12) | teslim edilen taşınırdan sorumluluk; yıpranma ve fire istisnası; sağduyu | sorulmaz |
| 49–54 | D | K | | | boş | muhasebe, istatistik; 49/3'te eski ad | sorulmaz |
| 55/1 | **Y** | K | | | boş | iç kontrol tanımı; "iç denetimi kapsar" unsuru | yuva 5'in parçası |
| 56 | D | K | | | boş | amaç listesi | yuva 5'te çeldirici olmaz (hepsi olumlu amaç; ayırt etmez) |
| 57/1 | O | K | | | boş | sistemin dört bileşeni | yuva 5'in parçası |
| 58/1–3 | **Y** | A | ◆ | evet | boş | ön malî kontrolü kim, hangi aşamada yapar | **yuva 5** |
| 60/1 | O | K | | | boş | malî hizmetler biriminin on dört görevi; liste | yuva 3 ve 5'te çeldirici kaynağı |
| 60/4 | **Y** | İ | ◆ | | boş | iki birleşmezlik kuralı; açık, kısa | yuva 3 ya da 5'te önerme; tek başına kolay |
| 61/1–2 | **Y** | A | ◆ | | boş | muhasebe yetkilisinin işi | yuva 3 |
| 61/3–6 | O | K, S, İ | ◆ | | boş | ödeme aşamasında dört kontrol; belge arayamaz; bir iş günü; sorumluluğun sınırı | **yedek 4** |
| 61/7 | D | K | | | boş | mutemet | yuva 3'te çeldirici |
| 62 | D | Ş | | | boş | atanma şartları; eskimiş terim | **şüpheli; sorulmaz** |
| 63 | O | K | | | boş | iç denetim tanımı; soyut | yuva 5'in parçası |
| 64 | **Y** | A, M | | evet | boş | iç denetçinin görevleri, bağımsızlığı, raporu kime sunduğu, programı kimin onayladığı | **yuva 5** |
| 65–67 | D | Ş, M | | | boş | atanma şartı, Kurul; teşkilat ayrıntısı | sorulmaz |
| 68–69 | O | K | | | **dolu** (Anayasa 160) | "Sayıştay / TBMM" | yalnız yuva 5'te çeldirici |
| 70 | **Y** | A, Sn | ◆ | evet | boş | kamu zararı OLUŞTURMAYAN ödenek üstü talimat; kamu zararından ayırt etme | **yuva 4**'ün ayırt etme çifti |
| 71/1–2 | **Y** | K | ◆ | | boş | kamu zararı tanımı ve belirleme hâlleri | **yuva 4** |
| 71/3 | O | Sn | | | boş | faizin başlangıcı | yuva 4 yedeği |
| 71/4 | O | Sn | | | boş | gerçek dışı belge: ceza hükümleri + para cezası | yedek; TCK'ya atıf, öğretiye kayma riski |
| 73 | O | M, % | ◆ | | boş | para cezasını kim verir; dörtte bir kesinti | yedek 5 (yalnız merci) |
| 74 | O | S | | | boş | zamanaşımı; başlangıç anı "izleyen malî yılın başı" | yedek 5 |
| 75, 77/2 | O | M | | | boş | teftiş; 75'te cevap "Cumhurbaşkanı" (varsayılan) | sorulmaz |
| 76 | D | K | | | boş | belge ibrazı; sağduyu | sorulmaz |
| 27/g, 28/3, 35 son, 44/2 | D | M | ◆ adı geçer | | boş | Emniyet Genel Müdürlüğünün adı geçen dört hüküm: bütçe tekniği; ikisi "yönetmeliği kim çıkarır" türü | sorulmaz (`rapor-polis-mevzuati.md` §9 kural 14) |

## §4 Değer tabloları

**Süreler (yuva dışı; yalnız çeldirici havuzu)**

| Değer | Yer |
|---|---|
| bir iş günü | 61/4 eksik belgeli ödeme emrinin iadesi |
| on beş gün ✱ | 19/2 yatırım programının yayımı · 23/2 yedek ödenek aktarmalarının ilanı |
| bir ay ✱ | 35/5 avans mahsubu · 20/g avans mahsubu · 51/4 mahsup dönemi · 53/4 ek süre |
| iki ay | 64/5 iç denetim raporlarının Kurula gönderilmesi |
| üç ay | 35/5 kredi mahsubu |
| yetmiş beş gün ✱ | 18/1 · 43/1 (ikisi de Anayasa'da dolu) |
| üç yıl | 28 son fıkra yüklenme süresi |
| beş yıl ✱ | 34/1 emanet · 34/3 borç zamanaşımı |
| on yıl | 74 kamu zararı ve para cezası zamanaşımı |

**Oranlar ve tutarlar (%; hiçbiri yuva değildir)**

yüzde iki (23) · binde beş (24) · yüzde on, yüzde yirmi (21) · yüzde on beş (20/g; 78) · yüzde otuz (35/2) · yüzde elli (27) · bir aylık net ödemenin iki katına kadar (70; 71/4) · bir aylık net ödeme tutarında (53/4) · dörtte bir kesinti (73).

**Aktör ↔ iş haritası (yuva 3 ve 5'in ortak karar uzayı)**

| Aktör | Tanımlandığı yer | Metindeki işi (kısaca) |
|---|---|---|
| üst yönetici | 11 | idarenin tümünden sorumluluk; para cezası verme (73); iç denetim programını onaylama (64/1) |
| harcama yetkilisi | 31, 32 | harcama talimatı; ödeme emri belgesini imzalama (33/1) |
| gerçekleştirme görevlisi | 33/2, 33/4 | işi yaptırma, teslim alma, belgelendirme, ödeme belgelerini hazırlama |
| muhasebe yetkilisi | 61 | tahsil, ödeme, saklama, kayıt, raporlama; ödeme aşamasında dört kontrol |
| muhasebe yetkilisi mutemedi | 61/7 | muhasebe yetkilisi adına geçici olarak değer alma, verme |
| malî hizmetler birimi | 60 | bütçe, kesin hesap, ön malî kontrol, iç kontrol sisteminin kurulması |
| iç denetçi | 63, 64 | harcama sonrası denetim, sistem denetimi, öneri |
| Sayıştay | 68 | dış denetim, hesapların hükme bağlanması |

## §5 Ayırt etme malzemesi

1. **Genel yönetim ⊃ merkezî yönetim** (md 2/1, 3/a–b, 12/1–2). Aday "merkezî yönetim"i sosyal güvenlik kurumlarını ya da mahallî idareleri kapsayacak biçimde, "genel bütçe"yi de merkezî yönetimle eş anlamlı okur. İkisi de metinle çürür.
2. **Üst yöneticinin iki mercii** (11/2). Varsayılan "Bakana"dır; mahallî idare koşulu konunca cevap değişir. 10/2'deki bakan sorumluluğu (Anayasa'dan bilinir) en güçlü çeldiricidir.
3. **Talimat ↔ gerçekleştirme ↔ ödeme** (32, 33, 61). Üç ardışık iş üç ayrı aktördedir. "Ödemeyi harcama yetkilisi yapar" ve "belgeyi muhasebe yetkilisi hazırlar" en sık karışan iki yanlıştır.
4. **Kamu zararı (71) ↔ kamu zararı oluşturmayan aykırılık (70) ↔ yetkisiz tahsilat (72).** 70. madde kendi lafzıyla ayrımı kurar. 71/2'nin altı bendi (f bendi mülga) ile 70 ve 72'nin fiilleri aynı şık takımına girer.
5. **Ön malî kontrol ↔ iç denetim ↔ dış denetim** (58, 63–64, 68). Zaman (işlem sırasında / harcama sonrası), yapan (harcama birimi ve malî hizmetler birimi / iç denetçi / Sayıştay) ve raporun gittiği yer (— / üst yönetici / TBMM) üç eksende ayrışır. 55/1 gereği iç denetim iç kontrolün parçasıdır; "iç kontrol = iç denetim" eşitlemesi yanlıştır.
6. **Ters ayırt etme uyarısı.** 5. maddedeki "Sayıştay / TBMM" ucu Anayasa sorularından bilindiği için doğru cevap olursa soru kolaylaşır ve bankayı yineler; yalnız çeldirici olur.

## §6 Kaçınılacaklar (BAĞLAYICI)

1. **Cetvel içeriği.** "Hangi kurum hangi cetvelde / hangi bütçe türünde": dayanak bankada yok ⚑, cetveller sık değişir, bankadaki ve resmî korpustaki sorular bu açıyı doldurmuştur.
2. **Eski kurum adı taşıyan hükümler** (bkz. şüpheli noktalar): 10/1 son cümle, 31/2, 33 son fıkra, 41/2, 45, 46, 47, 49/3, 49/6, 60 son fıkra, 62/1-d, 27/h, 78/2, 83 ve bütün geçici maddeler. Bu hükümler ne doğru şık ne çeldirici ne açıklama dayanağı olur.
3. **"Cumhurbaşkanlığı" ↔ "Strateji ve Bütçe Başkanlığı" ikiliği.** Bütçe hazırlık ve uygulama yetkilerinde (9, 13/k, 16, 17, 18, 20, 21, 25, 30, 41) merci sorulmaz.
4. **Varsayılan cevaplı merci soruları.** Doğru cevabı "Cumhurbaşkanı", "Cumhurbaşkanlığı" ya da "Hazine ve Maliye Bakanlığı" olan hiçbir soru yazılmaz (75, 22, 23, 30, 37, 49, 80…). "Usul ve esasları kim belirler", "yönetmeliği kim çıkarır", "kimin görüşü alınır" türü zaten yasaktır.
5. **Anayasa md 160–161 ile örtüşen her şey** (§2 tablosu): yetmiş beş gün, geçici bütçe, yeniden değerleme, kesin hesap süresi, genel uygunluk bildirimi, bütçeyi ilgilendirmeyen husus, Sayıştayın TBMM adına denetimi, bakanın Cumhurbaşkanına karşı sorumluluğu. Bunlar doğru şık olmaz; açıklamaya değeriyle yazılmaz.
6. **Oran ve tutar (%).** Yüzde iki, binde beş, yüzde on/yirmi, yüzde otuz, yüzde elli, dörtte bir, iki kat, gösterge rakamı. PAEM ölçeğinde düşük değer; ayrıca sayı şıklarında "aynı kanunda aynı birimle geçen" çeldirici kuralı burada soruyu ezbere çevirir.
7. **Bütçe takvimi ve tekniği.** Orta vadeli program, bütçe çağrısı, Eylül tarihleri, ödenek aktarma sınırları, yüklenme türleri, tertip, yedek ödenek, ek bütçe, avans üst sınırı.
8. **Liste ezberi.** md 5 (ilkeler), 7 (saydamlık), 13 (bütçe ilkeleri), 18 (teklife eklenen belgeler), 42 (kesin hesap ekleri), 56 (iç kontrolün amaçları), 60/1 (on dört görev), 67 (Kurul görevleri). Olumsuz kökte yanlış öğe ancak komşu bir maddenin **başka aktöre ait** öğesi olabilir; aynı listeden öğe çıkarıp "sayılmamıştır" sorusu yazılmaz.
9. **Sağduyuyla çözülen hükümler.** 8 (hesap verme), 29/1, 38, 40/1 (bağış yasağı), 48 (taşınırdan sorumluluk), 50, 76.
10. **İki seçenekli hükümler.** "Devir sorumluluğu kaldırır mı" (31/6), "birleşebilir mi" (60/4): tek başına soru olmaz; ancak başka bir yuvanın önermesi olur.
11. **Öğretiye kayan açılar.** Kamu zararında illiyet, kusur dereceleri, mali sorumluluk–idari sorumluluk ayrımı, Sayıştay yargısı (6085 bu ekte yok ⚑), harcama yetkilisinin "müteselsil" sorumluluğu, "hesap verme sorumluluğu" kuramı. Kamu zararı sorusunda vaka kurulmaz: bir fiilin 71/2 bentlerinden hangisine girdiği çoğu örnekte tartışmalıdır.
12. **Metin dışı yönetmelikler ⚑.** Kamu Zararlarının Tahsiline İlişkin Usul ve Esaslar, İç Denetçilerin Çalışma Usul ve Esasları, Taşınır Mal Yönetmeliği, Ön Ödeme Usul ve Esasları, Merkezî Yönetim Harcama Belgeleri Yönetmeliği. Bu metinlerden gelen bilgi (ör. gerçekleştirme görevlisinin ödeme emri belgesini düzenlemesi, kamu zararında sorumluluk payları) kullanılmaz.
13. **Ek 9 ve "tasarruf tedbirleri".** Yeni hüküm olduğu için çekicidir; içeriği genelgeye dayanır, maddenin kendisi tek cümlelik atıftır.
14. **Kurum adıyla vaka.** "Bir ilçe emniyet müdürü…" diye açılan vaka, o kişinin harcama yetkilisi olup olmadığı metinden çıkmadığı için ⚑ kurulmaz. Vaka gerekirse aktör kanunun terimiyle anılır ("bir harcama yetkilisi").

## §7 Parti önerisi

Tek parti. Sayı TAVANDIR; bir yuva kestirmesiz kurulamıyorsa boş kalır, yerine yedekten soru yazmak zorunlu değildir. Üç KABUL yeterli ve dürüst bir sonuçtur.

### `5018-p1` mali yönetimin aktörleri ve sorumluluk (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | 12/1–2 (↔ 2/1, 3/a–b) | K, A. Doğrudan: "merkezî yönetim bütçesi"nin hangi bütçelerden oluştuğu **ya da** genel yönetim kapsamındaki idarelerin bütçelerinin hangi başlıklar altında hazırlandığı. Tek soru; ikisinden biri seçilir. Şıklar bütçe **türü adlarıyla** kurulur (genel bütçe, özel bütçe, düzenleyici ve denetleyici kurum bütçesi, sosyal güvenlik kurumu bütçesi, mahallî idare bütçesi), cetvel numarasıyla değil. | orta | 12/1'in üçlüsü ile 12/2–7'nin beş türü birbirinin çeldiricisidir; "sosyal güvenlik kurumu bütçesi" ve "mahallî idare bütçesi"nin merkezî yönetime katıldığı bileşimler | Bileşik şıkta her tür en az iki şıkta geçmeli (ızgara kuralı). Kök cetvel numarası verirse [122] ve (III) soruları cevabı sızdırır; numara yazılmaz. "Kamu idarelerince bunlar dışında bütçe oluşturulamaz" cümlesi mutlak ifade olarak doğru önermedir; önerme sorusu seçilirse kullanılabilir. | [122]; (III) sayılı cetvel soruları; [124] |
| 2 | 11/2 (koşul: 11/1'in mahallî idare kısmı) | M [K→K]. Koşul kökte: üst yönetici bir **mahallî idarenin** üst yöneticisidir (unvan yazılabilir; unvan 11/1'de sayılanlardan seçilir). Sorulan: 11/2'de sayılan sorumlulukları bakımından kime karşı sorumlu olduğu. | orta/zor | 11/2'nin öteki mercii (varsayılan); 10/2'nin mercii; 77/2'de adı geçen bakan; 41/2'deki rapor alıcısı Sayıştay; "valiye / İçişleri Bakanına" (idari vesayet sezgisi) | Kökte unvan olarak vali seçilirse "İçişleri Bakanı" sezgisi çok güçlü bir çeldirici olur: soru lehine, ama 5302'deki vali–meclis ilişkisiyle karışmaması için kök "5018 sayılı Kanun'a göre … kaynakların etkili, ekonomik ve verimli kullanımından" diye sorumluluğun konusunu sabitlemeli. "Bakanlıkta üst yönetici kimdir" yönüne dönülmez ⚑. Doğru şık kökteki bir sözcüğü yankılamamalı. | yok (5393/5302 dosyalarında "üst yönetici" geçmiyor) |
| 3 | 32/1, 33/2 (↔ 31/1, 33/1, 61/1–2, 61/7, 60/1) | A [K→K]. Koşul kökte: harcama sürecinden **tek bir iş** tarif edilir (kanun cümlesinin kısaltılmışıyla). Sorulan: bu işi yapan görevli. Şıklar aynı karar uzayından: §4 aktör haritasındaki unvanlar. | orta | haritadaki öbür aktörler; özellikle bir önceki ve bir sonraki aşamanın aktörü; "malî hizmetler birimi yöneticisi" (60); "muhasebe yetkilisi mutemedi" (61/7) | **Ödeme emri belgesini kimin düzenlediği sorulmaz** (33/1: "harcama yetkililerince belirlenen görevli"; uygulama adıyla iki okumalı). Kökteki iş tarifi doğru şıkkın adını içermemeli ("gerçekleştirme" sözcüğü kökte geçerse cevap yankılanır; 33/2'deki işler sayılır, başlık sözcüğü yazılmaz). Seçilen iş yalnız bir aktöre ait olmalı: "belgelerin kontrolü" hem 33 hem 61'de vardır, seçilmez. | yok |
| 4 | 71/1–2 (↔ 70, 72) | K, A. Olumsuz kök: kamu zararının belirlenmesinde esas alınan hâllerden biri DEĞİLDİR. Doğru önermeler 71/2 bentlerinin kısaltılmışı; yanlış öğe **başka maddenin fiili** olur (uydurma öğe yazılmaz). | orta/zor | 71/2 (a), (b), (d), (e), (g) bentleri doğru önermeler; yanlış öğe adayları: md 70'in fiili, md 72'nin fiili, md 53/4'ün fiili | Partinin tek olumsuz kökü. Yanlış öğe "zarar doğurmayan" bir fiil gibi görünürse sağduyuyla bulunur; lafzı 70'teki gibi nötr yazılmalı, "kamu zararı oluşturmamakla birlikte" ibaresi şıkka taşınmaz. (c) bendi ("transfer niteliğindeki giderler") teknik terimdir, şıkta kalabilir ama açıklama öğretiye girmez. Alternatif kuruluş (71/1 tanım unsurları: boşluk doldurma) "kasıt, kusur veya ihmal" üçlüsünü ezbere çevirir; tercih edilmez. | 657 md 12–13 soruları (sınır) |
| 5 | 64/1, 64/4–5 ilk iki cümle (↔ 58, 55/1, 60/4, 68) | A, M [K→K]. "İç denetçi" ile ilgili önerme sorusu ("hangisi doğrudur" değil; tek hükme kilitlenen doğrudan soru tercih edilir): iç denetçinin raporunu kime sunduğu **ya da** yıllık iç denetim programını kimin hazırlayıp kimin onayladığı. Tek soru. | orta | 68 (Sayıştay / TBMM); 67/h ve 64/5 son cümle (İç Denetim Koordinasyon Kurulu; Hazine ve Maliye Bakanı); 60 (malî hizmetler birimi); 65/3 (Bakan); 58 (harcama birimi) | 64/2-g "ilgili idarenin en üst amiri" ile 64/5 "üst yönetici" neredeyse aynı terimdir: ikisi aynı şık takımına girmez, aralarındaki fark sorulmaz. 64/5'te raporun **sonradan** Kurula gönderilmesi "kime sunar" sorusunda ikinci doğru doğurabilir; kök "doğrudan" sözcüğünü taşımalı ya da soru "program" kolundan kurulmalı. "Üst yönetici" doğru cevapsa yuva 2 ile aynı partide iki kez aynı unvan doğru şık olur: harf ve şık takımı ayrıştırılır; yuva 2'nin şıklarında "üst yönetici" geçmez. | yok |

**Yedek (sırayla; yalnız bir yuva boş kalırsa ve üretici gerekçesini yazarsa)**
1. md 24/1: örtülü ödenek. Yalnız "kullanılamayacağı yerler" (olumsuz kök p1'de zaten varsa yazılmaz) ya da "hangi bütçeye konulur". Oran sorulmaz. Kolluk ilgisi dolaylı; değer O.
2. md 72/2: yetkisiz tahsilatın akıbeti (bütçeye gelir kaydı ya da emanet hesabı). Sn; iki uçlu hüküm olduğu için doğru şık tek ucu ölçmeli.
3. md 35/5 ya da 34/3: mahsup ve zamanaşımı süreleri. S; "ilgili kanunlarında belirtilmemiş olması halinde" kaydı kökte yer almalı. Değer O; %'ye en yakın yedek.
4. md 61/3–4: muhasebe yetkilisinin ödeme aşamasında kontrol etmekle yükümlü olduğu hususlar; olumsuz kökte yanlış öğe 33'ten ya da 58'den gelir. p1 #4 ile birlikte iki olumsuz kök eder; ikisi birlikte yazılmaz.
5. md 73 (para cezasını veren merci) ya da md 74 (zamanaşımının başlangıcı ve süresi). 73'te doğru cevap yuva 2 ve 5 ile aynı unvana düşer; p1'de o unvan zaten doğru şıksa yazılmaz.

**Dışarıda:** md 1, 2/3, 3/c–o, 4–9, 10, 13–23, 25–30, 31/2, 31/4–5, 33/3, 33 son, 34/2, 34/4, 35/1–4, 35/6–8, 36–39, 40, 41–54, 56, 57/2, 59, 60/1–3, 60/5–7, 62, 65–69, 71/3–5, 75–83, Ek 1–9, Geçici 1–23, cetveller.

**Parti içi temas.** #2, #5 ve yedek 5'in doğru cevabı aynı unvana düşebilir. Kural: partide bir unvan en çok bir soruda doğru şık olur. Üretici #5'i, doğru cevabı #2'ninkiyle aynı unvan olmayacak koldan kurar; kuramıyorsa #2 ile #5'ten yalnız biri yazılır. #3'ün açıklaması 61/3'teki kontrolleri saymaz (yedek 4'ü korur). #4'ün açıklaması md 73–74'ü değeriyle yazmaz.

## §8 5018'e özgü kurallar

### Üretici kuralları
1. **Dayanak yalnız `mevzuat/5018.txt`.** Cetveller, yönetmelikler, tebliğler, Sayıştay kararları ve 6085 sayılı Kanun dayanak değildir. Açıklamada "uygulamada" ile başlayan cümle yazılmaz.
2. **Kurum adı yok.** Hiçbir kökte ve şıkta bakanlık, başkanlık ya da genel müdürlük adı doğru cevap olmaz. Çeldirici olarak da "Çevre ve Şehircilik Bakanlığı", "Maliye Bakanlığı", "Strateji ve Bütçe Başkanlığı", "Bakanlar Kurulu" yazılmaz.
3. **Varsayılanı çeldiriciye bağla.** "Cumhurbaşkanı", "Hazine ve Maliye Bakanlığı", "Sayıştay", "Türkiye Büyük Millet Meclisi" ve "Bakan" bu kanunun varsayılanlarıdır; doğru cevap bunlardan biriyse soru yazılmaz, hepsi yalnız çeldiricidir.
4. **Aktör sorularında tek karar uzayı.** Şıklar §4 haritasındaki unvanlardan seçilir; iç içe unvan (ör. "üst yönetici" ile "ilgili idarenin en üst amiri"; "muhasebe yetkilisi" ile "muhasebe birimi") aynı şık takımına girmez.
5. **Terim kanunun terimidir.** "Gerçekleştirme görevlisi", "harcama yetkilisi", "muhasebe yetkilisi", "malî hizmetler birimi". "Sayman", "tahakkuk memuru", "ita amiri", "strateji geliştirme başkanlığı" yazılmaz (mülga 1050 ve uygulama adları).
6. **Yazım.** Banka metni "malî", "mahallî", "merkezî" yazar; partide tek yazım tutulur ve kanun adı kısa biçimiyle "5018 sayılı Kanun'a göre," diye açılır (kullanıcı tercihi). Madde numarası köke yazılmaz.
7. **Oran, tutar, tarih yok.** Kökte, şıkta ve açıklamada.
8. **Vaka yok.** Bu partide vaka kurulmaz (§6 madde 11 ve 14). [K→K] koşulu soyut kalır.
9. **Olumsuz kök** partide en çok bir (#4). "Hangisi doğrudur" kökü yok.
10. **Açıklama.** Anayasa md 160–161'in değerlerini (yetmiş beş gün, altı ay, TBMM adına) yazmaz; komşu hüküm yalnız varlığıyla anılır.
11. **Önce bankaya bak.** `5018-mevcut-sorular.txt` bir sorudur; asıl tarama `anayasa-mevcut-sorular.txt` (bütçe, kesin hesap, Sayıştay), `5393-` ve `5302-mevcut-sorular.txt` (faaliyet raporu, bütçe, encümen) içinde yapılır.

### Gözcü kontrol listesi
1. Soru §6'daki listeye değiyor mu (cetvel içeriği, eski kurum adı, oran, takvim, Anayasa ile örtüşen değer doğru şıkta)?
2. Kör çözüm: "Cumhurbaşkanı", "Hazine ve Maliye Bakanlığı", "Sayıştay", "TBMM", "Bakan" varsayılanlarıyla ya da "en kapsamlı şık"la bulunan soru var mı?
3. Doğru cevap banka metninin tek bir cümlesine kilitleniyor mu; ikinci bir fıkra (ör. 64/5 son cümle, 33/1 son cümle) ikinci doğruyu doğuruyor mu?
4. Şık takımında iç içe unvan, kökte doğru şıkkın adını yankılayan sözcük var mı?
5. Mevzuat gözcüsü: soru 703 sonrası metne mi dayanıyor; açıklamada metin dışı yönetmelik, uygulama adı ya da kurum adı var mı?
6. Kalite gözcüsü `-benzer.txt`'te Anayasa md 160–161, 657 md 12–13, 5393 ve 5302 bütçe/faaliyet raporu sorularına ayrıca bakar.
7. Parti düzeyi: aynı unvan birden çok soruda doğru şık mı; olumsuz kök birden fazla mı?

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. `mevzuat/5018.txt` resmî konsolide metinle sözcük sözcük aynıdır; düzeltme gerekmiyor. Eksikler biçimsel: madde başlıkları, kısım ve bölüm adları, dipnot işaretleri. Bazı maddelerde (12, 38, 46, 65, 70, 75, 76, Ek 3, Ek 5–7, Ek 9, geçici maddelerin çoğu) satır sonu kırıkları kalmış; içerik etkilenmiyor.
2. **Cetveller bankada yok.** (I)–(IV) sayılı cetveller `5018.txt`'e alınmamış. Bankadaki tek 5018 sorusu ([122]) ve başka konularda kayıtlı (III) sayılı cetvel soruları bu cetvellere dayanıyor; madde bağı kurulamaz. [122]'nin beş şıkkı resmî cetvelle karşılaştırıldı: anahtar doğru (Jandarma Genel Komutanlığı (I) sayılı cetvelin 32. sırasında).
3. **Eski bakanlık adı (resmî metinde de böyle):** "Çevre ve Şehircilik Bakanlığı / Bakanı" md 10/1, 31/2, 33 son fıkra, 41/2, 45/1, 45/3, 46/1, 47/2, 49/6'da geçiyor. Bakanlığın adı 2021'de "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı" oldu; (I) sayılı cetvelin 11. sırası yeni adı taşıyor, madde metinleri güncellenmemiş. Konu özeti, madde özeti ya da bilgi kartı bu maddelerden üretilirse ad sorunu doğar.
4. **md 49/3 son cümle "Maliye Bakanlığınca çıkarılacak yönetmelikle"** diyor; aynı fıkranın başında "Hazine ve Maliye Bakanlığı" yazıyor. 703 ibare değişikliği bu cümleyi kapsamamış; resmî metin de böyle.
5. **md 83 "Bu Kanun hükümlerini Bakanlar Kurulu yürütür."** Resmî metin de böyle; güncellenmemiş.
6. **md 2/3 "… 68 ve 76 78 ncı maddelerine tâbidir."** 5436 ile "78" eklenirken bağlaç bozulmuş; resmî metin de böyle. Madde listesi okunaklı değil.
7. **Diğer eski adlar:** md 27/h "Milli İstihbarat Teşkilatı Müsteşarlığı"; md 60 son fıkra "Öğrenci Seçme ve Yerleştirme Merkezi" (aynı fıkrada "ÖSYM" de var); md 62/1-d "olumsuz sicil" (sicil sistemi 2011'de kaldırıldı); md 78/2 "İstanbul Menkul Kıymetler Borsası". Geçici 1–21'in tamamında "Maliye Bakanlığı", "Başbakanlık" dönemi adları duruyor (geçici hüküm oldukları için 703 işlememiş).
8. **md 11/1 son cümle** bakanlıklarda üst yöneticiyi "Cumhurbaşkanı tarafından belirlenir" diye bırakıyor; kimin belirlendiği metinde yok. Bu konuda yazılacak her içerik metin dışı bilgiye dayanır.
9. **md 14 iptal** (AYM, RG 4/6/2024). Banka metni iptal notunu taşıyor; maddenin eski içeriğine dayanan özet ya da kart varsa eskimiştir (kontrol edilmedi).

**Sorular**

| Soru | Bulgu | Öneri |
|---|---|---|
| Resmî [380] (2020 Misyon Koruma): "özel bütçeye tabi idare" → Yükseköğrenim Kredi ve Yurtlar Kurumu | Kurum bugünkü (I)–(IV) sayılı cetvellerin hiçbirinde bu adla yer almıyor (resmî metinde "Yükseköğrenim" ve "Kredi ve Yurtlar" araması boş). Soru bankada yayındaysa cevap eskimiş olabilir; kurumun hangi tarihte cetvelden çıktığı **doğrulanmadı**. Bu soru `5018-mevcut-sorular.txt`'te yok; bankada başka konuda kayıtlı olup olmadığına bakılmadı (veritabanı sorgulanmadı). | Bankada varsa denetim hattına alınsın |
| Resmî [384] (2020 Misyon Koruma): "genel bütçeye tabi idare" → Meteoroloji Genel Müdürlüğü | (I) sayılı cetvelin 39. sırasında; güncel | — |
| Bankadaki [122] | Anahtar doğru; madde etiketi yok (bağlanacak madde bankada yok) | Cetveller bankaya alınırsa etiketlenebilir |

**Emin olunamayanlar**
- md 12/4'teki "özel bütçe" tanımıyla resmî [380]/[384]'ün cevapları arasında tutarsızlık aranmadı; cetvel içeriği kapsam dışı bırakıldı.
- Anayasa dosyasındaki 162 etiketsiz soru yalnız anahtar sözcükle tarandı (bütçe, kesin hesap, Sayıştay, ödenek, harcama, malî yıl). "Üst yönetici", "iç denetim", "kamu zararı" için sıfır eşleşme var; başka sözcükle yazılmış bir soru gözden kaçmış olabilir.
- Yuva 2'de "mahallî idarelerde meclislerine karşı sorumluluk" hükmünün 5302 ve 5393'teki vali / belediye başkanı hükümleriyle çelişen bir okuması olup olmadığı yalnız anahtar sözcük düzeyinde kontrol edildi; 5302 ve 5393 analistlerinin raporlarıyla karşılaştırılmalı.
