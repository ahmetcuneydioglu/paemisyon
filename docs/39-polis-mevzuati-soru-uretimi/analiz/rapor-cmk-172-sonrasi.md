# Ceza Muhakemesi Kanunu md 172 ve sonrası: sınav ve kaynak analizi (5271b)

Doc 39 / Ek 19, 24 Kas 2026. Kapsam: 5271 sayılı CMK md 172–335, Ek 1, Geçici 1–8 (kamu davasının açılması, kovuşturma, karar ve hüküm, mağdur/katılan, özel yargılama usulleri, uzlaştırma, kanun yolları, yargılama giderleri, çeşitli hükümler). Md 1–171 başka analisttedir; orada yuva açılmadı. Kaynaklar:
- `mevzuat/5271.txt` (349 madde başlığı; kapsamımda 174'ü: md 172–335, 308/A, Ek 1, Geçici 1–8);
- `mevzuat/5271-madde-kapsam.txt`, `mevzuat/5271-mevcut-sorular.txt` (dosya başlığı 699 soru; boş satırla ayrıştırınca 703 blok: md 172+ etiketli 241, Ek/Geçici etiketli 2, etiketsiz 113; etiketsizlerin ≈18'i kapsamımdadır);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: **CMK dersi bu iki korpusta yok** (yalnız iki sınır atfı: 5326 md 29 sorusu ve bir "5271 sayılı CMK" şıkkı). PAEM'in CMK'yı nasıl sorduğu bankadaki resmî üsluplu sorulardan çıkarıldı (§1);
- komşu taban: `mevzuat/5395.txt` (md 35, sosyal inceleme), `rapor-polis-mevzuati.md` §2–§9, `rapor-5326-kabahatler.md` (biçim).

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/cmk-b/indirilen/5271-iframe.html`, `5271.pdf`; PDF üretim tarihi 5/10/2026). HTML düz metne çevrildi (`tur19/cmk-b/resmi.txt`, betik `betik/duz.py`) ve banka metniyle md 172'den sona madde madde, sözcük sözcük karşılaştırıldı (`betik/karsilastir.py`, çıktı `fark.txt`). Banka soruları `betik/sorular.py` + `betik/ara.py` ile etiket ve anahtar sözcükle tarandı. Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı/oran · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer; kök olguyla tek hükme kilitlenir. **⚑ metinde yok**: metin dışı bilgi (öğreti, başka kanun, içtihat); ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluğa doğrudan değen hüküm. **YENİ** son üç yılda değişen ve bankada ölçülmemiş unsur.

## 0. Özet tablo

| Kapsam | Bankada (etiketli) | Etiketsiz ilgili | En dolu maddeler | Sorusuz dolu madde | PAEM üsluplu soru (ilk 45 kayıt) | Önerilen yuva | Beklenen KABUL |
|---|---|---|---|---|---|---|---|
| md 172–335, Ek 1, Geçici | 243 | ≈18 | 223 (20), 253 (13), 174 (10), 231 (10), 250 (7), 268 (7), 173 (6), 286 (6) | 56 (200 karakteri aşan 135 maddeden; çoğu duruşma, temyiz ve yenileme usulü: düşük değer; etiketsiz sorular nedeniyle kesin değil) | 5: md 223, 234, 250, 331, 332 | **16** (üç parti: 6 + 5 + 5) + 13 yedek | **9–11** |

- **Banka bu kapsamda da dolu, ama doluluk eşit dağılmamış.** Kanun yolu süreleri (7499 sonrası "iki hafta", tebliğden başlama), iddianamenin iadesi, hüküm türleri (md 223), HAGB'nin çekirdek değerleri (iki yıl, beş yıl, bir yıl, istinaf), seri/basit yargılamanın kapsamı ve uzlaştırma katalogu defalarca ölçülmüş; bu kümelerde **yuva açılmadı** (§2, §6).
- **PAEM'in bu kapsamdaki davranışı (çıkarım, §1).** Dosyanın başındaki resmî üsluplu 45 kaydın yalnız 5'i md 172 sonrasındandır; PAEM CMK'yı ağırlıkla soruşturma ve koruma tedbirlerinden soruyor. Md 172 sonrasında sorduğu: mağdurun hakları (liste, evre ayrımı), seri muhakeme ("ile ilgili hangisi yanlıştır"), hüküm türü (koşul → karar), tek süre (md 332) ve tek merci (md 331). Mahkeme içi usul (duruşma, temyiz incelemesi, yenileme) sorulmamış.
- **Asıl boşluk yeni değişikliklerde.** 2024–2026'da kapsamımdaki 30'dan fazla maddeye dokunuldu (7499, 7531, 7532, 7533, 7571, 7589, 7593 ve beş AYM kararı). Banka süre değişikliklerini (7499) işlemiş; ama **7593 (174/1-e), 7589 (231, 247/3), 7571 ve 7531 (253/3, 253/19), 7532 (236/9)** ile gelen unsurların hiçbiri ölçülmemiş. 5326 raporundaki PAEM gözlemi (yeni değişen hükmü sorar) bu yuvaları en değerli kılar.
- **İkinci boşluk kolluğa değen ama sorusuz kalmış hükümlerde:** Ek 1 (kolluk görevlilerine yönelik özel hükümler; sıfır soru), md 236/4–9 (mağdur çocuğun ve cinsel suç mağdurunun beyanının merkezde alınması; sıfır soru), md 332/2 (bilgi isteme yazısına uymamanın sonucu; yalnız süre ölçülmüş).
- **Dürüst sayım.** Kestirmesiz kurulabilen, bankada ölçülmemiş ve sınav değeri taşıyan yuva **16**'dır (Y değerli 9, O değerli 7). Beklenen KABUL 9–11. Yedeklerin çoğu mahkeme içi ayrıntıdır; yedekten soru yazmak zorunlu değildir. Md 226'da (ertelenmiş AYM iptali, 16/4/2027) ve 250/13'te (iptal 3/9/2026'da yürürlüğe girdi) yuva açılmadı.
- **Metin.** Banka metni md 172'den sona resmî metinle **sözcük sözcük aynıdır**; fark yalnız madde başlıkları, kitap/kısım/bölüm adları ve dipnot işaretleridir (174 maddenin 168'inde yalnız bu fark; 6'sında hiç fark yok). Satır içi "(Değişik: …)", "(Ek: …)", "(İptal: …)" notları bankada da duruyor; **dipnotla işlenen** değişiklik ve iptaller (ibare değişiklikleri, "(…)" ile gösterilen AYM iptalleri, ertelenmiş iptal) bankada görünmüyor (aşağıda tablo).
- **Ters ayırt etme riski** (§5). Bilmeyen aday şu sezgilerle doğruyu bulur:
  - "soruşturma evresinde her şeyi Cumhuriyet savcısı yapar";
  - "mağdur çocuk söz konusuysa uzman bulunur, kayıt alınır";
  - "özel usule gelmeyen o usulden vazgeçmiş sayılır";
  - "uzlaşma olduysa dosya kapanır";
  - "iyi hâlli geçen denetim süresinin sonunda dava düşer";
  - "kolluğa ilişkin soruşturmayı savcı bizzat yapar".

  Soru bu sezgileri kıran olguyla kurulur ya da şıklar aynı karar uzayının yakın üyelerinden seçilir; kırılamıyorsa yazılmaz.

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| **Ek 1** | Kolluk görevlileri hakkındaki sayılı suç iddialarının soruşturma usulü, davanın ve kanun yolu incelemesinin niteliği | **0** | 5271b-p3 #1 |
| **231/14** (7589) | HAGB hükümlerinin uygulanmayacağı suçlar; kamu görevlisinin görevi sebebiyle işlediği suçlara ilişkin unsur | **0** (HAGB 10 soru; bu fıkra yok) | 5271b-p2 #1 |
| **236/5–8** | Belirli cinsel suçların mağdurlarının soruşturma evresindeki beyanı: kim, nerede, nasıl alır; kayıt, rıza, tutanak | **0** (236/1–3 üç kez) | 5271b-p3 #2, #3 |
| **174/1-e** (7593) | Çocuk şüpheli dosyasında iddianamenin iade nedeni; çocuk şube evrakının eksiği doğrudan iade sebebi | **0** (174 on soru; (e) yok) | 5271b-p1 #1 |
| 250/2 | Seri muhakeme usulü hakkında şüpheliyi bilgilendirme (savcı veya kolluk) | 1 (doğru önerme olarak basılmış) | sorulmaz; köke ve şıklara girmez |
| **332/1 ikinci cümle, 332/2** | Savcı/hâkim/mahkemenin yazılı bilgi istemine uymamanın sonucu | 2 soru yalnız süreyi ölçüyor | 5271b-p3 #4 |
| 233/2 (7331) | Mağdur ve şikâyetçinin çağrılması ve zorla getirilmesi | 0; ama 236/1 üç kez basılmış ve cevabı çağrıştırıyor | yedek |
| 247/1–2, 248 | Kaçak: tanım, ilan, zorlama amaçlı elkoyma, yoklukta tutuklama | 4 soru (katalog, evre, tutuklama) | yedek (tanım; A gaip) |
| 253/4–6 | Uzlaşma teklifi usulü (2016'dan beri büro/uzlaştırmacı; kolluk teklif yapmaz) | 7 gün iki kez | sorulmaz; "kolluk teklif eder" yalnız çeldirici olur (6763 öncesi lafız dipnot 107'de doğrulanıyor) |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi (PDF 5/10/2026 tarihli; cetvelin son satırları 7593 ve 3/9/2026'da yürürlüğe giren AYM kararı). Banka metni md 172–335, Ek 1 ve Geçici 1–8'in tamamında resmî gövdeyle sözcük sözcük aynı çıktı. Kesik, kaymış ya da eksik fıkra yok. Farklar: (a) madde başlıklarının bir kısmı ve bütün kitap/kısım/bölüm adları bankada yok; (b) dipnot işaretleri ([66]–[150]) yok; (c) satır kırılmasından doğan boşluklar ("KHK- 676/4"). Resmî sayfanın sonundaki "5271 sayılı Kanuna işlenemeyen hükümler" bölümü (değiştiren kanunların geçiş hükümleri) bankada yok.

**Resmî değişiklik cetveli: son üç yılın kapsamımdaki satırları (sayfanın sonundaki liste, aynen)**

| Değiştiren | Madde (kapsamımdakiler) | Yürürlük |
|---|---|---|
| 7445 | 193, 231, 308/A | 5/4/2023 |
| AYM 26/7/2023, E. 2023/43, K. 2023/141 | 253 | 18/10/2023 |
| AYM 22/3/2023, E. 2022/145, K. 2023/59 | 247 | 10/2/2024 (dokuz ay ertelemeli) |
| 7499 | 231, 247, Geçici 6 | 12/3/2024 |
| 7499 | 173, 251, 252, 268, 272, 273, 275, 276, 277, 291, 293, 294, 295, 296, 297, 308, 308/A, 319, 320 | 1/6/2024 |
| 7531 | 253, 254, Geçici 7 | 14/11/2024 |
| 7532 | 226, 236 | 27/11/2024 |
| 7533 | 250 | 30/11/2024 |
| AYM 5/11/2024, E. 2024/66, K. 2024/188 | 250, 251 | 10/3/2025 |
| AYM 27/3/2025, E. 2024/197, K. 2025/86 | Geçici 7 | 29/5/2025 |
| 7571 | 250, 253, 280, Geçici 8 | 25/12/2025 |
| **7589** | **231, 247, 308** | **31/7/2026** |
| **7593** | **174, 253** | **18/8/2026** |
| AYM 10/9/2025, E. 2025/51, K. 2025/184 | 250 | 3/9/2026 (dokuz ay ertelemeli) |
| **AYM 26/3/2026, E. 2025/18, K. 2026/66** | **226** (dipnot 74) | **16/4/2027: henüz yürürlükte değil** |

- Görevde verilen 7550 cetvelde yok; kapsamımdaki hiçbir maddeye dokunmamıştır (cetvele göre). 7528 yalnız md 100'e dokunur (kapsam dışı).
- Görevde anılan md 286 için son üç yılda değişiklik ya da iptal kaydı yok; son satır 7418 (18/10/2022, 286/2-a'ya 217/A eklenmesi). 286/2-d'deki AYM iptali 2018 tarihlidir ve 7165 ile yeniden düzenlenmiştir.

**Dipnotlar ve bugünkü metin**

| Hüküm | Resmî şerh ya da dipnot | Bugünkü metin | Kullanım |
|---|---|---|---|
| 172/3 | [66]: 7145 (2018) "dostane çözüm ya da tek taraflı deklarasyon sonucunda düşme" ekledi | bankada işlenmiş | 5271b-p1 #6 |
| 173/1 | [69]: **7499 "onbeş gün" → "iki hafta"**; başlangıç tebliğ | "iki hafta" | Bankada üç kez. "On beş gün" yalnız çeldirici. Geçici 6/1-b: 1/6/2024 öncesi kararlara eski süre; sorulmaz. |
| **174/1-e** | satır içi: **Ek: 8/8/2026-7593/4** | bent yürürlükte (18/8/2026) | 5271b-p1 #1. Bankadaki on soru (a)–(d) bentleriyle sınırlı; "iade nedenleri dört tanedir" varsayan eski önermelerle çelişen soru görülmedi. |
| 193/2 | satır içi: Değişik 7445 | mahkûmiyet, ceza verilmesine yer olmadığı ve güvenlik tedbiri dışında karar → yoklukta bitirilebilir | Bankada ölçülmüş (bir "yanlıştır"). Sorulmaz. |
| **226/4 üçüncü cümle** | [74]: **AYM iptali; 16/4/2027'de yürürlüğe girecek** | cümle bugün yürürlükte, ama ömrü belli | **Yuva AÇILMAZ.** 226'nın hiçbir fıkrası doğru şık, çeldirici ya da açıklama olmaz. |
| 227/2 | [75]: 7413 (2022) "hâkim ve savcı yardımcıları" ekledi | bankada işlenmiş | Bankada ölçülmüş; sorulmaz. |
| **231/5–14** | satır içi: 7499 (12/3/2024) (12) ve (14)'ü değiştirdi; **7589 (31/7/2026) (5)–(14)'ün tamamını "Değişik" olarak yeniden yazdı** | bankadaki gibi | 7589 öncesi lafız resmî sayfada yok: **hangi sözcüğün değiştiği doğrulanamadı.** Bu yüzden: (a) "7589 ile ne değişti" sorusu yazılmaz; (b) eski lafızdan çeldirici üretilmez (aşağıda "Eski değerler"); (c) yalnız bugünkü metnin bankada ölçülmemiş cümleleri sorulur: 231/7, 231/9, 231/10, 231/14 (5271b-p2 #1–#3). |
| 231 başlık | [76] | — | Banka başlığında dipnot artığı var ("…geri bırakılması76"); bkz. Şüpheli metin noktaları. |
| 233/2 | [78]: 7331 (2021) "ve zorla getirme" ekledi | bankada işlenmiş | yedek |
| 234/1 a-3, b-5; 239/1 | [79], [81]: 7406 (2022) suç listesini genişletti | bankada işlenmiş | Bankada iki kez (biri eski lafızla: Şüpheli noktalar). Sorulmaz. |
| 234/1 b-3 | [80]: AYM 2012, "vekili aracılığı ile" iptal | bankada işlenmiş | Bankada ölçülmüş. |
| **236/9** | satır içi: **Ek 7532 (27/11/2024)** | yürürlükte | 5271b-p3 #3'ün önerme havuzunda; tek başına yedek. |
| **247/3** | satır içi: AYM iptali (10/2/2024) → 7499 yeniden düzenleme → **7589 değişik (31/7/2026)** | bankadaki gibi (üç cümle) | Bankada yalnız "mahkûmiyet" unsuru ölçülmüş. 7589 öncesi lafız sayfada yok: **doğrulanamadı**; yedek (p2), yalnız bugünkü cümleyle. |
| 247, 248 | [82]–[88]: 6763 ve KHK 680 ekleri (soruşturma evresi, savcı, sulh ceza hâkimi) | bankada işlenmiş | — |
| **250/1 a-2** | [89]: **7571 "(madde 170)" → "(madde 170, birinci ve üçüncü fıkra)"** | bankada işlenmiş | Katalog bankada üç kez ölçülmüş ve iki yılda iki kez değişti: **liste öğesi sorulmaz.** |
| **250/1-b** | [90]: **7533 "birinci, üçüncü ve beşinci fıkraları" → "üçüncü fıkrası"** (6136 md 13) | bankada işlenmiş | aynı |
| 250/4, 250/9 | [91], [92]: 7331 (2021) | bankada işlenmiş | 250/4'ün zincirleme suç unsuru bankada ölçülmüş; oran ölçülmemiş (5271b-p2 #4). |
| **250/12** | [93]: **AYM iptali: "ile sağır ve dilsizlik"** (10/3/2025) | "(…)" | Bankada iki öncüllü soru iptale göre güncellenmiş. Sorulmaz; **223/3-a'da "sağır ve dilsizlik hali" duruyor**, iki hüküm karıştırılmaz. |
| **250/13** | [94]: **AYM iptali: "ya da başka bir nedenle şüpheliye ulaşılamaması"** (3/9/2026'da yürürlüğe girdi) | "(…)"; kalan: adreste bulunmama veya yurt dışında olma | **Yuva AÇILMAZ** (iptal on bir haftalık; yeniden düzenleme beklenir). Aynı ibare 253/6'da (uzlaştırma) **duruyor**; ikisini ayırt ettiren soru da yazılmaz. |
| 251/2 | [95]: 7499 "on beş gün" → "iki hafta" | "iki hafta" | Bankada üç kez. |
| **251/7** | [96]: **AYM iptali: "sağır ve dilsizlik"** (10/3/2025) | "(…)" | Bankada bir öncüllü soru güncel. Sorulmaz. |
| 252/2–7 | satır içi: 7499 (1/6/2024) | bankadaki gibi | Bankada iki "yanlıştır" sorusu yeni rejimi ölçüyor. Sorulmaz. |
| **253/1-c** | [102]: **7593 "suça sürüklenen" → "adli süreçteki"** (18/8/2026) | "adli süreçteki çocuklar" | Terim değişikliği soru konusu olmaz. Yeni soruda eski terim hiç kullanılmaz. Bentteki eşik bankada ölçülmemiş (yedek). |
| **253/1 b-7** | [101]: **7571 "(madde 155)" → "(üçüncü fıkra hariç, madde 155)"** | bankada işlenmiş | Katalog; sorulmaz. |
| **253/3 ilk cümle** | [104]: 7406 ısrarlı takip ekledi. [105]: **7531 hakaret (125/2) ekledi.** [106]: **7571 "(125 inci maddenin ikinci fıkrası)" → "(madde 125)"** | cinsel dokunulmazlığa karşı suçlar, ısrarlı takip (123/A), hakaret (125) | Bankada cinsel taciz ve ısrarlı takip ölçülmüş; **hakaret unsuru ölçülmemiş.** 5271b-p1 #2. |
| **253/3 son cümle** | satır içi: **Ek cümle 7571 (25/12/2025)** | önödeme + uzlaştırma kapsamındaki suçların aynı mağdura karşı birlikte işlenmesi | 5271b-p1 #3. Geçici 8: yürürlük tarihinde uzlaşma sağlanmış dosyalara uygulanmaz (geçiş hükmü; sorulmaz). |
| 253/4 | [105]: **7531 "üç gün" → "yedi gün"**. [107]: 6763 teklifi savcı/kolluktan alıp büro/uzlaştırmacıya verdi | "yedi gün" | Bankada iki kez. "Üç gün" yalnız çeldirici. |
| 253/12 | [98]: 7188 "en çok yirmi gün daha" → "her defasında yirmi günü geçmemek üzere en fazla iki kez" | bankada işlenmiş | Otuz gün üç kez ölçülmüş; uzatma ölçülmemiş (yedek). |
| **253/19** | [109]: AYM iptali (18/10/2023): "Uzlaşmanın sağlanması halinde … tazminat davası açılamaz;". [110]: **7531 cümleyi "uzlaşma anında tespit edilemeyen veya uzlaşmadan sonra ortaya çıkan zararlar hariç" kaydıyla yeniden ekledi** | bankada "(…)" + yeni cümle | Fıkranın hiçbir cümlesi bankada ölçülmemiş. 5271b-p1 #4 (ilk iki cümle); son cümleler yedek. |
| 253/24 | [111]: 7531 "avukatların veya hukuk öğrenimi görmüş kişilerin" → "hukuk fakültesi mezunlarının" | bankada işlenmiş | Teşkilat ayrıntısı; sorulmaz. Bankadaki bir yanlış şık ("10 yıl kıdemli avukat") etkilenmiyor. |
| **254/2** | satır içi: **Değişik 7531 (14/11/2024)** | def'aten → düşme; ileri tarih/taksit/süreklilik → durma | Bankada bir "yanlıştır" sorusu yeni metni ölçüyor. Geçici 7/4 eski metinde HAGB bulunduğunu doğruluyor: "hükmün açıklanmasının geri bırakılması" bu bağlamda **çeldirici olabilir**. |
| 268/1, 273, 276, 277, 291, 296, 297, 319, 320 | [113], [115], [116], [133]–[135], [145], [146]: **7499 süreleri "iki hafta" yaptı; istinaf ve temyizde başlangıç "hükmün gerekçesiyle birlikte tebliği"**; 273/2, 275/2, 291/2, 293/2, 295 mülga | bankadaki gibi | **Tükendi:** bankada on beşten fazla soru (tarih hesabı, başlangıç anı, karşılaştırma). "Yedi gün", "on beş gün", "tefhim" yalnız çeldirici. |
| 272/3-a | [114]: 7499 "üçbin" → "onbeşbin" TL | "onbeşbin Türk Lirası dâhil" | TL eşiği: sorulmaz, çeldirici de olmaz. |
| 280/1-d | [123], [124]: 696 KHK ile gelen ibareyi **7571 geri aldı** | "maddede" | Mahkeme içi; sorulmaz. |
| **308/1, 308/4** | satır içi: **Değişik/Ek 7589 (31/7/2026)** | üç ay; yargı yeri belirlenmesi ve görevsizlik kararları hariç; istemde bulunabilecekler | Bankada süre iki kez ölçülmüş ve güncel. 7589'un geçiş hükmü (değişiklik yalnız yürürlükten sonra teslim edilen dosyalara uygulanır) bankada yok. Yargıtay usulü: yuva açılmadı. |
| 308/A/1 | [140]: AYM 2022, "sanığın aleyhine itirazlar" yönünden iptal → 7445 cümleyi yeniden yazdı. [141]: 7499 "otuz gün" → "bir ay", "yedi gün" → "iki hafta" | bankadaki gibi | Bankada üç öncüllü soru. Sorulmaz. |
| Geçici 5 | [147]–[149]: AYM'nin üç "yönünden" iptali (basit yargılama ve seri muhakeme yönünden) | bankada görünmüyor | Geçici madde; sorulmaz. |
| Geçici 7/2 | satır içi: AYM iptali (29/5/2025) | bankada işlenmiş | sorulmaz |
| 331/2, 331/3, 335, 248/2-c | — | "Hâkimler ve Savcılar **Yüksek** Kurulu"; "Meşhud Suçların Muhakeme Usulü Kanunu"; "Bakanlar Kurulu"; "Bankalar Kanununun 22 nci maddesi" | Eski ad ve atıflar resmî metinde de duruyor. Bu ibareler ölçülen unsur, şık ya da açıklama olmaz. Bankadaki md 331/2 sorusunun doğru şıkkı güncel adla ("Hâkimler ve Savcılar Kurulu") yazılmış ⚑. |

**Şüpheli sayılan ve yuva açılmayan hükümler:** md 226 (ertelenmiş iptal); 250/13 (taze iptal); 250/1 ve 253/1-b katalogları (iki yılda üç ibare değişikliği); 231'in 7589 öncesiyle karşılaştırma gerektiren her açısı; 308 (geçiş hükmü bankada yok); bütün geçici maddeler.

**Eski değerler: yalnız çeldirici olabilir, doğru şık olmaz**

| Eski değer | Yer | Dayanak | Not |
|---|---|---|---|
| on beş gün (KYOK'a itiraz) | 173/1 | dipnot 69 | 174/1 ve 232/3'teki "onbeş gün" yürürlükte ✱ |
| on beş gün (basit yargılamada beyan) | 251/2 | dipnot 95 | |
| üç gün (uzlaşma teklifine cevap) | 253/4 | dipnot 105 | 268/2 ve 270/2'deki "üç gün" yürürlükte ✱ |
| yedi gün; "hükmün açıklanmasından itibaren" | 268, 273, 276, 291, 296, 297, 319, 320 | dipnot 113–146 | 305'teki "yedi gün" yürürlükte ✱ |
| otuz gün (BAM başsavcılığı itirazı) | 308/A | dipnot 141 | |
| teklifin savcı ya da kolluk eliyle yapılması | 253/4 | dipnot 107 | |
| "en çok yirmi gün daha" | 253/12 | dipnot 98 | |
| kovuşturmada uzlaşma → HAGB | 254/2 | Geçici 7/4 | |
| "sağır ve dilsizlik" (seri/basit usul engeli) | 250/12, 251/7 | dipnot 93, 96 | **Kullanılmaz:** 223/3-a ve 234/2'de aynı ibare yürürlükte; çeldirici olarak bile iki okumalı |
| "suça sürüklenen çocuk" | 253/1-c | dipnot 102 | Hiç kullanılmaz (terim) |
| **7589 öncesi md 231 ve 247/3 lafzı; 7589 öncesi 308/1 süresi** | — | resmî sayfada yok | **Doğrulanamadı: çeldirici bile yapılmaz.** "Sanığın kabulü" şartı Geçici 6/2-d'de anıldığı için bilinen tek eski unsurdur; o da bankada ölçülmüş. |

---

## §1 Resmî sorular

Resmî korpusta CMK dersi yoktur. Bankadaki dosyanın ilk 45 kaydı resmî sınav üslubundadır ("5271 sayılı Ceza Muhakemesi Kanunu’na göre, “…” ile ilgili aşağıdakilerden hangisi yanlıştır?"; tam kanun adı; tırnaklı madde başlığı; beş şık, birkaçı dört). Kaynak etiketi dosyada bulunmadığından hangi sınava ait oldukları **doğrulanamadı**; aşağıdaki çıkarım üsluba dayanır.

| Kayıt | Hüküm | Açı | Kök | Çeldirici türü | Zorluk |
|---|---|---|---|---|---|
| #10 | 332/1 | S | doğrudan, "kaç gün içinde"; yazıyla, artan | sayı dizisi (yedi, on, on beş, yirmi, otuz) | kolay |
| #14 | 234/1-a | K, A | "hangisi soruşturma evresindeki haklarındandır" | aynı maddenin (b) bendi (kovuşturma evresi hakları) | orta (evre ayrımı) |
| #19 (4 şık) | 250/2, 3, 11, 12 | Ş | tırnaklı başlık, "yanlıştır" | makam değiştirme (savcı → hâkim) | kolay/orta |
| #30 | 331/2 | M | doğrudan, uzun kök | benzer makam (Adalet Bakanlığı, Yargıtay Başsavcılığı) | orta |
| #37 (4 şık) | 223/4-a | Sn [K→K] | koşul kökte (etkin pişmanlık) → hüküm türü | aynı karar uzayı (beraat, düşme, ret) | orta |

**Çıkarım.**
- Kapsam payı: 45 kaydın 5'i (%11). Aynı blokta md 2, 91, 127, 139, 142, 38/A ikişer–üçer kez geçiyor: ağırlık soruşturma ve koruma tedbirlerinde.
- Md 172 sonrasında beş sorunun dördü farklı açıda: süre, merci, evre ayrımı, koşul → karar. Yalnız biri "yanlıştır" önermesi. Vaka yok.
- [K→K] kalıbı (#37) ve evre ayrımı (#14) bu kapsamın en verimli iki kalıbıdır; ikisi de aynı karar uzayından şık kurar.
- Sorulmayanlar: iddianame ve iadesi, HAGB, uzlaştırma, kanun yolları, yargılama giderleri. Bunları banka başka kaynaklardan (çoğu dört–beş şıklı fakülte/deneme üslubu, "5271 sayılı Ceza Muhakemesi Yasası'na göre" kökü) doldurmuş.

## §2 Bankada ölçülenler (yeniden sorulmaz)

Yalnız yuva açmayı düşündüğüm ya da açmamaya karar verdiğim kümeler. Sayılar etiketli + anahtar sözcükle bulunan etiketsiz sorulardır.

| Hüküm | Açı | Kaç kez · ne ölçülmüş | Açık kalan · karar |
|---|---|---|---|
| 172/1 ilk cümle | K | 4: KYOK'un iki nedeni (vaka, öncüllü, tanım); etiketsiz #329 | **172/1 ikinci cümle (bildirim) ölçülmemiş** → yedek |
| 172/2, 173/6 | Ş, Sn | 4: yeni delil + sulh ceza hâkimliği kararı (vaka; doğru/yanlış önermeler) | tükendi |
| 172/3 | S, Sn | **0** | 5271b-p1 #6 |
| 173/1 | S, M | 6: iki hafta (tarih hesabı dahil), merci, itiraz hakkı kimde | tükendi |
| 173/2, 173/3 (soruşturmanın genişletilmesi), 173/4, 173/5 | Ş | 173/2 iki kez anahtar; 173/3'ün genişletme cümlesi iki kez yanlış önerme; 173/4 doğru önerme; 173/5 üç kez | 173/3'ün "giderlere mahkûm" unsuru ölçülmemiş (D; yedek değil) |
| 174/1 süre, (a)–(d), 174/2, 174/3, 174/4 son cümle, 174/5 | S, Ş, İ | 10: on beş gün üç kez; hukuki nitelendirme; uzlaştırma uygulanmadan düzenleme (vaka); izin/talep; "kabul edilmiş sayılır"; yeniden iade yasağı üç kez; itiraz yalnız savcıda | **174/1-e ölçülmemiş** → 5271b-p1 #1. Madde bunun dışında tükendi. |
| 175, 176 | K, S | 175 iki kez (kamu davası iddianamenin kabulüyle açılır; etiketsiz #111, #311 dahil); 176/4 bir hafta **beş kez** | tükendi |
| 182–222 (duruşma) | çeşitli | ≈45 soru: kapalılık (185, 187), hazır bulunma (188, 191, 193, 194, 196 dört kez, 198 üç kez), doğrudan soru, disiplin (203), deliller (206, 209, 210), tutanak | Mahkeme içi; yuva açılmadı. Sorusuz maddeler (177–183, 189–190, 192, 195, 197, 204, 208, 211–215, 220–221) düşük değerli. |
| 223 | Sn, K | **20**: bütün hüküm türleri, CVYO'nun iki grubu, durma, davanın reddi, beraat nedenleri, 223/9 | tükendi |
| 224, 227, 229, 232/3 | K, S | 1–2'şer | tükendi ya da düşük |
| 226 | — | 2 + bir güncel soru (yanlış etiketli; Şüpheli noktalar) | **yuva açılmaz** |
| 231/5 (iki yıl; müsadere hariç), 231/6-a ve b (önerme), 231/8 (beş yıl iki kez; bir yıl; denetim süresinde ikinci HAGB yasağı iki kez basılmış), 231/11 son cümle, 231/12 (istinaf; inceleme kapsamı), 231/13 | S, Ş, M | 10 (biri yanlış etiketli: md 305) | **Ölçülmemiş: 231/6-c, 231/7, 231/8 son cümle, 231/9, 231/10, 231/11 ilk iki cümle, 231/14** → 5271b-p2 #1–#3 |
| 233/1, 235 | K | çağrı kâğıdı iki kez doğru önerme; 235/2 iki kez, 235/3–4 bir kez | 233/2 ölçülmemiş (yedek) |
| 234/1, 234/2, 239 | K, Ş | 7: haklar listesi üç kez (evre ayrımı dahil), 234/2 bir kez, 239/1 iki kez (biri etiketsiz #695) | tükendi. 234/4 (giderler) ölçülmemiş; D |
| 236/1, 236/2, 236/3 (+ 52/3) | K, S | 3 (etiketsiz #241 dahil): yemin hariç tanıklık; bir defa dinlenme; uzman; kayıt zorunluluğu (md 52/3'ten) | **236/4–9 ölçülmemiş** → 5271b-p3 #2, #3 |
| 237, 240, 241, 242, 243 | Ş, Sn | 7 (etiketsiz #301 dahil): tüzel kişi, kanun yolunda katılma yok, katılma davayı durdurmaz, mirasçılar, savcıdan bağımsız başvuru; 241/2 | tükendi. 238 (usul) ölçülmemiş; D–O, yedek |
| 244, 245, 246 | K | 2: gaip tanımı (öncüllü), duruşma açılmaz, ihtar, güvence belgesi | tükendi |
| 247/3–4, 248/1–2, 248/5 | Ş, K | 4: sorgusuz mahkûmiyet olmaz; müdafi; katalogdan suç; elkoymanın evresi, orantı; yoklukta tutuklama | **247/1 (tanım), 247/2 (ilan ve süre), 247/3 son cümle ölçülmemiş** → yedek |
| 250/1 katalog | K | 3 (hakaret, resmî belgede sahtecilik, güveni kötüye kullanma çeldiricili) | sorulmaz (eskimeye açık) |
| 250/2, 250/3, 250/4 (zincirleme suç; yaptırımı savcı belirler), 250/7, 250/9 ilk cümle, 250/11, 250/12 | Ş | 6 (etiketsiz #19 dahil) | **Ölçülmemiş: 250/4'teki oran, 250/5–6, 250/9 son cümle, 250/10, 250/14** → 5271b-p2 #4, #5; yedek |
| 251/1 ilk cümle, 251/2 (iki hafta üç kez), 251/3 (oran yalnız doğru önerme), 251/6, 251/7, 251/8; 252/1–6 | S, Ş | 7 | Oran anahtar olarak ölçülmemiş (p2 #4'te seri muhakeme oranıyla birlikte). 251/1 ikinci cümle, 251/4 ölçülmemiş (yedek) |
| 253/1 katalog | K | 5 (şantaj, nitelikli konut dokunulmazlığı, zimmet, iftira çeldiricili; etiketsiz #702) | sorulmaz |
| 253/3 (cinsel taciz, ısrarlı takip; "aynı mağdur" unsuru) | İ | 2 | **Hakaret unsuru ve son cümle ölçülmemiş** → 5271b-p1 #2, #3 |
| 253/4 (yedi gün; yeterli şüphe; büro), 253/10, 253/12 (otuz gün üç kez), 253/13, 253/14, 253/16, 253/20, 253/21, 253/24 son cümle | S, Ş | 9 | **Ölçülmemiş: 253/1-c eşiği, 253/6, 253/7, 253/12 uzatma, 253/17, 253/18, 253/19 (tamamı), 253/22** → 5271b-p1 #4, #5; yedek |
| 254/1, 254/2; 255 | Sn | 1 "yanlıştır" (dört cümlesi doğru önerme) + 255 bir kez doğru önerme | tükendi; 255 yalnız çeldirici kaynağı |
| 256–259 | M, Ş | 3 | düşük; yuva yok |
| 260–266 | Ş, Sn | 12 (aleyhe değiştirme yasağı beş kez; vazgeçme; avukatın başvurusu; yanılma iki kez) | 262, 263 ölçülmemiş (yedek: 263/4) |
| 267–271 | S, M, Ş | 17: iki hafta dört kez; üç gün dört kez; merciler dört kez; 269/1 iki kez doğru önerme; 271 dört kez | tükendi. 270/2 ölçülmemiş; D |
| 272–297 (istinaf, temyiz) | S, K | ≈40: süreler ve başlangıç anı on kez; on beş yıl üç kez; 286 altı kez; 289 üç kez | tükendi; ayrıca mahkeme içi |
| 308, 308/A, 309–323 | S, Ş | 17 | yuva yok |
| 324–330 | Sn | 9 | mahkeme içi; yuva yok |
| 331/1 (iki kez), 331/2 | S, M | 3 | **331/4 ölçülmemiş** → 5271b-p3 #5 |
| 332/1 ilk cümle | S | 2 | **332/1 ikinci cümle ve 332/2 ölçülmemiş** → 5271b-p3 #4 |
| Ek 1 | — | **0** | 5271b-p3 #1 |

**Banka kökü sızıntıları (yeni soru bunların verdiği cevaba dayanamaz, onlara cevap da vermez):**
- #19, #489, #692 seri muhakemenin altı cümlesini doğru önerme olarak basıyor (250/2, 250/3, 250/9 ilk cümle, 250/11, 250/12). Yeni seri muhakeme sorusu bu cümleleri doğru önerme olarak yeniden yazmaz.
- #483 uzlaştırmanın kovuşturma evresindeki sonuçlarını (254/2) ve 253/20–21'i basıyor. p1 #4'ün açıklaması 254/2'yi kararın adıyla yazmaz.
- #490 "aynı mağdur" unsurunu anahtar yapıyor ve 255'i doğru önerme olarak basıyor. p1 #3 ve #5 bu iki cümleyi şık olarak kullanabilir, ama doğru şık yapamaz.
- #515 ve #498, 231/8'in ikinci cümlesini (denetim süresinde yeniden HAGB yasağı) basıyor: p2'nin önerme havuzuna girmez.
- #129, #241, #284, 236/1–3'ü ve 52/3'teki kayıt zorunluluğunu basıyor: p3 #2 ve #3 bu cümleleri doğru önerme yapmaz; 236/5–6'daki kayıt hükmü bunlarla **aynı değildir** (§5).
- #448, #201, #543, 311/1-f'deki süreyi üç kez ölçüyor: p1 #6'nın en güçlü çeldiricisi budur; açıklama 311'i değeriyle yazmaz.

## §3 Değer tablosu (yalnız aday hükümler)

Aday hükmün ölçülecek değeri bu tabloda yazılmaz; yeri ve açısı yazılır.

| Hüküm | Bankada | Değer | Açı | Not |
|---|---|---|---|---|
| **174/1-e** YENİ ◆ | 0 | **Y** | Ş, S, [K→K] | 7593 (18/8/2026). Yaş eşiği + yaptırılması gereken işlem + sonuç (iade). |
| **231/14** YENİ ◆ | 0 | **Y** | İ, K | 7589. HAGB hükümlerinin uygulanmayacağı suç grupları. |
| **231/10** | 0 | **Y** | Sn [K→K] | Denetim süresi koşullara uygun geçerse verilecek karar; #37 kalıbının aynısı. |
| **Ek 1** ◆ | 0 | **Y** | Sn, K | Soruşturmayı kimin, hangi nitelikle yapacağı; davanın ve kanun yolu incelemesinin niteliği. Suç listesi kapsayıcı bir öğe içerdiği için "sayılmamıştır" kökü riskli (§6). |
| **236/5–6** ◆ | 0 | **Y** | A, Ş | İki mağdur grubunun beyanı aynı usulle alınır; tek fark bir unsurdadır. |
| **253/3 ilk cümle (hakaret unsuru)** YENİ | 0 (öbür iki unsur ölçülmüş) | **Y** | İ | 7531 + 7571. |
| **253/3 son cümle** YENİ | 0 | **Y** | İ [K→K] | 7571 (25/12/2025). "Birlikte işlenme" kuralının istisnası. |
| **253/19 ilk iki cümle** | 0 | **Y** | Sn, A [K→K] | Soruşturma evresinde edimin yerine getiriliş biçimine göre iki farklı karar; 254/2 ile ayna. |
| **250/4 ↔ 251/3** | oran: 0 anahtar (251/3 bir kez doğru önerme) | **Y** | S, A | İki usulün indirim oranı. |
| 236/7–8 (+ 236/9 YENİ) | 0 | O | Sn, A | Kayıt ile tutanağın farklı akıbeti; merkezleri kurabilecek ek kurum. |
| 250/9 son cümle | 0 | O | Sn [K→K] | Mazeretsiz gelmeyen şüpheli. |
| 231/7 (↔ 250/5, 251/4) | 0 | O | A, Sn | HAGB verilen hükümde erteleme ve seçenek yaptırım; seri ve basit usuldeki karşılıkları. |
| 253/7 (↔ 255) | 0 | O | Ş, A [K→K] | Birden fazla mağdur. |
| 172/3 (↔ 311/1-f) | 0 | O | S, A | AİHM kararı ya da düşme kararı sonrası yeniden soruşturma. |
| 332/1 ikinci cümle, 332/2 ◆ | 0 | O–Y | Sn, İ [K→K] | Süresinde cevap verilememesi; izne tabi kişiler bakımından sonuç. |
| 331/4 | 0 | O | S | Adli tatile rastlayan süreler. |
| 233/2 ◆ | 0 | O | K | Kolay: 236/1 bankada üç kez basılmış ve cevabı çağrıştırıyor. Yedek. |
| 172/1 ikinci cümle | 0 | O | Ş | KYOK'un bildirileceği kişiler; şüpheliye bildirimin koşulu. Yedek. |
| 247/1 (↔ 244/1) | 0 | O | K, A | Kaçak tanımının ayırt edici unsuru. Yedek. |
| 247/3 YENİ | "mahkûmiyet" 1 | O | Ş, Sn | 7589. Mahkeme içi; önceki lafız doğrulanamadı. Yedek. |
| 253/1-c | 0 | O | S, Ş | Çocuklar bakımından ek kapsam eşiği. Yedek. |
| 253/19 son üç cümle, 253/18, 253/22 | 0 | O | Sn | "Uzlaşmanın sonuçları" önerme havuzu. Yedek. |
| 253/12 ikinci cümle | 0 (bir kez yanlış şık) | D–O | S | Uzatma. Yedek. |
| 250/10 | 0 | O | Sn | Sezgiyle bulunur (253/20'nin aynası bankada basılmış). Yedek. |
| 251/1 ikinci cümle, 251/4 | 0 | D–O | Ş, A | Mahkeme içi. Yedek. |
| 263/4 | 0 | D–O | Sn | Tutuklunun başvurusunda sürenin akıbeti. Yedek. |
| 238/1–3 | 0 | D | Ş | Katılma usulü. Yedek değil. |
| 231/9, 231/11 ilk iki cümle, 231/8 son cümle | 0 | O | Ş, S | p2 #3'ün önerme havuzu. |

Değer tablosuna **girmeyenler** (ölçülmemiş ama PAEM ölçeğinde düşük): 177–183, 189–190, 192, 195, 197, 204, 208, 211–215, 220–221, 225, 228, 230, 234/4, 238, 240, 245–246, 249, 256–258, 262, 269–270, 274–275, 277–282, 284, 287, 292–293, 295, 298, 300–305, 310, 312, 315–317, 319, 321–322, 326, 328–330, 333–335, Geçici 1–8.

## §4 Değer tabloları

**Süreler ve oranlar (kapsamımdaki hükümler; aday yuvaların değeri yazılmaz)**

| Değer | Hüküm | Bankada |
|---|---|---|
| iki hafta | 173/1, 251/2, 268/1, 273/1, 273/3, 273/5, 276/2, 291/1, 296/2, 297, 308/A, 319, 320 | çok kez |
| onbeş gün | 174/1, 232/3, 247/2 (iki kez) | 174 ve 232 ölçülmüş; 247/2 ölçülmemiş ✱ |
| bir hafta | 176/4, 198 | 5 + 3 |
| yedi gün | 253/4, 305 | 2 + 1 |
| üç gün | 268/2, 270/2; **331/4 (aday)** | 268/2 dört kez |
| on gün | 332/1 | 2 |
| otuz gün; yirmi gün (iki kez uzatma) | 253/12 | 3; uzatma 0 |
| beş gün | 177/1 | 0 (düşük) |
| üç ay | 308/1; **172/3 (aday)** ✱ | 308: 2 |
| bir ay | 308/A | 1 (yanlış önerme olarak) |
| bir yıl | 311/1-f; 231/8 (yükümlülük süresi) | 3 + 1 |
| beş yıl; iki yıl | 231/8; 231/5, 251/1, 286/2-a | çok kez |
| onbeş yıl | 272/1 | 3 |
| onsekiz yaş | 185, 234/2 (kapsam dışı: 150/2) | ölçülmüş |
| **yaş eşiği (aday)** | 174/1-e | 0; CMK'da aynı eşik md 50 ve 102/5'te de geçer ✱ |
| **iki indirim oranı (aday)** | 250/4, 251/3 | anahtar olarak 0 |
| "yarısına kadar" | 231/11 | 0 ✱ (250/4 ile aynı sözcük kökü) |

**Merciler ve aktörler**

| Aktör | Hükümler | Bankada |
|---|---|---|
| sulh ceza hâkimliği | 172/2, 173/1, 173/3–4, 248/1, 248/5, 259 | çok kez |
| uzlaştırma bürosu / uzlaştırmacı / büroda görevli savcı | 253/4, 11, 12, 15, 24; 254/1 | 4 |
| Cumhuriyet savcısı (seri muhakemede teklif ve yaptırım) | 250/3–6, 8 | 3 |
| asliye ceza mahkemesi (basit yargılama; itirazda başka mahkeme/hâkim) | 251/1, 252/2 | 3 |
| merkez + savcının nezareti + uzman; mahkeme veya naip hâkim | 236/5 | **0** |
| Adalet Bakanlığı bütçesi; Devlet Hazinesi | 234/4; 253/22, 324/5, 327/2 | 324/5 ve 327 ölçülmüş |
| Cumhuriyet savcıları (bizzat) | Ek 1 | **0** |

**Kapalı listeler (liste öğesi sorulmaz; nedenleri §6)**: 250/1 (seri muhakeme katalogu), 253/1-b (uzlaştırma katalogu), 248/2 (kaçak katalogu), 286/2 (temyiz edilemeyenler), 289 (hukuka kesin aykırılık), 234/1 (haklar), 223/2–4.

## §5 Ayırt etme malzemesi

| Çift | Fark | Bankada | Kullanım |
|---|---|---|---|
| 253/19 (soruşturma) ↔ 254/2 (kovuşturma) | Aynı iki durumda (def'aten / ileri tarih-taksit-süreklilik) evreye göre dört farklı karar | yalnız 254/2 | p1 #4 |
| 253/7 ↔ 255 | Mağdur çokluğu ↔ fail çokluğu: biri "hep birlikte", öteki "kim uzlaştıysa o" mantığı | 255 basılmış | p1 #5 |
| 253/3 ikinci cümle ↔ son cümle | Kural (kapsam dışı suçla birlikte, aynı mağdur) ↔ 7571 istisnası | kural ölçülmüş | p1 #3 |
| 172/3 ↔ 311/1-f | Aynı AİHM olayı; iki farklı süre, iki farklı sonuç (yeniden soruşturma ↔ yargılamanın yenilenmesi) | 311 üç kez | p1 #6 |
| 250/4 ↔ 251/3 | İki usul, iki oran, iki farklı karar veren (savcı ↔ mahkeme) | 0 | p2 #4 |
| 231/7 ↔ 250/5 ↔ 251/4 | Erteleme ve seçenek yaptırım: HAGB'de, seri usulde, basit usulde üç farklı kural | 0 | p2 #3 |
| 250/9 son cümle ↔ 252/2 ↔ 146 | Gelmeyen kişi: usulden vazgeçmiş sayılma ↔ yoklukta hüküm ↔ zorla getirme | 252/2 ölçülmüş | p2 #5 |
| 236/5 ↔ 236/6 | İki mağdur grubu; usul aynı, tek unsur farklı | 0 | p3 #2 |
| 236/7 ↔ 236/8 | Kayıt ↔ tutanak: saklama, verme, izletme | 0 | p3 #3 |
| 52/3 ↔ 236/5–6 | Genel tanıklık kaydı (mağdur çocuk: zorunlu) ↔ merkezde beyan kaydı | 52/3 basılmış | p3 #2'nin sınırı: kök "merkezde alınan beyan"a kilitlenir |
| Ek 1 ↔ 231/14 | İkisi de kolluğa değer; suç listeleri **farklıdır** (birinde olan bir suç ötekinde yoktur) | 0 | Aynı partide yazılmaz (p3 ↔ p2). Liste farkı soru yapılmaz: iki doğru riski. |
| 244/1 ↔ 247/1 | Gaip ↔ kaçak: amaç unsuru; usulle kaçak kararı | gaip ölçülmüş | yedek |
| 250/13 ↔ 253/6 | "Ulaşılamama": birinde iptal edildi, ötekinde duruyor | — | **kullanılmaz** |

**Sezgi tuzakları ve karşılığı**

| Sezgi | Hüküm | Karşılık |
|---|---|---|
| "Uzlaşma olduysa takipsizlik verilir" | 253/19 | Koşul kökte ikinci durumu (taksit, ileri tarih) sabitler; KYOK çeldirici olur. |
| "İyi hâlli denetim sonunda beraat/ceza ortadan kalkar" | 231/10 | Şıklar 223/1'in bütün hüküm türleri; "ceza verilmesine yer olmadığı" en güçlü çeldirici. |
| "Mağdurlardan uzlaşan bakımından dosya kapanır" | 253/7 | 255'in aynası şıkta bulunur. |
| "Çocuğa da yetişkine de kayıt için rıza sorulur / sorulmaz" | 236/5–6 | Kök tek mağdur grubunu sabitler. |
| "Kolluk hakkında soruşturma izne bağlıdır" | Ek 1 | ⚑ 4483 metin dışı; şık yapılmaz (§6). |
| "Savcının yazısına cevap vermeyen memur için izin alınır" | 332/2 | Doğru şık sezgiye aykırı; güçlü yuva. |

## §6 Kaçınılacaklar (BAĞLAYICI)

**Yuva açılmayan hükümler**
1. **Md 226**: ertelenmiş AYM iptali (16/4/2027). Hiçbir fıkrası doğru şık, çeldirici ya da açıklama olmaz. İptal tarihi bankada güncel soruyla ölçülmüş.
2. **250/13**: AYM iptali 3/9/2026'da yürürlüğe girdi; kalan cümle yeniden düzenlemeye açık. 253/6 ile karşılaştırma da yazılmaz.
3. **Kataloglar (250/1, 253/1-b, 248/2, 286/2)**: bankada on bir kez ölçülmüş; 7533 ve 7571 ile üç ibare değişti; her biri TCK madde numarası bilgisine dayanır ⚑.
4. **Kanun yolu süreleri ve başlangıç anı** (268, 273, 276, 291, 296, 297, 308, 308/A, 319, 320): tükendi. Görev notunda "değerli" sayılan 7499 süreleri bankada on beşten fazla soruyla dolu; yeni soru bunları yineler.
5. **İddianamenin iadesinin (a)–(d) bentleri, 174/2–5; KYOK'a itirazın süresi, mercii, 173/5; 172/2**: tükendi.
6. **Md 223**: yirmi soru. Hüküm türü sorusu yalnız başka maddenin sonucunu ölçerken şık takımı olarak kullanılır (p2 #2).
7. **HAGB'nin çekirdek değerleri** (iki yıl, beş yıl, bir yıl, istinaf, sisteme kayıt, müsadere, denetim süresinde yeniden HAGB): tükendi.
8. **Mağdurun hakları listesi (234/1), 234/2, 239**: tükendi.
9. **Mahkeme içi usul**: duruşma (182–222), müzakere ve oylama (227–229), istinaf ve temyiz incelemesi (277–307), yargılamanın yenilenmesi usulü (312–323), yargılama giderleri (324–330). Sorusuz olmaları yuva gerekçesi değildir.
10. **Geçici maddeler, 333–335, 308**: geçiş hükmü, yürürlük, Yargıtay usulü.

**Öğretiye ve metin dışına kayan açılar**
11. HAGB'nin hukuki niteliği ("hüküm sayılmaz", "sanık hükümlü olmaz", "tekerrüre esas olmaz", "memuriyete engel değildir"): bankada iki soru bunu ölçmüş, ama dayanak öğretidir ⚑. Yeni soruda yalnız 231'in lafzı.
12. Özel kanunlardaki HAGB ve uzlaştırma yasakları ⚑ (CMK metninde yok). 231/14 sorusunda çeldirici olarak **yalnız CMK'nın başka listelerinde adı geçen suç grupları** kullanılır; "şu suçta HAGB verilebilir" iddiası kurulmaz, kök "5271 sayılı Kanun'da HAGB hükümlerinin uygulanmayacağı belirtilen" diye kilitlenir.
13. Önödemenin kapsamı ve koşulları TCK md 75'tedir ⚑ (kapsam dışı). 253/3 son cümlesi sorusunda "önödeme kapsamına giren bir suç" soyut kalır; suç adı verilmez.
14. 4483 sayılı Kanun'daki izin rejimi ve CMK 161/5 (md 1–171 analistinde) Ek 1 sorusuna şık olarak girmez: başka hükme göre doğru olabilecek şık iki doğru üretir.
15. TCK 102/2 ve 103/2'nin suç adları ("nitelikli cinsel saldırı", "nitelikli cinsel istismar") CMK metninde yazmaz ⚑. 236/5–6 sorusunda kanunun kendi atfı kullanılır (§8 kural 6).
16. "Kaçak" ve "gaip" için öğretideki ek ayrımlar; "muhakeme şartı", "kovuşturma engeli" terimleri ⚑.

**Sağduyuyla ya da varsayılan cevapla çözülenler**
17. 236/5'te "kimin nezaretinde" (Cumhuriyet savcısı: soruşturma evresinin varsayılan cevabı) ve "kimin aracılığıyla" (uzman): ölçülen unsur olmaz.
18. 248/4 (kaçak yakalanınca elkoyma kalkar), 250/10 (kabul beyanı delil olmaz), 243 (ölüm/vazgeçme), 240/1: sezgiyle bulunur.
19. 233/2: 236/1'i bilen aday cevabı kurar; yedekte kalır.
20. 253/17 (savcı özgür iradeyi denetler), 253/5 (sonuçlar anlatılır): tek makul cevaplı.

**İki seçenekli ya da iki okumalı hükümler**
21. 172/1'in bildirim cümlesi: "önceden ifadesi alınmış veya sorguya çekilmiş şüpheli" iki seçeneklidir; soru yalnız koşulun varlığını ölçer, iki seçeneği ayrı şıklara bölmez.
22. Ek 1'in suç listesi: "örgüt faaliyeti çerçevesinde işlenen suçlar" kapsayıcı öğedir; "listede sayılmamıştır" kökünde her uzak suç bu öğeyle tartışmalı hâle gelir. Liste sorusu yazılmaz.
23. 231/11: "hükmü açıklar" ile "yeni bir mahkûmiyet hükmü kurabilir" seçimli; en kapsamlı şık kestirmesi doğar. Yalnız p2 #3'te tek cümlelik doğru önerme olabilir.
24. 253/19'un tazminat cümlesi: 2023 iptali ile 2024 yeniden düzenlemesi arasındaki fark bir kayıttan ibarettir; eski ve yeni lafzı karşı karşıya koyan soru yazılmaz.

**Eskimeye açık**
25. Md 231 (7589, dört aylık), 247/3 (üç yılda üç kez değişti), 253/3 (bir yılda iki kez), 174/1-e (üç aylık): yuva açıldı, ama üretici bankaya girişten önce resmî metni yeniden doğrular ve açıklamaya değişiklik kanununun sayısını **yazmaz** (soru eskidiğinde iz bırakır).

## §7 Parti önerisi

Üç küçük parti. Sayılar TAVANDIR; bir yuva kestirmesiz kurulamıyorsa boş kalır, yerine yedekten soru yazmak zorunlu değildir. Yuva satırlarında cevap yazılmamıştır.

### `5271b-p1` soruşturmanın sonu ve uzlaştırma (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ **174/1-e** YENİ | Ş [K→K] ya da S. Tercih: kısa koşul kökte (yaşı verilen çocuk hakkında, bentteki işlem yaptırılmadan iddianame düzenlenmiştir) → mahkemenin vereceği karar. İkinci biçim: bentteki yaş eşiği. İkisi birlikte yazılmaz. | orta | [K→K] için: 175/1 (iddianamenin kabulü), 223/8 (durma), 223/7 (davanın reddi), 5–7 (görevsizlik). S için: CMK'daki öbür yaş eşikleri (185 ve 234/2; md 50 ve 102/5 aynı eşiği taşır ✱) | Bankadaki on soru (a)–(d)'yi ezberletmiş; "hangisi iade nedenidir" kökünde öbür bentler şık olamaz (hepsi doğru). 5395 md 35'teki sosyal inceleme rejimi ⚑: kök "5271 sayılı Kanun'a göre" diye kilitlenir, incelemenin zorunlu olup olmadığı 5395 yönünden tartışılmaz. Bankadaki 5395 metninin 7593 sonrası tazelendiği **doğrulanmadı**; açıklama yalnız CMK'ya dayanır. | #385, #386, #517 |
| 2 | **253/3 ilk cümle** YENİ | İ. Doğrudan: şikâyete bağlı olsa bile uzlaştırma yoluna gidilemeyen suç. | orta | 253/1-b listesinin öğeleri (tehdit, konut dokunulmazlığının ihlali, taksirle yaralama, güveni kötüye kullanma, hırsızlık) | Fıkranın öbür iki unsuru (cinsel dokunulmazlığa karşı suçlar, ısrarlı takip) şıkta yer alamaz: iki doğru. Doğru şık yalnız yeni eklenen unsurdur. Çeldiricilerde madde numarası ve fıkra kaydı yazılmaz (253/1-b'deki "birinci fıkra", "üçüncü fıkra hariç" kayıtları iki okumalı kılar); kayıtsız öğeler seçilir. | #492, #490 |
| 3 | **253/3 son cümle** YENİ | İ [K→K]. Koşul kökte: önödeme kapsamındaki bir suç ile uzlaştırma kapsamındaki bir suç aynı mağdura karşı birlikte işlenmiştir. Sorulan: uzlaştırma bakımından sonuç. | zor | 253/3 ikinci cümle (kural: uzlaşma hükümleri uygulanmaz; en güçlü); "iki suç bakımından da uygulanır"; 253/2 (kanunda açık hüküm gerekir); 253/7 (hepsinin kabulü) | "Uygulanır / uygulanmaz" ters çifti kurulmaz; doğru şık kapsamı (hangi suç bakımından) söyler. Kökte suç adı verilmez (önödemenin kapsamı TCK'dadır ⚑). #2 ile aynı fıkra: #3'ün kökü #2'nin cevabını içermez. | #490 |
| 4 | **253/19 ilk iki cümle** (↔ 254/2) | Sn, A [K→K]. Koşul kökte: soruşturma evresi, uzlaşma sağlanmış, edimin yerine getirilmesi takside bağlanmış. Sorulan: Cumhuriyet savcısının vereceği karar. | orta/zor | Aynı fıkranın ilk cümlesindeki karar; 254/2'nin iki kararı; Geçici 7/4'ün doğruladığı eski karar (HAGB) | Dört kararın dördü de "uzlaşma sonucu" olarak gerçek: şık takımı tek uzaydan. Kök evreyi ve edim biçimini açık yazar; "171'deki şartlar aranmaksızın" kaydı köke ya da doğru şıkka girerse cevabı ele verir, yazılmaz. | #483 |
| 5 | **253/7** (↔ 255) | Ş, A [K→K]. Koşul kökte: suç birden fazla kişinin mağduriyetine yol açmış, mağdurlardan biri teklifi kabul etmemiştir. Sorulan: uzlaştırma yoluna gidilip gidilemeyeceği ve gerekçesi. | orta | 255'in aynası ("kabul eden bakımından"); 253/3 ikinci cümle; 253/6 (ulaşılamama → uzlaştırmasız sonuçlandırma); 253/18 (yeniden gidilemez) | "Gidilemez" tek başına doğru şık olursa iki şıklı soruya iner; şıklar gerekçeli kurulur. 253/6 çeldiricisinde iptal edilmiş 250/13 ibaresi çağrıştırılmaz. | #490 B |
| 6 | **172/3** (↔ 311/1-f) | S, A. Doğrudan: yeniden soruşturma açılması için talebin süresi. Kök olayı (KYOK'un etkin soruşturma yapılmadan verildiğinin AİHM'in kesinleşmiş kararıyla tespiti) ve başlangıcı (kararın kesinleşmesi) yazar. | zor | 311/1-f'nin süresi (bankada üç kez; en güçlü); 173/1; 308/A; 308/1 ✱ (aynı değer başka bağlamda) | Sayı şıkları tek birimle ve artan sırada; birim karışırsa (hafta/ay/yıl) partide tek yazım kuralı bozulur: süreler ay ve yıl olarak iki birime izin gerektirir, gözcüye not düşülür. Kolluk bağı zayıf; değer O. | #448, #201 |

**Yedek (sırayla):**
- 172/1 ikinci cümle: KYOK'un bildirileceği kişiler; şüpheliye bildirimin koşulu (§6/21).
- 253/19 son üç cümle + 253/18 + 253/22: “uzlaşmanın sonuçları” ile ilgili tek olumsuz köklü soru. Yanlış önerme tek unsur değiştirilerek kurulur (ör. giderleri karşılayan, belgenin niteliği); tazminat cümlesinin eski ve yeni lafzı karşılaştırılmaz (§6/24). #4 ile aynı fıkra: ikisi birlikte yazılırsa #4'ün cevabı önerme olarak basılmaz.
- 253/1-c: çocuklar bakımından ek kapsamın eşiği ve mağdura ilişkin koşul. Terim "adli süreçteki çocuk".
- 253/12 ikinci cümle: uzatmanın sayısı ve süresi.

**Dışarıda:** 172/1 ilk cümle, 172/2, 173 (tamamı), 174/1 (a)–(d), 174/2–5, 175, 176, 253/1-b, 253/4, 253/10–16, 253/20–21, 253/24–25, 254, 255 (yalnız çeldirici), 256–259.

### `5271b-p2` hüküm, HAGB ve özel yargılama usulleri (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ **231/14** YENİ | İ, K. Doğrudan: 5271 sayılı Kanun'da HAGB hükümlerinin uygulanmayacağı belirtilen suçlar. Ya da tırnaklı başlıkla tek yanlış önermeli olumsuz kök (yanlış önerme bu fıkradan). | orta/zor | CMK'nın başka dışlama listeleri: 253/3 (uzlaştırma dışı gruplar), 251/7 (izne ya da talebe bağlı suçlar), 250/1 ve 248/2'de adı geçen suç grupları | §6/12: özel kanun yasakları ⚑; kök CMK'ya kilitlenir. 7589 öncesi fıkranın içeriği doğrulanamadı: eski içerik çeldirici yapılmaz. Fıkra iki unsurludur (iki suç + görevle bağlantılı bir grup); doğru şık bir unsuru eksiksiz verir, "kamu görevlisi" sözü tek başına doğru şıkta geçerse yankı olur. Ek 1 listesiyle karıştırılmaz (§5). | #498, #515 |
| 2 | **231/10** | Sn [K→K]. Koşul kökte: denetim süresi içinde kasten yeni suç işlenmemiş, yükümlülüklere uygun davranılmıştır. Sorulan: verilecek karar. | orta | 223/1'in öbür hüküm türleri (beraat, ceza verilmesine yer olmadığı, davanın reddi); 172 (kovuşturmaya yer olmadığı); 223/8 (durma) | "Hüküm ortadan kaldırılır" sözü köke girerse cevap yarı yarıya verilir; kök yalnız koşulu yazar. p1 #4 ile şık takımı benzer; ayrı partide. | #37 (kalıp) |
| 3 | **231/7** (↔ 250/5, 251/4) + havuz: 231/9, 231/8 son cümle, 231/6-c | A, Sn. Tercih edilen: tırnaklı başlıkla (“hükmün açıklanmasının geri bırakılması”) olumsuz kök; doğru önermeler bankada **basılmamış** cümlelerden (231/9, 231/8 son cümle, 231/6-c), yanlış önerme 231/7'den tek unsur değiştirilerek. | orta | Yanlış önermenin kaynağı 250/5 ve 251/4 (öbür iki usulde erteleme ve çevirme mümkündür) | Bankada basılmış önermeler (beş yıl, bir yıl, ikinci HAGB yasağı, sisteme kayıt, istinaf, müsadere) doğru önerme olarak yeniden yazılmaz. 231/8 son cümlesinde "durur" sözcüğü; 253/19, 253/21 ve 254/2'de "işlemez": iki sözcük karşı karşıya konmaz. Partinin tek olumsuz kökü. | #515, #510 |
| 4 | **250/4 ↔ 251/3** | S, A. İki değerli boşluk (2×2 ızgara + ızgara içi beşinci şık kuralı) ya da tek usul için doğrudan oran sorusu. | orta | İki oranın birbirine çaprazı; 231/11'deki oran sözü ✱; 102/5 (kapsam dışı ama CMK'da gerçek değer) | 251/3'teki oran bankada bir kez doğru önerme (#387 B): tek usullü soru yazılırsa **seri muhakeme** seçilir. Boşlukta hüküm aynen alınır; "zincirleme suç" unsuru (bankada anahtar) köke girmez. | #387, #489 |
| 5 | **250/9 son cümle** | Sn [K→K]. Koşul kökte: seri muhakeme usulü talep edilmiş, şüpheli mazeretsiz olarak mahkemeye gelmemiştir. Sorulan: sonuç. | orta | 146 (zorla getirme); 252/2 (yokluğunda hüküm); 250/9 ilk cümle (talebin reddi ve dosyanın başsavcılığa gönderilmesi; bankada basılmış); 247/2 (kaçak kararı) | "Vazgeçmiş sayılır" sezgiyle de bulunur; şıkların dördü de gerçek "gelmeme" sonucudur, bu yüzden tutulur. Doğru şık fiilî sonucu değil kanunun kabulünü söyler; "talep reddedilir" ile ikiz kurmamalı (ret de ardından gelen işlemdir: şıkta "yalnız ret" diye yazılmaz, ret çeldiricisi "mahkûmiyet kararı verilemeyeceği gerekçesiyle" gibi yanlış gerekçeyle de kurulmaz; çeldirici 250/9 ilk cümlesinin kendi koşuluyla yazılır). | #489 E |

**Yedek (sırayla):**
- 247/3 YENİ: sorgusu yapılmamış kaçak sanık hakkında verilemeyecek kararlar ve güvenlik tedbirine karşı öngörülen yol. Bankada "mahkûmiyet" ölçülmüş; yalnız öbür unsurlar. Mahkeme içi; 193/2 ile A kurulabilir ama ikisi de üç yılda değişti.
- 247/1 ↔ 244/1: kaçağın tanımındaki ayırt edici unsur; gaip tanımı (bankada iki kez) çeldirici.
- 231/11 ilk iki cümle: yükümlülüğe aykırılıkta mahkemenin seçenekleri (§6/23 nedeniyle yalnız oran unsuru).
- 251/1 ikinci cümle: basit yargılama usulüne geçilemeyecek an.
- 250/10: delil yasağının kapsamı (sezgisel; en zayıf yedek).

**Dışarıda:** 223–230, 231/1–6-b, 231/8 (ilk üç cümle), 231/12–13, 232, 244–246, 247/4, 248, 249, 250/1–3, 250/7–8, 250/11–15, 251/2, 251/5–8, 252. Md 226 ve 250/13 **yasak**.

### `5271b-p3` mağdur, kolluk ve çeşitli hükümler (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ **Ek 1** | Sn, K. Tercih: iki değerli boşluk (soruşturmanın yapılış niteliği – davaların sayıldığı iş türü), hüküm aynen. İkinci biçim: doğrudan, soruşturmayı kimin nasıl yapacağı. | orta | 161 ve 163'ün aktörleri (sulh ceza hâkimi; adlî kolluk aracılığıyla), 331/2–3 (tutuklu işler, ivedi işler), 196, 252 gibi "öncelik" bildirmeyen usuller | §6/14 ve §6/22: 4483 izni şık olmaz; suç listesi sorulmaz. Boşlukta 2×2 ızgara kuralı. Kör çözümde "savcı" varsayılanıyla bulunuyorsa RED beklenir; bu yüzden ölçülen unsur **aktör değil nitelik** olmalı. | yok |
| 2 | ◆ **236/5–6** | A, Ş. Doğrudan ya da "hangisi doğrudur": kanunun andığı iki mağdur grubundan **biri** kökte sabitlenir; sorulan, o grubun soruşturma evresindeki beyanının merkezde alınmasına ilişkin ayırt edici unsur. | zor | Öbür grubun kuralı (en güçlü); 52/3 (genel tanıklık kaydı); 236/2 (bir defa dinlenme); 236/5 üçüncü cümle (kovuşturmada yeniden beyan koşulu); 236/7 | **Biçim riski:** hüküm iki grubu TCK madde ve fıkra numarasıyla tanımlar; kökte bu atıf kanundaki gibi yazılmak zorunda (§8 kural 6). Orkestratör bunu stil ihlali sayarsa yuva boş kalır. §6/17: "savcının nezareti" ve "uzman" ölçülen unsur olmaz. Bankada basılmış 52/3 cümlesiyle iki doğru doğmaması için kök "merkezde alınan beyan"a kilitlenir. | #129, #241 |
| 3 | **236/7–8** (+ 236/9 YENİ, 236/4) | Sn, A. Tırnaklı başlıkla (“mağdur ile şikâyetçinin dinlenmesi”) olumsuz kök ya da "hangisi doğrudur"; önermeler 236/4, 7, 8, 9'dan. Yanlış önerme kayıt ile tutanağın akıbeti yer değiştirilerek kurulur. | orta | Aynı fıkraların kendi unsurları (saklanır / verilmez / tutanağa dönüştürülür / talep edene verilir / gözetimde izletilir) | 236/1–3 (bankada üç kez) doğru önerme olarak yazılmaz. 236/9'da merkezleri **asıl** kimin kurduğu metinde yazmaz ⚑: önerme yalnız ek kurumu söyler. #2 ile aynı madde: #3'ün önermeleri #2'nin cevabını (ayırt edici unsur) içermez; içermeden kurulamıyorsa ikisinden biri yazılır. | #284 |
| 4 | ◆ **332/1 ikinci cümle, 332/2** | Sn, İ [K→K]. Koşul kökte: yazılı bilgi istemine süresinde cevap vermeyen kişi, hakkında kamu davası açılması izin ya da karara bağlı olanlardandır. Sorulan: nasıl işlem yapılır. İkinci biçim: bilginin süresinde verilmesi imkânsızsa yapılacak bildirim. İkisi birlikte yazılmaz. | orta/zor | "izin alınır" (sezgi; en güçlü); 332/2'nin saklı tuttuğu istisna; 173, 161 (savcının başka yolları); disiplin/idari yaptırım (uydurma, en çok bir) | Kanun TCK 257'yi yalnız "aykırılık oluşturabileceği" diye anar: "görevi kötüye kullanmadan cezalandırılır" doğru şık olmaz. Saklı tutulan istisna doğru şıkka eklenirse doğru şık en uzun olur; eklenmezse "her durumda" anlamı doğmamalı (mutlak ifade yazılmaz). Süre bankada iki kez: köke değeriyle girmez. | #10, #258 |
| 5 | **331/4** | S. Doğrudan: adli tatile rastlayan sürelerin, tatilin bittiği günden itibaren kaç gün uzatılmış sayılacağı. | orta | 176/4 ve 198 (bir hafta), 253/4 ve 305 (yedi gün), 332/1 (on gün), 268/2 ✱ | Tek birim (gün), artan sıra. Başka usul kanunundaki farklı değer ⚑ çeldirici olarak CMK'da da geçtiği için kullanılabilir, ama açıklama o kanunu anmaz. Değer O; kolluk bağı yok. | #184, #185 |

**Yedek (sırayla):**
- ◆ 233/2: mağdur ve şikâyetçinin çağrılması ve zorla getirilmesinde uygulanacak hükümler. Kolay (236/1 cevabı çağrıştırır); yalnız "zorla getirme" unsuru koşul → kural olarak kurulabilirse.
- 236/9 tek başına: merkezleri ayrıca kurabilecek kurum (M). #3 yazılmazsa.
- 263/4: tutuklunun kanun yoluna başvurusunda işlem yapıldığı an bakımından sürenin akıbeti.
- 234/4: mağdurun yerleşim yeri dışına gitme giderleri (hangi hâllerde, hangi bütçeden). Düşük.

**Dışarıda:** 233/1, 234/1–3, 235, 236/1–3, 237–243, 260–330, 331/1–3, 332/1 ilk cümle, 333–335, Geçici 1–8.

**Parti arası temas.**
- p1 #4 ile p2 #2'nin şık takımı aynı uzaydan (kovuşturmaya yer olmadığı, düşme, durma…); ayrı partilerdedir, açıklamalar birbirinin kararını adıyla yazmaz.
- p2 #1 (231/14) ile p3 #1 (Ek 1) kolluğa değen iki listedir; aynı üreticiye birlikte verilmez, şıklarda birbirinin listesi kullanılmaz.
- p1 #1 (çocuk, iade) ile p1 yedeği 253/1-c (çocuk, uzlaştırma) aynı terimi kullanır; ikisi de yazılırsa terim tek biçimde ("adli süreçteki çocuk" / kanundaki yaş ifadesi).
- p2 #5'in çeldiricisi 252/2 ile p2 yedeği 251/1: aynı usul; birlikte yazılmaz.

## §8 Kapsama özgü kurallar

### Üretici kuralları

1. **Güncel metin ve tarih.** Her yuva için `mevzuat/5271.txt`'teki bugünkü lafız esas alınır. Md 231, 247/3, 174/1-e ve 253/3 için bankaya girişten önce resmî metin yeniden açılır. Açıklamada değiştiren kanunun sayısı ve tarihi yazılmaz; "2024 değişikliğiyle", "yeni düzenlemeyle" gibi ifadeler de yazılmaz.
2. **Eski lafız.** Yalnız "Eski değerler" tablosundaki dayanaklı değerler çeldirici olur. 7589 öncesi md 231, 247/3 ve 308/1 lafzı hiçbir biçimde kullanılmaz.
3. **Yasak hükümler.** Md 226'nın hiçbir fıkrası, 250/13, kataloglar (250/1, 253/1-b, 248/2), TL tutarı (272/3-a), geçici maddeler; eski kurum adları (331/2–3, 335, 248/2-c) soruya ve açıklamaya girmez.
4. **Terim.** "Adli süreçteki çocuk" (7593 sonrası); "sulh ceza hâkimliği" (173) ve "sulh ceza hâkimi" (248, 259) kanundaki gibi; "uzlaştırma" (kurum) ile "uzlaşma" (sonuç) kanundaki ayrımıyla. "Suça sürüklenen çocuk" yazılmaz.
5. **Kanun adı.** Kullanıcı tercihi: kısa ad ("5271 sayılı CMK'ya göre"). Kökte madde numarası yazılmaz.
6. **Tek istisna (p3 #2).** 236/5–6'da mağdur grubu kanunun kendi atfıyla anılır ("Türk Ceza Kanunu'nun … maddesinin ikinci fıkrasında düzenlenen suçlardan mağdur olan …"); suç adı uydurulmaz. Bu, ölçülen maddenin numarası değildir; yine de orkestratör onayı gerekir.
7. **Koşul → karar soruları (p1 #1, #4; p2 #2, #5; p3 #4).** Şıkların beşi de kanunda adı geçen gerçek karar ya da işlemdir; uydurma şık en çok bir. Koşul kökte tek cümlede sabitlenir; doğru şıkkın ayırt edici sözcüğü kökte geçmez.
8. **Önerme soruları (p2 #3, p3 #3, p1 yedeği).** Doğru önermeler bankada basılmamış cümlelerden, kısaltılarak; yanlış önerme tek unsur değiştirilerek. §2 "banka kökü sızıntıları"ndaki cümleler doğru önerme olarak yeniden yazılmaz. Parti başına en çok bir olumsuz kök.
9. **Öğreti yasağı.** HAGB'nin niteliği, uzlaştırmanın "onarıcı adalet" amacı, kaçak/gaip ayrımının öğretideki sonuçları, "muhakeme şartı" terimi açıklamada geçmez. Açıklama yalnız fıkrayı anar.
10. **Başka kanun.** TCK md 75 (önödeme), 4483 (izin), 5395 md 35 (sosyal inceleme), 5275 (denetimli serbestlik) ne doğru şıkkın ne açıklamanın dayanağıdır. Kök bunları soyut adla anabilir, içeriğini varsayamaz.
11. **Sayılar.** Partide tek yazım; artan sıra. p1 #6'da ay ve yıl birlikte geçeceği için şıklar tek dizide ve birimiyle yazılır; gün–ay karışımı yapılmaz.
12. **Vaka.** En çok 1–2 cümle; unvan var, ad ve hikâye yok. Çözüm lafızdan tek adımda çıkar; nitelendirme gerektiren olay (hangi suç, hangi evre tartışmalı) yazılmaz.

### Gözcü kontrol listesi

1. Soru md 226'ya, 250/13'e, bir kataloğa ya da geçici maddeye dayanıyor mu? (RED)
2. Doğru şık bugünkü resmî lafızla birebir örtüşüyor mu? Md 231, 247/3, 174/1-e, 253/3 için resmî metne bakıldı mı?
3. Çeldiricilerden biri başka bir kanuna göre doğru olabilir mi (4483, TCK 75, özel kanunlardaki HAGB/uzlaştırma yasakları, 5395)? (iki doğru)
4. Soru bankadaki bir sorunun cevabını veriyor ya da ondan cevap alıyor mu? Özellikle: #483 (254/2), #490 (253/3, 255), #489/#692/#19 (250), #515/#498 (231/8), #129/#241/#284 (236/1–3), #448/#201 (311), #387 (251/3).
5. Kör çözümde varsayılan cevapla (Cumhuriyet savcısı, sulh ceza hâkimliği, "vazgeçmiş sayılır", "düşme") ya da yalnız şıklardan bulunuyor mu?
6. Koşul → karar sorusunda beş şık da aynı karar uzayından mı; uydurma şık birden fazla mı?
7. Önerme sorusunda doğru önermeler bankada basılmış cümlelerin tekrarı mı?
8. Açıklamada değişiklik kanunu, öğreti terimi, içtihat ya da başka kanunun içeriği geçiyor mu?
9. "Sağır ve dilsizlik", "suça sürüklenen çocuk", "Hâkimler ve Savcılar Yüksek Kurulu", "Bakanlar Kurulu" soruda ya da şıklarda geçiyor mu? (RED)
10. p2 #1 ile p3 #1 birbirinin suç listesini şık olarak kullanmış mı? p1 #2 şıklarında fıkranın öbür iki unsuru var mı? (iki doğru)
11. Genel ölçüler: `rapor-polis-mevzuati.md` §9 gözcü listesi (olumsuz kök oranı, kök uzunluğu, şık medyanı, sayı sırası, mutlak ifade, büyük harf).

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni** (`mevzuat/5271.txt`, md 172 ve sonrası)
1. **Dipnotla işlenen iptaller görünmüyor.** 250/12, 250/13, 251/7 ve 253/19'da "(…)" izi var, ama neyin, ne zaman iptal edildiği yazmıyor (sırasıyla: "ile sağır ve dilsizlik" 10/3/2025; "ya da başka bir nedenle şüpheliye ulaşılamaması" 3/9/2026; "sağır ve dilsizlik" 10/3/2025; tazminat cümlesi 18/10/2023, 7531 ile kayıtlı olarak yeniden eklendi). Md 226/4'ün üçüncü cümlesinin 16/4/2027'de yürürlükten kalkacağı da metinde görünmüyor. Geçici 5'teki üç "yönünden" iptal (dipnot 147–149) hiç görünmüyor.
2. **Başlık kusurları.** Başlıksız: md 230 (resmî: "Hükmün gerekçesinde gösterilmesi gereken hususlar"), 243 ("Katılmanın hükümsüz kalması"), 247 ("Kaçağın tanımı"), 253 ("Uzlaştırma"), 274 ("Eski hâle getirme süresi içinde istinaf süresinin işlemesi"), 289 ("Hukuka kesin aykırılık hâlleri"). Kırpık: md 270 ("yapılması"), 296 ("mahkemece reddi"), 319 ("yapılacak işlem"). Dipnot artığı: md 231 başlığının sonunda "76" (kapsam dosyasında "7").
3. **Kitap, kısım ve bölüm adları yok** (ör. "Beşinci Kitap Özel Yargılama Usulleri", "Dördüncü Bölüm Bazı Suçlara İlişkin Muhakeme"). Tırnaklı başlık gerektiren sorularda resmî sayfadan alınmalı.
4. **"İşlenemeyen hükümler" bankada yok.** 7589'un geçiş hükmü (308/1 değişikliği yalnız yürürlükten sonra teslim edilen dosyalara uygulanır) ve öbür kanunların geçiş maddeleri resmî sayfanın sonunda duruyor.
5. **Eski ad ve atıflar resmî metinde de duruyor:** 331/2 "Hâkimler ve Savcılar Yüksek Kurulu"; 331/3 "Meşhud Suçların Muhakeme Usulü Kanunu"; 335 "Bakanlar Kurulu"; 248/2-c "Bankalar Kanununun 22 nci maddesi"; 324/4'teki kanun atıfları. Metin kusuru değil, ama soru üretimi için tuzak.
6. **7589 öncesi lafız elde yok.** Md 231/5–14, 247/3 ve 308/1 "Değişik" notuyla yeniden yazılmış; resmî sayfa eski metni vermiyor. Bu maddelerdeki banka sorularının hangi unsurunun eskidiği yalnız bugünkü metinle çelişki aranarak denetlenebildi (aşağıda).

**Bankadaki sorular** (kayıt numaraları `5271-mevcut-sorular.txt`'teki sıra, 0'dan)
1. **#205** (etiket md 229): kök, AYM'nin 26/3/2026 tarihli kararıyla iptal edilen cümleyi "oyların dağılması hâlindeki eklemeye ilişkin üçüncü cümle" diye tanımlıyor. Resmî dipnot 74 md **226**'nın dördüncü fıkrasına bağlıdır (müdafie yapılan bildirimin yeterli sayılması); md 229'da iptal yok. Tarih (16/4/2027) doğru, hükmün tanımı ve etiketi yanlış: **esasa ilişkin kusur adayı**, incelenmeli.
2. **#216** (etiket md 231): sorulan hüküm md 305'tir ("Yargıtayda hükmün açıklanması"; yedi gün). Anahtar doğru, etiket yanlış; kapsam dosyasında md 231'i bir fazla, md 305'i sıfır gösteriyor.
3. **#268** (md 239): boşluk cümlesi 7406 (2022) öncesi lafızla yazılmış ("……… suçu ile alt sınırı ………"). Bugünkü fıkra suç listesini sayıyor; "cinsel saldırı suçu ile" ibaresi metinde yok. Anahtar hâlâ savunulabilir, ama alıntı eski.
4. **#486** (md 250): E şıkkı "Şüpheliye ulaşılabilmesi"ni seri muhakemenin koşulu sayıyor. 250/13'teki "başka bir nedenle şüpheliye ulaşılamaması" ibaresi 3/9/2026'da iptal edildi; bugün yalnız adreste bulunmama ve yurt dışında olma engeldir. Anahtar (B) etkilenmiyor; E şıkkı artık tartışmalı.
5. **#19** (etiketsiz, md 250) ve **#37** (md 223) **dört şıklıdır** (kapsamımda rastlanan iki kayıt; beş şık kuralı hatırlatması).
6. **#665** (md 226) ve **#690** (etiketsiz): dışa aktarımda şıkları ya da doğru şık işareti ayrışmamış (kök ile şıklar arasında boş satır); dosya başlığındaki 699 ile ayrıştırmadaki 703 farkının kaynağı bu tür bölünmeler.
7. **HAGB soruları (#243, #344, #345, #394, #395, #498, #510, #515, #518)** bugünkü md 231 ile karşılaştırıldı: anahtarlarında çelişki **görülmedi** (#498'in anahtarı "sanığın kabul etmesi aranmaz" bugünkü metne uygun). #515 ve #498'in "hüküm sayılmaz", "tekerrüre esas alınamaz", "memuriyeti sona erdirmez" önermeleri madde lafzına değil öğretiye dayanıyor; 7589 sonrası için ayrıca doğrulanamadı.
8. **Md 331/2 sorusu (#30)**: doğru şık "Hâkimler ve Savcılar Kurulu"; kanun metni hâlâ "Yüksek Kurulu" diyor. Güncel ad doğru, ama lafızla birebir değil.

**Emin olunamayanlar**
- Bankadaki resmî üsluplu ilk 45 kaydın hangi sınava ait olduğu (dosyada kaynak etiketi yok): PAEM çıkarımı üsluba dayanır.
- 7589'un md 231, 247/3 ve 308/1'de tam olarak neyi değiştirdiği (eski lafız yok).
- `mevzuat/5395.txt`'in 7593 sonrası tazelenip tazelenmediği (p1 #1'in açıklaması bu yüzden yalnız CMK'ya dayanmalı).
- Resmî PDF 5/10/2026 tarihli; bu tarihten sonra CMK'ya dokunan bir kanun ya da yayımlanan bir AYM kararı olup olmadığı ayrıca taranmadı.
