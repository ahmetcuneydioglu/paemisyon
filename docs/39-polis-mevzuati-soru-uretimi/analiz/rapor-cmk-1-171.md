# Ceza Muhakemesi Kanunu md 1–171: sınav ve kaynak analizi (5271, birinci yarı)

Doc 39, 24 Kas 2026 (19 no'lu ek). Kapsam: md 1–171 (genel hükümler, görev ve yetki, tanıklık, bilirkişi, beden muayenesi, koruma tedbirleri, ifade ve sorgu, savunma, soruşturma). Md 172 ve sonrası başka analisttedir; burada yuva açılmaz. Kaynaklar:
- `mevzuat/5271.txt` (349 madde başlığı; kapsamda 175), `5271-madde-kapsam.txt`, `5271-mevcut-sorular.txt` (699 soru; ayrıştırmada 703 blok, 113'ü madde etiketsiz);
- kardeş taban: `yakalama-mevcut-sorular.txt` (47), `arama-mevcut-sorular.txt` (63), `2559-mevcut-sorular.txt` + `2559-diger-konu` (119), `adli-kolluk-mevcut` + `diger-konu` (8+), `5395-mevcut`, `teknik-takip-mevcut`, `3713-mevcut`; metinler `yakalama.txt`, `arama.txt`;
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: CMK sorusu YOK (iki dosyada "Ceza Muhakemesi" yalnız atıf olarak geçiyor). PAEM'in CMK'yı nasıl sorduğu bu yüzden bankadaki resmî biçimli sorulardan çıkarıldı (§1);
- `rapor/banka-kusur-*.md`, `rapor/durum.md` (yönetmelik taraması; CMK 153/4 ↔ yönetmelik çelişkisi notu), bellek notu "bankada dipnot yok".

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/cmk-a/indirilen/5271-iframe.html`), düz metne çevrildi (`tur19/cmk-a/resmi.txt`) ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı (`tur19/cmk-a/betik/karsilastir.py`; çıktı `fark.txt`). Banka taraması `betik/ara.py` (CMK + kardeş dosyalar) ve `betik/ozet.py` ile yapıldı. Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer. **⚑ metinde yok**: metin dışı bilgi; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluğun sahada uyguladığı ya da kolluk amirinin bilmesi gereken hüküm. **kardeş**: aynı kuralı yönetmelik ya da PVSK adıyla ölçen bankadaki soru (çakışma tabanı). **TL**: para tutarı.

> §3 ve §5 hükümlerin içeriğini yazar; sınav gözcüsüne verilmez. §7 yuva satırlarında cevap yoktur.

## 0. Özet tablo

| Kapsam | Bankada (konu) | md 1–171 etiketli | Etiketsiz | Resmî biçimli (tam ad + tırnaklı madde başlığı) | Kapsamda madde | Sorusuz dolu madde | 1–2 sorulu dolu madde | Asıl çakışma tabanı |
|---|---|---|---|---|---|---|---|---|
| CMK md 1–171 | 699 | 347 | 113 (≈45'i öğreti/kavram; ≈30'u md 1–171 hükmü) | 40 | 175 | 51 | 59 | Yakalama Yön. (47), Arama Yön. (63), PVSK Ek 6 ve md 5, Adli Kolluk Yön., 5395 md 18–20 |

- **Banka bu yarıda çok dolu ve çoğu ezber düzeyinde.** En kalabalık maddeler: md 2 (24), 91 (19), 135 (14), 171 (11), 100 (10), 39 (9), 102 (9), 139 (8), 142 (8), 12 (7). Koruma tedbirlerinin süre ve merci ızgarası (24/48 saat, üç gün, otuzar gün, üç hafta, iki ay, hâkim ↔ savcı ↔ kolluk amiri) birden çok kez ve mükerrer çiftlerle ölçülmüş.
- **"Sorusuz" görünen maddelerin yarısı gerçekte kardeş yönetmelik sorularıyla dolu.** md 92, 93, 95/2, 120, 121, 122, 123–124, 126, 166, 168 için CMK etiketiyle soru yok; ama aynı cümle Yakalama Yön. md 7, 8, 26; Arama Yön. md 12, 15, 16, 30; Adli Kolluk Yön.; PVSK Ek 6 adıyla bankada ölçülmüş. Bu maddelerde yuva AÇILMAZ.
- **PAEM'in CMK davranışı (§1):** tam ad + tırnak içinde madde başlığı + "yanlıştır/doğrudur"; şıklar madde cümleleri, yanlış şık tek unsur değiştirilerek kurulur (merci, sayı, olumsuzluk). Madde seçimi kolluk çekirdeğiyle sınırlı değil: 38/A, 69, 72, 133, 142, 27 gibi çevre maddeler de sorulmuş. Çıkarım: PAEM bu kanunda "maddeyi okumuş olmayı" ölçüyor; yeni soru aynı bilgiyi koşul → kural ve komşu hüküm ayrımıyla ölçmeli.
- **Gerçek boşluklar** üç kümede: (a) 2023–2026'da eklenen hükümler (139/4 ek cümle, 128/A, 80/2–4, 100/3-k); (b) kolluğun uyguladığı ama bankanın yalnız süresini/merciini ölçtüğü maddelerin öbür unsurları (91/4 ön şartı, 129/2–3, 117/2–3, 131, 154/2 sonucu, 161/5 ikinci yarı, 169/7); (c) hiç dokunulmamış kısa hükümler (48, 52/2, 76, 156, 159).
- **Dürüst sayım.** Kestirmesiz, bankada ve kardeş tabanda ölçülmemiş, PAEM değeri taşıyan yuva sayısı **14**'tür (üç parti: 5 + 5 + 4). Beklenen KABUL **7–9**. Yedeklerle (10) birlikte bile 24'ü geçmez; fazlası bankayı yineler, kataloğa ya da öğretiye kayar.
- **Metin.** Banka metni md 1–171'in 175 başlığının tamamında resmî gövdeyle sözcük sözcük aynıdır (yalnız boşluk farkı). Asıl tuzaklar dipnotta: md 82 ve md 134'ün ertelenmiş AYM iptalleri; ayrıca kanunun kendi içindeki **ölü atıflar** (138/2 → 135/6; 85/1 → 250/1; 100/3 ve 135/8'de mülga kanun adları).
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur; soru bunları kıran olguyla kurulur:
  - "gecikmesinde sakınca varsa savcı, savcıya ulaşılamazsa kolluk amiri";
  - "konuta giren her işlem hâkim kararı ister";
  - "kısıtlayıcı her tedbirde hâkim onayı 24 saat";
  - "müdafi yoksa işlem yapılamaz";
  - "mağdur razıysa karar gerekmez" (md 76'da yarı doğru, yarı yanlış: lehte);
  - "terör dosyasında kimlik gizlenir";
  - "memur hakkında soruşturma izne bağlıdır" (161/5'te yanlış: lehte).

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| 90/1–5 | herkesin ve kolluğun yakalama yetkisi; hak bildirimi; savcıya bilgi | 4 + kardeş 4; 90/2 ve 90/3 ikişer kez | tükendi |
| 91/1–3, 5–7 | süreler, uzatma, başvuru, yeniden yakalama | 19 + kardeş 6 | tükendi |
| **91/4** | kolluk amirinin gözaltı kararı | yalnız süreler (2); "mülki amirce belirlenen kolluk amiri" iki kökte basılı | 5271a-p1 #1 (ön şart) |
| 92, 93, 95 | denetim, kelepçe, yakınlara ve konsolosluğa bildirim | CMK'da 1; kardeş 3 (Yön. md 7, 8, 26) | tükendi (kardeş) |
| 96, 97 | şikâyete yetkiliye bildirim; yakalama tutanağı | 0 | yedek (zayıf) |
| 98 | yakalama emri; kolluğun da düzenleyebildiği hâl | 4 | tükendi |
| **117** | şüpheli dışındaki kişide arama | 0 (kardeşte de yok) | 5271a-p1 #2 |
| 118, 119 | gece arama; karar ve emir | 2 + 6 + kardeş ≈8 | tükendi |
| 120–124, 126 | hazır bulunacaklar, belge, kâğıt inceleme, teslim yükümü | CMK'da 3; kardeş 7 | tükendi (kardeş) |
| 127 | elkoyma emri; 24/48 saat | 4 (ikisi aynı kök) + kardeş 2 | tükendi |
| **128/A** | bilişim suçlarında hesabın askıya alınması | 1 (savcının karar süresi; vaka) | 5271a-p1 #5 |
| **129/2–3** | postada elkonulan gönderinin açılması | 0 (129/1 iki kez) | 5271a-p1 #3 |
| **131** | elkonulan eşyanın iadesi | 0 (132/2 iki kez) | 5271a-p1 #4 |
| **139/4** | gizli soruşturmacının ses veya görüntü kaydı (7445) | 0 (139'un öbür fıkraları 8 kez) | 5271a-p2 #3 |
| 147, 148 | ifade tarzı; yasak usuller; müdafisiz ifade; yeniden ifade | 2 + 6 + kardeş 4 | tükendi |
| 149/2, 150 | üç avukat; zorunlu müdafi | 5 + 3 + kardeş 3 | tükendi (150/3 ↔ Yön. md 20 çelişkisi: Şüpheli noktalar) |
| **154/2** | görüşmenin kısıtlanması | süre (2); sonucu ölçülmemiş | 5271a-p3 #3 |
| **156** | müdafi görevlendirme usulü | 0 | 5271a-p3 #2 |
| **159** | şüpheli ölümün ihbarı; gömme izni | 0 | 5271a-p2 #2 |
| 161/2–3 | bildirme; yazılı ve sözlü emir | 1 + kardeş 1 | sorulmaz |
| **161/5** | emri yapmayan kolluk hakkında doğrudan soruşturma | yalnız birinci yarı (doğru önerme) ve "en üst dereceli kolluk amiri" | 5271a-p3 #1 |
| 164–166, 168 | adli kolluk; değerlendirme raporu; olay yerinde men | CMK'da 0; kardeş 4 (164/3, 166, 168 basılı) | 165 yedek; ötekiler tükendi |
| **169/7** | kolluk tutanağında sicil numarası | 0 | 5271a-p3 #4 |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi. md 1–171 arasındaki 175 madde başlığının hepsi resmî metinde var; gövdeler sözcük sözcük aynı. Betiğin bulduğu sekiz fark boşluk ya da dipnot rakamı artığıdır (md 119, 135, 140, 140/A, 141 ×2, 144, 151, 169). Eksik, kaymış ya da kırpılmış fıkra yok. Değişiklik şerhleri ("(Ek: …)", "(Değişik: …)") bankada gövdede duruyor. Başlık farkları: md 1 başlıksız (resmî metinde de başlık yok; "Kanunun kapsamı" bölüm adıdır); **md 128/A, 134 ve 151'in başlıkları bankada kırpık** (iki satırlık başlığın yalnız ikinci satırı alınmış: "askıya alınması ve elkoyma", "ve elkoyma", "yasaklanma").

**Resmî değişiklik cetveli: md 1–171'e dokunan satırlar (2019 sonrası, aynen)**

| Değiştiren | Madde (kapsam içi) | Yürürlük |
|---|---|---|
| 7188 | 102, 171 | 24/10/2019 |
| AYM 24/7/2019, E. 2018/73, K. 2019/65 | 151 (ibare iptalleri) | 29/11/2019 |
| 7196 | 100 | 24/12/2019 |
| 7242 | 109, 112 | 15/4/2020 |
| 7262 | 123 | 31/12/2020 |
| 7331 | 12, 94, 100, 101, 109, 137, 170 · 44 · 110, 110/A | 14/7/2021 · 1/9/2021 · 1/1/2022 |
| 7406 | 100 | 27/5/2022 |
| **7445** | **139** | 5/4/2023 |
| **7499** | **41, 141, 142, 144** | 1/6/2024 |
| **7528** | **100** | 18/10/2024 |
| **7571** | **128/A** (yeni madde) | 25/12/2025 |
| **7589** | **80** | 31/7/2026 |
| **AYM 25/12/2025, E. 2025/141, K. 2025/274** | **82** ("80. maddenin (2) numaralı fıkrası yönünden") | yayımdan dokuz ay sonra: **18/12/2026** |
| **AYM 12/2/2026, E. 2023/128, K. 2026/36** | **134** (maddenin tamamı) | yayımdan dokuz ay sonra: **25/2/2027** |

- Cetvelde 7531 (253, 254, Geçici 7), 7532 (226, 236), 7533 (250), 7593 (174, 253) md 1–171'e dokunmuyor. **7550 cetvelde yok**: bu kanun 5271'i değiştirmemiş görünüyor (cetvele göre).
- md 3 mülgadır (KHK 700; 9/7/2018). Bankada "Görev" başlığıyla ve yalnız şerhle duruyor.

**Son üç yılda değişen hükümler ve bugünkü metin**

| Hüküm | Resmî şerh ya da dipnot | Bugünkü metin | Kullanım |
|---|---|---|---|
| 41/1 | [3]: 7499 "yedi gün" → "iki hafta" | "engelin kalkmasından itibaren iki hafta" | Bankada 4 soru. Sorulmaz. "Yedi gün" yalnız çeldirici; ama 25/2'de yürürlükteki yedi gün var ✱. |
| **80/2** | 7589 ile değişik | mahsus sisteme kayıt; derhâl ya da yirmi yıl sonra yok etme; silme talebi | "Yirmi yıl" bankada (1). Sorulmaz. |
| **80/3–4** | 7589 ile ek | sistem kayıtlarının başka soruşturmada kullanılması; başvuru yolu; ortak yönetmelik | Ölçülmemiş. **Yalnız yedek** (aşağıdaki nota bak). |
| **82** | [9]: AYM, "80/2 yönünden" iptal; 18/12/2026 | metin duruyor | **Yuva yok.** Soru, şık ve açıklamada "yönetmelikte gösterilir" hükmü 75–81 için de yazılmaz. |
| 100/3-k | 7528 ile ek | eğitim personeline karşı görev sırasında/sebebiyle kasten yaralama | Ölçülmemiş; j bendi (sağlık personeli) bankada. Yedek (ayna riski). |
| **128/A** | 7571 ile ek | askıya alma, bildirim, elkoyma, on gün, TL cezası | 1 soru (128/A/2). p1 #5. (7)'deki tutarlar TL. |
| **134** | [32]: AYM iptali; 25/2/2027 | metin duruyor | **Yuva yok.** Bankada 2 + etiketsiz 1 + md 137 etiketli karşılaştırma sorusu var; iptal yürürlüğe girince bakılacak (bellek notundaki takvim). 134'ün değerleri (24 saat, "derhâl imha") çeldirici de yapılmaz. |
| 139/4 ikinci cümle | 7445 ile ek | hâkim izniyle ses veya görüntü kaydı; yalnız 139/7-a-1 suçu; kamuya açık yerler ve işyerleri | Ölçülmemiş. p2 #3. |
| 141/1-k, l; 141/2 | [50]: 7499 | "adli kontrol" eklendi; (l) bendi yeni | (l) bendi bankada (öncüllü, 1). Sorulmaz. |
| 142/2, 142/5, 142/8 | 7499; [51] "onbeş gün" → "iki hafta" | Tazminat Komisyonu ayrımı; istinaf; BAM kararı kesin | 142 bankada 8 kez; 142/8 yeni cümlesi ölçülmüş (1). 142/2'nin Komisyon ayrımı ölçülmemiş; PAEM kolluk değeri D. Sorulmaz. |
| 144/1 | [52]: 7499 | "adli kontrol altına alınan" eklendi | bankada 1; sorulmaz |
| 61 | [4]: 2026 Tanıklık Ücret Tarifesi | tarife her yıl değişir | sorulmaz |

**80–82 kümesi hakkında not.** AYM kararı (25/12/2025) md 82'yi "80/2 yönünden" iptal etti; kanun koyucu 7589 ile 80/2'yi yeniden yazdı ve yönetmelik dayanağını 80/4'e taşıdı. 80'in yeni metni yürürlüktedir ve doğrulanmıştır. Yine de iptalin yürürlük günü (18/12/2026) henüz gelmedi ve 80/4'teki yönetmeliğin çıkıp çıkmadığı **doğrulanamadı**. Bu yüzden 80/3 yalnız yedektir; 80/4 ("yönetmeliği kim çıkarır") hiç yazılmaz. Resmî sayfadaki [9] no'lu dipnotta "iptal" sözcüğü düşmüş ("… yönünden edilmiştir"); yazım hatası, anlam açık.

**Kanunun kendi içindeki ölü ya da kaymış atıflar (resmî metinde de böyle; soru konusu olmaz)**

| Hüküm | Atıf | Durum | Karar |
|---|---|---|---|
| **138/2** | "135 inci maddenin **altıncı** fıkrasında sayılan suçlar" | Katalog bugün 135/**8**'dedir; 135/6 iletişimin tespitine ilişkin fıkradır (6526 ve 6572 teselsülünden sonra atıf güncellenmemiş). | 138/2'de yuva AÇILMAZ. Bankada 138/1 ölçülmüş (1); 138/2 ölçülmemiş ama atıf iki okumalı. |
| **85/1** ikinci cümle | "250 nci maddenin birinci fıkrası kapsamına giren suçlar"da adli kolluk amirinin yer gösterme yaptırması | md 250 bugün seri muhakeme usulüdür (7188); atfın eski karşılığı metinde yok ⚑. | Bankada bir soru bu cümleyi doğru önerme sayıyor (Şüpheli noktalar). Yer göstermede yuva yok. |
| 100/3-c, d; 135/8-c | 4389 sayılı Bankalar Kanunu; 4926 sayılı Kaçakçılıkla Mücadele Kanunu | ikisi de mülga (5411, 5607). 153/2 ise güncel adları kullanıyor. | Katalog öğesi olarak doğru şık ya da çeldirici olmaz. |
| 164/1 | 485 sayılı KHK md 8; 3201 md 8, 9, 12; 2803 md 7; 2692 md 4 | 485 sayılı KHK mülga; öbür atıfların güncelliği **doğrulanamadı** | 164/1 sorulmaz. |
| 128/1 son cümleler | "Hazine Müsteşarlığı" | eski kurum adı | rapor veren kurumlar listesi sorulmaz |
| 167 | "yürürlük tarihinden itibaren altı ay içinde" yönetmelik | tükenmiş hüküm | sorulmaz |
| 151/3–4 | AYM 2019 ibare iptalleri | bankadaki metin iptal sonrası hâlidir | 151'de yuva yok (2 soru var) |

**Para tutarları.** 94/3 ("bin Türk lirası") ve 128/A/7 (alt–üst sınır) TL'dir; doğru şık, çeldirici ya da vaka olgusu olmaz. 94/3'ün merci ve yaptırım türü bankada iki kez ölçülmüş.

**Eski değerler: yalnız çeldirici olabilir, doğru şık olmaz**

| Eski değer | Yer | Not |
|---|---|---|
| yedi gün | 41/1, 7499 öncesi | 25/2'de (hâkimin reddi) yürürlükte ✱ |
| on beş gün | 142/5, 7499 öncesi | 137/4'te yürürlükte ✱ |
| "ağır ceza mahkemesince oy birliğiyle" | 139/1 ve 140/2, 6763 öncesi | bankada bir yanlış şık bunu kullanıyor; yeniden kullanılmaz |
| 134'ün bütün değerleri | 25/2/2027'de kalkacak | çeldirici bile olmaz |

---

## §1 Resmî biçimli sorular (PAEM'in bu kanunu nasıl sorduğu)

Resmî korpus dosyalarında CMK yok; `5271-mevcut-sorular.txt` kaynak etiketi taşımaz. Bankadaki soruların biçimi dört kümeye ayrılıyor (md 1–171 etiketli + etiketsiz 460 soru üzerinden):

| Küme | Ayırt edici iz | Sayı | Tür |
|---|---|---|---|
| A | "5271 sayılı Ceza Muhakemesi Kanunu’na göre" + tırnak içinde madde başlığı | 40 | PAEM / GYS biçimi (resmî korpustaki PAEM 8–10 kalıbıyla aynı) |
| B | "Ceza Muhakemesi Yasası'na göre", "yargıç", "kanıt" | 55 | ders kitabı / deneme |
| C | "5271 sayılı CMK'ya göre" | 38 | kurum sınavı (hâkimlik, kaymakamlık tipi) |
| D | düz kesmeli tam ad; tarih ve saat hesabı | 36 | bankanın sonradan eklenen güncel soruları |
| E | kanun adı yok; öğreti ve kavram | 291 | ders kitabı (öğreti); türetim tabanı değil |

**A kümesinin madde dağılımı (40):** md 2 ×3 · 5 · 7 · 9 · 27 · 38/A ×3 · 39 · 45 · 58 · 69 ×2 · 72 · 90 · 91 ×2 · 98 · 102 · 109 · 110/A · 119 · 127 ×2 · 128 · 132 ×2 · 133 · 139 ×2 · 142 ×3 · 146 · 148 · 149 · 161 · etiketsiz 1 (seri muhakeme).

| Özellik | A kümesinde | Yeni soruya etkisi |
|---|---|---|
| Kök | "… ile ilgili aşağıdakilerden hangisi yanlıştır?" 21; "doğrudur" 7; doğrudan (kaç, kim, hangisi) 9; "sayılmamıştır" 2; boşluk 1 | Olumsuz önerme kalıbı bankada zaten fazla (md 1–171 etiketli 347 sorunun 138'i olumsuz). Yeni partilerde olumsuz kök en çok bir. |
| Şık | madde cümlesi aynen; yanlış şık tek unsurla bozulur: merci (kolluk ↔ savcı ↔ hâkim), sayı (24 ↔ 36 ↔ 48), olumsuzluk, "da" ↔ "de değil" | Çeldirici aynı maddenin komşu fıkrasından ya da komşu maddeden gelmeli; uydurma merci yazılmaz. |
| Madde seçimi | Kolluk çekirdeği (90, 91, 98, 119, 127, 146, 148, 149, 161) yarısı; öbür yarısı çevre maddeler (38/A, 69, 72, 133, 142) | PAEM "kolluk amiri bunu bilmeli mi" süzgeci uygulamıyor; ama biz uyguluyoruz (ek §Analist brifi). Çevre maddelerde yuva açılmadı. |
| Tekrar | 127 iki sınavda aynı kök ve aynı tuzak (24 ↔ 48 ↔ 36); 38/A üç kez; 142 üç kez; 132 iki kez; 139 iki kez; 69 iki kez | PAEM aynı maddeye geri dönüyor. Bu maddelerin ölçülmemiş fıkraları değerlidir (139/4, 131 ↔ 132, 128/A ↔ 127). |
| Düzey | 40'ın 38'i bilgi; vaka 0; koşul → kural 2 (27, 69) | Yeni soruların ayırt ediciliği [K→K] ve A açılarından gelmeli. |

**Çıkarım.** PAEM'in CMK soruları "madde başlığını tanı, bozulmuş cümleyi bul" tipindedir ve banka bu tipi bütün yoğun maddelerde tüketmiştir. Açık kalan alan, aynı maddelerin *koşulu* (hangi hâlde, hangi suçta, kim için) ve *sonucu* (ne yapılamaz, kime bildirilir) ile komşu iki rejimin ayrımıdır.

## §2 Bankada ölçülenler (yeniden sorulmaz)

md 1–171 etiketli 347 soru: 339'u beş şıklı, **8'i dört şıklı**. Olumsuz kök 138, öncüllü 35. Doğru şık dağılımı A53 B65 C79 D79 E69 (dengeli). Aşağıda yalnız yuva açılması düşünülen maddeler ve komşuları var.

| Hüküm | Açı | Kaç kez · nerede | Sızıntı ve karar |
|---|---|---|---|
| 43/1–2, 43/5 | Ş | 2 (biri kusurlu: Şüpheli noktalar) | "tutuklu işlerde zorla getirme" ve "çağrı kâğıdına bağlanan sonuçlar" basılı. Sorulmaz. |
| 44/1 | Sn | 1 (giderler doğru önerme; disiplin hapsi yanlış şık) | Sorulmaz. 44/1 ek cümle ve 44/2 ölçülmemiş; D. |
| 45, 46 | K | 3 + 2 + etiketsiz 1 | tükendi; 46/2 "rıza olsa da avukat" iki kez |
| 47 | S, Ş | 2 | tükendi |
| **48** | — | 0 | açık (p2 #5) |
| 50, 51, 54 | K, M | 2 + 2 + 1 + etiketsiz 1 ("15") | tükendi |
| 52/3 | Ş | etiketsiz 1 (mağdur çocukta kayıt zorunlu: doğru önerme) + md 236 soruları | Sorulmaz. **52/2 ölçülmemiş.** |
| 58 | M, Ş | 1 (beş şıkkı 58/2–4'ün cümleleri) | tükendi; 58/5 kökte basılı |
| 60 | S, M, Sn | 5 | tükendi |
| 74 | S, M, Sn | 5 | tükendi |
| 75 | S, M, Ş | 4 (24/24 saat; hekim; itiraz; 75/5 eşiği doğru önerme) | tükendi; "üst sınırı iki yıldan az" basılı |
| **76** | — | 0; bir yanlış şık "beden muayenesi şüphelilerle sınırlıdır" diyor | açık (p2 #1) |
| 78 | Ş | 1 (öncüllü) | sorulmaz |
| 80/2 | S | 1 ("20 yıl") | sorulmaz; 80/3 yedek |
| 81 | M | 1 ("yalnız savcı") | Sorulmaz. 81/1 eşiği ölçülmemiş; ✱ 75/5 ile ters çift, yedek bile değil. |
| 83, 84/5 | M, Ş | 2 (83/1, 83/2, 84/5 doğru önerme) | tükendi |
| 85 | M, Ş | 3 + kardeş 2 | tükendi; ayrıca ölü atıf |
| 86, 87, 88 | M, Ş | 1 + 2 + 1 | tükendi |
| 90/1–5 | Ş, M | 4 + kardeş 3; **90/6 yanlış şıkta** ("emniyet amiri") | Sorulmaz. 90/6'nın doğru aktörü basılmamış; değer D. |
| 91/1, 91/3 | S | ≈10 (uzatma dört ayrı soruda) | mükerrer; sorulmaz |
| 91/4 | S | 2 (dört gün; 24 ↔ 48 karşılaştırması) | Kökler "mülki amirce belirlenen kolluk amirinin kararıyla" der. **Ön şart ve suç kataloğu ölçülmemiş.** |
| 91/5–7 | M, S, Ş | 6 | tükendi |
| 92, 93, 95 | M, Ş | CMK 1; kardeş: Yön. md 26 (denetim), md 7 (kelepçe), md 8 (konsolosluk; yakınına haber) | tükendi (kardeş) |
| 94 | S, M | 5 (24 saat ×3; 94/3 ×2) | tükendi |
| 98 | M | 4 | tükendi |
| 100 | Ş, K | 10 + etiketsiz 1 | 100/3-j "tehdit" tuzağıyla ölçülmüş; 100/3-k açık (yedek) |
| 101–105, 107, 108 | M, S | 4 + 9 + 2 + 1 + 1 + 1 + 3 | tükendi (108 üç kez aynı değer) |
| 109 | K, Sn | 6 | 109/4 ölçülmemiş (yedek); 109/6 mahsup ölçülmüş |
| 110, 110/A, 111, 112 | S, M | 2 + 3 + 1 + 1 + etiketsiz 1 | tükendi |
| 113–115 | — | 0 | açık ama D (güvence; yargılama içi) |
| 116 | K | 1 ("makul şüphe") + kardeş 1 | sorulmaz |
| **117** | — | 0; kardeşte de yok | açık (p1 #2) |
| 118 | İ | 2 + kardeş 2 | tükendi; istisnalar basılı |
| 119 | M, Ş | 6 + etiketsiz 1 + kardeş 4 | tükendi |
| 120, 121 | K | CMK 0; kardeş: Arama Yön. md 30, md 12 | tükendi (kardeş) |
| 122 | M | 2 + kardeş 2 | tükendi |
| 123, 124 | Sn, İ | 2 (öncül II; "üç ay disiplin hapsi" yanlış şık) + kardeş 2 | tükendi |
| 126 | İ | etiketsiz 2 + kardeş 1 | tükendi |
| 127 | S, M | 4 + kardeş 2 | tükendi; 127/5 ölçülmemiş, D |
| 128 | K, Ş | 4 | Rapor şartı (128/1) ölçülmemiş; kurum adları eski. Yalnız 128/A/4'ün karşı ucu olarak anılır. |
| 128/A | S | 1 (128/A/2; vaka) | Kök "kripto varlık hizmet sağlayıcısı … hesabı askıya almıştır" der: **askıya almaya kimin karar verdiği kökte basılı.** 128/A/4 açık. |
| 129/1 | M, Ş | 2 (biri etiketsiz vaka: uyuşturucu soruşturması, postanedeki mektup) | 129/1 tükendi. **129/2–3 ölçülmemiş.** |
| 130 | M, Ş | 1 + etiketsiz 1 + kardeş 4 | tükendi |
| **131** | — | 0 | açık (p1 #4) |
| 132 | M | 2 (ikisi de 132/2) | tükendi |
| 135, 137, 139 (1–3, 5–7), 140 | S, M, K | 14 + 2 + 8 + 6 | tükendi; **139/4 ikinci cümle ölçülmemiş** |
| 136 | — | 0; bir soruda dolaylı | D (sağduyu) |
| 138/1 | M | 1 | 138/2 ölü atıf; sorulmaz |
| 141–144 | K, S, M | 3 + 8 + 0 + 1 | tükendi (143/3 açık; D) |
| 145, 146 | S, Sn | 3 (146/2, 3, 5, 6, 7 doğru önerme) | tükendi |
| 147 | Ş | 2 + etiketsiz 2 + kardeş 1 | tükendi |
| 148 | Sn, M | 6 + kardeş 3 | tükendi |
| 149 | S | 5 + kardeş 2 | tükendi |
| 150 | Ş | 3 + kardeş 2 | tükendi; kardeş çelişkili |
| 153 | İ | 2 (153/3 öncüllü) | tükendi |
| 154/1 | Ş | kardeş 2 (Yön. md 21) | tükendi |
| 154/2 | S | 2 ("24 saat"; kök "savcının istemi üzerine hâkim kararıyla" der) | **Son cümle ve suç grubu ölçülmemiş.** |
| **156** | — | 0; kardeş yalnız 150/1'i basıyor | açık (p3 #2) |
| 157, 158, 160 | K, Sn | 1 + 3 + etiketsiz 2 + 1 | tükendi (158/1–4, 6, 7 doğru önerme) |
| **159** | — | 0 | açık (p2 #2) |
| 161/1, 3, 5 (ilk yarı), 6, 9 | M, Ş | 4 (dördü de tek "yanlıştır" sorusunda doğru önerme; "en üst dereceli kolluk amirleri" ayrı soruda) | **161/5'in kolluk âmir ve memurlarına ilişkin yarısı ölçülmemiş.** 161/2 kardeşte (Yön. md 6). |
| 162, 163 | M | 1 + 2 (aynı bilgi) | tükendi |
| 164/3, 166, 168 | K, M, Sn | kardeş: Adli Kolluk Yön. md 5 (A şıkkı 164/3'ü basıyor), değerlendirme raporu ×2, PVSK Ek 6 (olay yerinde men) | tükendi (kardeş) |
| **165** | — | 0 | yedek |
| **169** | — | 0; kardeş yalnız imzadan kaçınmayı ölçüyor (Yön. md 28) | 169/7 açık (p3 #4) |

**Mükerrer çiftler (banka içi; kullanıcıya bilgi):** 127 ("yanlıştır", aynı kök, iki kayıt) · 38/A (iki kayıt, aynı yanlış önerme) · 108 otuz gün (üç kayıt) · 163 (iki) · 94 yirmi dört saat (üç) · 142 yetkili mahkeme (iki) · 91/3 uzatma (dört) · 140 üç hafta (üç) · 132/2 (iki) · "çocuk mağdurların dinlenmesi" (iki; `banka-kusur-ikinci-dalga.md` A7'de kayıtlı).

**Banka kökü sızıntıları (yeni soru bunların verdiği cevaba dayanamaz):**
- 128/A vakası: askıya alma kararını hizmet sağlayıcının verdiği kökte yazılı.
- 91/4 soruları: "mülki amirce belirlenen kolluk amiri" kökte yazılı.
- 154/2 sorusu: "Cumhuriyet savcısının istemi üzerine hâkim kararıyla" kökte yazılı.
- md 58 sorusu: 58/5 (yalnız örgüt suçları) kökte yazılı.
- md 161 "yanlıştır" sorusu: 161/1, 161/5 ilk yarı, 161/6, 161/9 doğru önerme.
- md 146 "yanlıştır" sorusu: 146/2, 3, 6, 7 doğru önerme.
- md 158 "yanlıştır" sorusu: 158/1, 2, 3, 7 doğru önerme.
- Etiketsiz postada elkoyma vakası: 129/1'in tam cevabı şıkta.

## §3 Madde madde değer tablosu (yalnız adaylar)

### Tanıklık, beden muayenesi, keşif, ölüm (md 43–89)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 44/1 ek cümle, 44/2 | D | Sn | | | boş | usul kırıntısı | yazılmaz |
| **48** | O | A | ◆ kısmen | evet | boş | "yakını varsa çekinir" sezgisi yanlış rejime (45) götürür: lehte | **p2 #5** |
| 49 | D | Ş | | | boş | — | yalnız çeldirici |
| **52/2** | O/Y | Ş | ◆ | evet | boş | "soruşturmada yüzleştirme serbesttir" sezgisi yanlış: lehte | **p2 #4** |
| 52/3–4 | O | Ş | | | 52/3 dolu | — | sorulmaz |
| 53, 55–57, 59, 61 | D | K | | | boş | ezber, tören | yazılmaz |
| **76/1–3** | Y | İ, A | ◆ | evet | boş | "rıza varsa karar gerekmez" yarı doğru; soybağı istisnasını vermez: lehte | **p2 #1** |
| 76/4 | O | M, Sn | | evet | boş | "kanuni temsilci karar verir" sezgisi doğruya gider; ikinci basamak (temsilci şüpheliyse) vermez | yedek |
| 77 | D | Ş | | | boş | sağduyu ("istemi hâlinde kadın hekim") | yazılmaz |
| 79 | O | M | | | boş | "sadece hâkim" 139 ve 135 ile karışır; değer orta, teknik | yazılmaz |
| 80/3 | O | M | ◆ kısmen | evet | boş | "kişisel veri → hâkim" sezgisi yanlış: lehte; ama küme hareketli | yedek |
| 81/1 | O | S | ◆ | | eşik boş | 75/5 ile ters çift ✱; PVSK md 5 gölgesi | yazılmaz |
| 84/1–4 | D/O | K | | | boş (84/5 dolu) | sağduyu | yazılmaz |
| 89 | D | K | | | boş | teknik | yazılmaz |

### Koruma tedbirleri (md 90–144)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 90/6 | D | M | ◆ | | yanlış şıkta | "emri veren ister" sağduyusu | yazılmaz |
| **91/4 ön şart** | **Y** | Ş | ◆ | evet | boş | "gecikmesinde sakınca" ve "savcıya ulaşılamama" varsayılanları YANLIŞ şıktır: lehte | **p1 #1** |
| 91/4 katalog | O | K | ◆ | | boş | liste ezberi; TCK madde numaraları | yedek |
| 91/4 süre sonu (savcıya bilgi) | O | Sn | ◆ | | boş | "savcıya bildirilir" varsayılanı | yazılmaz |
| 96 | O | M, Sn | ◆ | evet | boş | "mağdura bildirilir" sağduyusu doğruya yaklaşır | yedek (zayıf) |
| 97 | D/O | K | ◆ | | boş | tutanak listesi; Yön. md 6 gölgesi | yazılmaz |
| 106 | D | Ş | | | boş | sağduyu | yazılmaz |
| 109/4 | O | Ş | ◆ kısmen | evet | boş | "gebe kadın tutuklanamaz" aşırı okuması yanlış: lehte; "altı ay" S | yedek |
| 113–115 | D | K | | | boş | yargılama içi | yazılmaz |
| **117/2–3** | **Y** | A, İ | ◆ | evet | boş | "üçüncü kişinin evi ayrı karar ister" sezgisi karar merciine kayar; soru şarta kilitlenmeli | **p1 #2** |
| 120/3, 121 | O | K | ◆ | | kardeş dolu | — | sorulmaz |
| 127/5 | D | Sn | | | boş | sağduyu | yazılmaz |
| **128/A/4** | O/Y | A | ◆ | evet | boş | "elkoyma: hâkim, savcı, kolluk amiri" varsayılanı (127) yanlış: lehte | **p1 #5** |
| 128/A/1 katalog | O | K | ◆ | | boş | liste; bent harfleri | yedek |
| 128/A/3, 5, 6 | D/O | Sn | | | boş | sağduyu | yazılmaz |
| 128/A/7 | — | S | | | boş | TL; "on gün" ✱ 137/3 | yazılmaz |
| **129/2–3** | **Y** | İ, M | ◆ | evet | boş | "kolluk hiç açamaz" ve "hâkim kararıyla açar" iki varsayılan da yanlış: lehte | **p1 #3** |
| 129/4–5 | D | Sn | | | boş | sağduyu | yazılmaz |
| **131/1** | O/Y | A, M | ◆ | evet | boş | "elkoymayı kim onayladıysa o iade eder" (hâkim) varsayılanı eksik: lehte; iki doğru riski | **p1 #4** |
| 131/2 | D | Sn | | | boş | sağduyu | yazılmaz |
| 136 | D | İ | | | boş | sağduyu | yazılmaz |
| 138/2 | — | A | ◆ | | boş | ölü atıf | **yuva yok** |
| **139/4 ikinci cümle** | **Y** | Ş, M | ◆ | evet | boş | md 140 bilgisi (savcı da karar verir; katalog geniş) yanlışa götürür: lehte | **p2 #3** |
| 143/3 | D/O | Sn | | | boş | "Devlet rücu eder" sağduyusu | yazılmaz |

### İfade, savunma, soruşturma (md 145–171)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 152 | D | Ş | | | boş; etiketsiz "kolektif savunma" sorusu öğreti | — | yazılmaz |
| **154/2 son cümle** | Y | Sn | ◆ | evet | boş | 148/4'ü bilen aday "müdafisiz ifade alınır, sonra doğrulanır" der: lehte | **p3 #3** |
| 154/2 suç grubu | O | K | ◆ | | boş | bölüm adları; ✱ 110/A, 169/7 | p3 #3'ün olgusu; ayrı yuva değil |
| 155 | D | K | | | boş | duruşma | yazılmaz |
| **156/1-a** | O/Y | M | ◆ | evet | boş | "savcı ister" ve "şüpheli baroya başvurur" varsayılanları yanlış: lehte | **p3 #2** |
| 156/2–3 | O | Sn | ◆ | | boş | sağduyu | #2'nin çeldiricisi |
| **159** | **Y** | M, Ş | ◆ | evet | boş | "gömme izni hekimden/belediyeden" (uygulama bilgisi ⚑) yanlış: lehte | **p2 #2** |
| 161/2 | O | Sn | ◆ | | kardeş | — | sorulmaz |
| **161/5 ikinci yarı** | **Y** | A | ◆ | evet | boş | "memur → soruşturma izni" varsayılanı yanlış: lehte | **p3 #1** |
| 164/2 | O | K | ◆ | | boş | "öncelikle adli kolluk" sağduyu | yazılmaz |
| 165 | O/Y | Ş, Sn | ◆ | evet | boş | "gerektiğinde" belirsiz; sağduyu orta | yedek |
| 169/1–6 | D/O | K | ◆ kısmen | | kardeş kısmen | tutanak listesi | yazılmaz |
| **169/7** | Y | A, İ | ◆ | evet | boş | "terörde kimlik gizlenir" sezgisi türü vermez (kod ad, unvan, hiç yazmama) | **p3 #4** |

**Hiç aday olmayan bloklar.** md 1–42 (görev, yetki, ret, karar, tebligat, süre, eski hâle getirme): 51 "sorusuz dolu" maddenin 11'i burada; hepsi yargılama içi usul, PAEM değeri D. md 62–73 (bilirkişi): 6754 sayılı Kanun ve Bilirkişilik Yönetmeliği gölgesi; D. md 141–144 (tazminat): dolu.

## §4 Değer tabloları

**Süreler ve sayılar (kapsamdaki çekirdek; hepsi bankada)**

| Değer | Yer | Bankada |
|---|---|---|
| yirmi dört saat ✱ | 75/1 ve 76/1 (sunma ve karar) · 91/1 · 91/4 · 91/5 · 94/1–2 · 127/3 (sunma) · 128/A/2 · 128/A/4 · 130/2 · 134/1 · 135/1 · 140/2 · 146/4 · 154/2 | hemen hepsi; 76/1 ve 128/A/4 hariç |
| kırk sekiz saat ✱ | 91/4 (iki ayrı anlamda) · 127/3 · 128/A/1 · 128/A/4 | 91/4 ve 127/3 dolu; 128/A boş |
| on iki saat | 91/1 | 3 |
| üç gün ✱ | 91/3 · 105 | 5 + 1 |
| dört gün | 91/4 | 1 |
| beş gün | 111 | 1 |
| yedi gün ✱ | 25/2 · 105 (örgüt) | 1 + 0 |
| on gün ✱ | 137/3 · 128/A/7 | 1 + 0 |
| on beş gün | 137/4 | 1 |
| iki hafta ✱ | 41/1 · 142/5 | 4 + 0 |
| üç hafta; üç ay ✱ | 74/3 · 140/3; 60/1 · 74/3 · 128/1 · 135/4 | dolu |
| otuzar gün | 108/1 | 3 |
| dört ay | 110/4 | 1 |
| iki yıl ✱ (eşik) | 75/5 "az" · 81/1 "veya daha fazla" · 100/4 "fazla olmayan" | 75/5 ve 100/4 dolu |
| beş yıl ✱ (eşik) | 47/3 ve 125/3 "alt sınırı beş yıl veya daha fazla" · 150/3 "alt sınırı beş yıldan fazla" | 47/3 ve 150/3 dolu |
| yirmi yıl | 80/2 | 1 |
| üç avukat | 149/2 | 5 |

- **Süre sorusu kurulmaz.** Kapsamın çekirdek sürelerinin tamamı bankada; açık kalan birkaç değer (105'in yedi günü, 128/A'nın kırk sekiz saati ve on günü) kanunun en sık değerleriyle çakışıyor ya da TL fıkrasında.
- En sık değer: **yirmi dört saat**. Bilmeyen adayın ilk tahmini budur; hiçbir yeni soruda doğru şık "yirmi dört saat" olmaz.

**Merciler ve aktörler (yuva açılan hükümlerde)**

| Aktör | Yer · iş |
|---|---|
| kolluk amiri (mülki amirce belirlenen) | 91/4 gözaltı kararı |
| kolluk amiri (yazılı emir) | 119/1 arama (konut, işyeri, kapalı alan hariç) · 127/1 elkoyma |
| adli kolluk amiri | 85/1 (ölü atıf) |
| Cumhuriyet savcısı (tek başına) | 81 · 94/3 · 131/1 (hâkim ve mahkemeyle birlikte sayılır) · 159/2 · 129/3 (talimat) · 128/A/2 · 161/5 |
| hâkim (savcı yetkisiz) | 79 · 139/1 ve 139/4 · 132/2 (soruşturmada) |
| hâkim; gecikmesinde sakınca varsa savcı | 75 · 76 · 129/1 · 128/A/4 · 135 · 140 |
| ifadeyi alan merci · sorguyu yapan hâkim · mahkeme | 156/1 |
| ilgili banka, ödeme hizmeti sağlayıcısı, kripto varlık hizmet sağlayıcısı | 128/A/1 |
| kolluk görevlisi, köy muhtarı, sağlık veya cenaze işleriyle görevliler | 159/1 |

## §5 Ayırt etme malzemesi

- **90/2 ↔ 91/4 ↔ 119/1: kolluğun üç "kendiliğinden" yetkisi** ◆ [K→K]
  - 90/2: yakalama; gecikmesinde sakınca + savcıya veya âmire derhâl başvurulamama.
  - 119/1 ve 127/1: arama ve elkoyma; gecikmesinde sakınca + savcıya ulaşılamama + kolluk amirinin yazılı emri.
  - 91/4: gözaltı kararı; **suçüstü hâlleriyle sınırlı** + sayılan suçlar + mülki amirce belirlenen kolluk amiri. Savcıya ulaşılamama şartı yok.
- **116 ↔ 117 ↔ 118/2: kimde, hangi şartla** ◆ [K→K]
  - 116: şüpheli ya da sanıkta makul şüphe yeter (bankada).
  - 117/2: başka kişide arama, aranan kişinin ya da delilin orada bulunduğunun kabulüne olanak veren **olayların varlığına** bağlıdır.
  - 117/3: bu sınırlama şüphelinin bulunduğu ya da izlendiği sırada girdiği yerlerde geçerli değildir.
  - 118/2: gece arama yasağının istisnaları (suçüstü, gecikmesinde sakınca, firar edenin yakalanması) ayrı bir eksendir; eksik aday 117/3 ile karıştırır.
- **129/1 ↔ 129/2 ↔ 129/3** ◆ [K→K]: gönderiye elkoyma kararı (hâkim; gecikmede savcı; katalog aranmaz: bankada) · kolluk zarfı ve paketi **açamaz**, mühürleyip kararı verene teslim eder · sayılan suçlarda **savcının talimatıyla** kolluk açabilir (TCK 174, 188; 6136 md 12, 13; 2863 md 67, 68).
- **131/1 ↔ 132/2 ↔ 127/3**: iadeye savcı, hâkim veya mahkeme karar verir; elden çıkarmaya soruşturmada yalnız hâkim (bankada iki kez); hâkim kararı olmadan yapılan elkoyma hâkim onayına sunulur (bankada).
- **127/1 ↔ 128/1 ↔ 128/A/4** [K→K]: genel elkoymada kolluk amirinin yazılı emri mümkün; 128'de rapor şartı var; 128/A'da elkoyma hâkim kararı ya da gecikmede savcının yazılı emriyledir, **kolluk amiri yoktur** ve **rapor şartı aranmaz**; süre askıya alma süresiyle sınırlıdır.
- **75 ↔ 76: şüpheli ↔ mağdur** ◆ [K→K]
  - 75/1: istem savcı **veya mağdur**; iç beden muayenesi ve örnek.
  - 76/1: mağdurda dış muayene de karara bağlı; cerrahi müdahale yasak; istem yalnız savcı ya da re'sen.
  - 76/2: mağdurun rızası varsa karar gerekmez. 76/3: **soybağı araştırmasında karar gerekir.**
  - 75/5 (üst sınırı iki yıldan az suçlarda yasak) yalnız şüpheli içindir; 76'da eşik yok.
- **139/4 ↔ 140** ◆ [K→K]: teknik araçlarla izleme (hâkim; gecikmede savcı; geniş katalog; kamuya açık yerler ve işyeri; konutta uygulanamaz) ↔ gizli soruşturmacının kayıt yapması (**yalnız hâkim izni**; **yalnız 139/7-a-1 suçu**; kamuya açık yerler ve işyerleri).
- **45 ↔ 48 ↔ 51** [K→K]: yakınlık nedeniyle tanıklıktan bütünüyle çekinme · herhangi bir tanığın, kendisini ya da 45/1'deki yakınlarını kovuşturmaya uğratabilecek **sorulara** cevap vermekten çekinmesi · çekinmeyen yakının yeminden çekinmesi.
- **52/2 ↔ PVSK Ek 6 (teşhis)** ◆: yüzleştirme kovuşturmadan önce yalnız iki hâlde; teşhis PVSK'da ve bankada dört kez. Çapraz soru kurulmaz; "teşhis" sözcüğü yüzleştirme sorusunda geçmez.
- **148/4 ↔ 154/2** ◆ [K→K]: müdafisiz kolluk ifadesi alınabilir, hükme esas alınması doğrulamaya bağlıdır (bankada) ↔ görüşme kısıtlaması süresince **ifade alınamaz**.
- **150 ↔ 156** ◆: kimin için müdafi görevlendirilir (bankada) ↔ baroya istemi kim iletir, hangi baro, görev ne zaman biter.
- **161/5 ↔ 4483 ↔ 161/6** ◆ [K→K]: savcının emrini yapmakta ihmali ya da kötüye kullanması görülen kolluk âmir ve memurları hakkında **doğrudan doğruya** soruşturma · vali ve kaymakam hakkında 4483 · en üst dereceli kolluk amirleri hakkında hâkimlerin usulü (bankada) · vali ve kaymakamın kişisel suçunda BAM yerindeki il başsavcılığı (bankada, doğru önerme). "En üst dereceli kolluk amiri"nin kim olduğu ⚑.
- **119/3, 127/2 ↔ 169/7** ◆: arama ve elkoyma tutanağına görevlinin **açık kimliği** yazılır ↔ sayılan suçlarda kolluk tutanaklarına **yalnız sicil numarası**; çağrı iş yeri adresine.
- **159 ↔ 86–87**: ihbar yükümlüleri ve gömme izni (savcının yazılı izni) ↔ ölü muayenesi ve otopsi (bankada).

## §6 Kaçınılacaklar (BAĞLAYICI)

**Takvim ve metin**
1. **md 82 ve md 134**: yuva, şık, çeldirici, açıklama yok. 134'ün değerleri başka soruda çeldirici de olmaz.
2. **138/2** (ölü atıf), **85/1 ikinci cümle** (ölü atıf), **164/1** (mülga KHK atfı), **167**: yazılmaz.
3. **80/4, 82, 99, 140/A, 150/4, 167**: "yönetmelikte gösterilir / yönetmeliği kim çıkarır" soruları yazılmaz (03 kuralı).
4. **TL**: 94/3, 128/A/7. **Tarife**: 61.
5. Katalog öğesi olarak mülga kanun adları (4389, 4926) ve eski kurum adları (Hazine Müsteşarlığı) hiçbir şıkta yer almaz.

**Öğreti (ek md 3)**
6. Etiketsiz ≈45 soru öğretidir (serbest delil, lekelenmeme, muhakeme şartı, zorunlu savcılık, kolektif savunma, basit/yeterli/kuvvetli şüphe sınıflaması, koruma tedbirlerinin ortak özellikleri, delilin özellikleri). Bunların ölçtüğü kavramlar yeni soruda ne doğru şık ne açıklama dayanağı olur.
7. Şüphe dereceleri **adlandırılmaz**: metindeki ifade aynen yazılır ("makul şüphe", "somut delillere dayanan kuvvetli şüphe sebepleri"); "basit şüphe", "yoğun şüphe" yazılmaz. Şüphe derecelerini karşılaştıran ya da adlandıran soru kurulmaz (bankada birkaç tane var: "basit şüphe", "makul suç şüphesi"; biri md 135'te "yeterli şüphe"yi yanlış şık yapıyor).
8. "Koruma tedbiri", "geçicilik", "ölçülülük", "görünüşte haklılık", "muhafaza altına alma ↔ elkoyma ayrımı" gibi öğreti sınıflamaları kök ya da şık olmaz.
9. Hukuka aykırı delilin akıbeti (217, 206: kapsam dışı) ve "zehirli ağacın meyvesi" yorumları yazılmaz. 148/3–4'ün delil sonucu bankada ölçülmüş.

**Dolu kümeler (tek soru bile yazılmaz)**
10. md 2 tanımları (24), md 91/1–3 ve 5–7 (19 + kardeş), md 100 tutuklama nedenleri ve yasağı (10), md 102 süreler (9), md 109–112 (12), md 119 ve 127 karar/emir ızgarası (10 + kardeş), md 135 ve 140 süre ve katalog (20), md 142 (8), md 148 (6), md 149 (5), md 39 (9), md 60 (5), md 74 (5).
11. Yakalama Yön. ve Arama Yön. ile aynı cümleyi taşıyan CMK hükümleri: 90/3, 90/4, 92, 93, 95, 118, 120, 121, 122, 123, 124, 126, 147/1-a, 148, 149/2–3, 154/1. CMK adıyla yeniden sorulmaz; "kanun ↔ yönetmelik" ayna sorusu kusurdur.
12. PVSK Ek 6 ile aynı kural: md 168. Adli Kolluk Yön. ile aynı kural: 164/3, 166.

**Biçim**
13. "Hangi koruma tedbirinde yalnız hâkim karar verir / savcı da karar verir / kolluk amiri de emir verir" ızgara soruları: bankada en az altı tane var; yeni ızgara yazılmaz.
14. Süre karşılaştırması ("hangisi en kısadır", "sırasıyla kaç saat"): bankada beş tane; yazılmaz.
15. Katalog "biri değildir" soruları ancak yedekte ve en çok bir tane; yanlış öğe aynı kanunun başka kataloğundan gelir, uydurulmaz.
16. Sağduyuyla çözülenler: 77, 84/1, 106, 127/5, 131/2, 136, 143/3, 156/3, 164/2.
17. İki seçenekli hükümler ("karar gerekir / gerekmez", "itiraz edilebilir / edilemez") tek başına soru olmaz; koşul kökte verilir ve şıklar aynı karar uzayından beş gerçek seçenek taşır. Beş seçenek kurulamıyorsa yuva boş kalır (76, 131 ve 154/2 için özellikle).

## §7 Parti önerisi

Üç küçük parti. Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir. Yuva satırlarında cevap yazılmamıştır.

### `5271a-p1` kolluk sahası: gözaltı, arama, elkoyma (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ 91/4 birinci cümlenin ön şartı (↔ 90/2, 119/1, 91/3) | Ş [K→K]. Doğrudan: kolluk amirinin gözaltına alma kararı verebilmesinin bağlı olduğu hâl. Süre ve suç adı köke girmez. | orta/zor | Bankadaki iki soru yalnız süreyi ölçüyor; kardeş Yön. md 13–14 soruları da süre. | 90/2'nin şartı; 119/1'in şartı; 91/3'ün gerekçeleri; 91/4-a bendinin olgusu | 91/2 (zorunluluk + somut delil) bu gözaltında da geçerlidir: şıkta yer alırsa iki doğru olur, **yazılmaz**. "Mülki amirce belirlenen kolluk amiri" bankada basılı; kökte verilebilir, ölçülen unsur olmaz. |
| 2 | ◆ 117/2–3 (↔ 116, 118/2) | A, İ [K→K]. Koşul kökte: arama şüpheliye ait olmayan bir yerde yapılacaktır. Sorulan: bu aramanın bağlı olduğu ek şart **ya da** (ikinci kurgu) bu şartın aranmadığı yer. İkisinden biri seçilir. | zor | CMK'da ve Arama Yön. sorularında md 117 hiç ölçülmemiş. | 116'nın ölçütü; 118/2'nin üç istisnası; 119/4 (hazır bulunacak iki kişi); 120/2 (amaç hakkında bilgi verme) | Karar mercii (119/1) şıklarda değişken olmaz; yoksa soru bankadaki ızgaraya döner. "Olayların varlığı" ifadesi soyut: doğru şık metnin sözcükleriyle yazılır, yorumlanmaz. |
| 3 | ◆ 129/2–3 (↔ 129/1, 127/1) | İ, M [K→K]. Kısa vaka: postada elkonulan gönderi kolluğun elindedir; soruşturma konusu suç kökte verilir. Sorulan: kolluğun gönderiyi açabilmesi neye bağlıdır. | orta/zor | Bankadaki iki soru 129/1'i (elkoyma mercii; katalog aranmaz) ölçüyor. | 129/1'in mercii; 127/1 (kolluk amirinin yazılı emri); 129/2 (posta görevlilerinin huzuru); "hiçbir hâlde açamaz" (129/2'nin mutlak okuması) | Etiketsiz vaka aynı olguyu (uyuşturucu soruşturması, postanedeki mektup) kullanıyor: kök "elkonulmuştur" ile başlamalı, elkoyma mercii sorulmamalı. Kökteki suç 129/3 kataloğundan seçilir; katalog dışı suçla "açamaz" kurgusu ters çift doğurur, kurulmaz. Bankadaki "katalog suç aranmaz" sorusu elkoyma içindir; açıklama iki fıkrayı ayırır. |
| 4 | ◆ 131/1 (↔ 132/2, 127/3) | A, M [K→K]. Koşul kökte: soruşturma evresinde, muhafazasına gerek kalmayan elkonulmuş eşya. Sorulan: geri verme kararını verebilecek makam bakımından doğru olan. | orta | md 131 hiç ölçülmemiş; 132/2 iki kez. | 132/2 (soruşturmada yalnız hâkim); 127/1 (kolluk amirinin yazılı emri); 132/5 (Cumhuriyet Başsavcılığının muhafaza için teslimi); 131/2 (mağdura ait eşya) | **İki doğru riski yüksek**: maddede üç makam sayılı. Kök tek evreye kilitlenir ve şıklar "yalnız X" biçiminde değil, tek makam adıyla yazılır; doğru şık 132/2'nin cevabından farklı olan makamdır. Kör çözümde "hâkim" de savunulabiliyorsa RED beklenir; yuva boş kalır. |
| 5 | ◆ 128/A/4 (↔ 127/1, 128/1) | A [K→K]. Koşul kökte: 128/A kapsamında askıya alınmış hesaptaki suça konu menfaat. Sorulan: bu menfaate elkoyma bakımından doğru olan (merci **ya da** rapor şartı; tek unsur). | zor | Tek soru 128/A/2'yi ölçüyor (savcının karar süresi). 7571 ile gelen yeni madde. | 127/1 (kolluk amirinin yazılı emri); 128/1 (rapor şartı); 128/A/2 (başvuru üzerine savcı kararı); 128/A/1 (kararı hizmet sağlayıcının vermesi) | Askıya alma kararını kimin verdiği bankadaki vakada basılı: yeniden ölçülmez. Süreler (24, 48) ✱; doğru şık süre olmaz. 128/1'deki kurum adları yazılmaz. 128/A/7 (TL) köke ve açıklamaya girmez. |

**Yedek (sırayla):**
- 91/4 katalog: "sayılanlardan biri değildir". Yanlış öğe 100/3 ya da 135/8 kataloğundan gelir. Liste ezberi; değer O.
- 96: şikâyete bağlı suçta 90/3 uyarınca yapılan yakalamanın kime bildirileceği; yalnız "birden fazla yetkili" unsuru ölçülür. Sağduyu riski yüksek.
- 128/A/1: maddenin uygulandığı suçlar; "biri değildir". Bent harfleri yazılmaz, suç adı yazılır.
- 109/4: tutuklama yerine adli kontrol kararı verilebilecek özel hâller; süre unsuru ölçülmez.

**Dışarıda:** md 90, 91/1–3 ve 5–7, 92–95, 97–108, 110–112, 116, 118–124, 126, 127, 128, 129/1, 130, 132–135, 137, 138, 140–144.

### `5271a-p2` delil elde etme: beden muayenesi, ölüm, gizli tedbir, tanık (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ 76/2–3 (↔ 76/1, 75/1, 75/5) | İ, A [K→K]. Koşul kökte: suçun mağduru, vücudundan örnek alınmasına rıza göstermiştir. Sorulan: karar gerekip gerekmediği **ve** bunun istisnası tek soruda değil; iki kurgudan biri: (a) rızaya rağmen karar gereken hâl, (b) rıza hâlinde 76/1 kararının akıbeti. Tercih (a). | zor | md 76 hiç ölçülmemiş. | 75/5 (ceza eşiği); 76/1 (cerrahi müdahale yasağı; sağlığı tehlikeye düşürmeme); 76/4 (tanıklıktan çekinme sebepleri); 75/7 (özel kanunlardaki alkol muayenesi) | (b) kurgusu iki seçeneklidir (§6-17); yazılmaz. (a)'da çeldiriciler "karar gereken hâl" kalıbında, hepsi metinden olmalı. "Soybağı" 78/1'de de geçer (bankada öncül I): açıklama 78'i değeriyle yazmaz. Beden Muayenesi Yönetmeliği ⚑; anılmaz. |
| 2 | ◆ 159/1–2 (↔ 86/3, 87/4) | M [K→K]. Koşul kökte: ölümün doğal nedenlerden meydana gelmediği kuşkusu vardır. Sorulan: gömme için gereken izin **ya da** bildirim yükümlüleri arasında sayılmayan. Tercih: izin. | orta | md 159 hiç ölçülmemiş; kardeşte de yok. | 87/4 (mezardan çıkarma kararı: soruşturmada savcı, kovuşturmada mahkeme); 86/3 (ölü muayenesi savcı huzurunda bir hekimle); 159/1'in yükümlüleri (kolluk görevlisi, köy muhtarı, sağlık görevlisi) | Doğru şıkta "yazılı" unsuru göze batabilir; çeldiriciler de biçim taşımalı. "Belediye tabibi", "aile hekimi" gibi uygulama aktörleri ⚑: çeldirici olarak **yazılmaz** (metin dışı). Yükümlü listesi kurgusu olumsuz köke döner; partide tek olumsuz kök hakkı buna harcanmaz. |
| 3 | ◆ 139/4 ikinci cümle (↔ 139/1, 140/1–2, 140/5) | Ş, M [K→K]. Koşul kökte: gizli soruşturmacı delil toplamak amacıyla ses veya görüntü kaydı yapacaktır. Sorulan: bunun bağlı olduğu koşul (izin mercii, suç ve yer unsurlarından **biri**). | zor | 139'un sekiz sorusu 1–3 ve 5–7. fıkraları ölçüyor; 7445 ile eklenen cümle ölçülmemiş. | 140/2 (gecikmede savcı kararı); 140/1 kataloğundan suçlar; 139/7'nin öbür suçları; 140/5 (konut); 139/3 (belgelerin başsavcılıkta muhafazası) | Üç unsurdan yalnız biri ölçülür; bileşik şık kurulacaksa ızgara kuralı. Suç unsuru seçilirse doğru şık 139/7-a-1'in adını metindeki gibi taşır. "Hâkim" 139/1'den tahmin edilebilir: izin mercii en zayıf kurgudur; **tercih suç ya da yer unsuru**. Bankadaki "gecikmede savcı karar veremez" sorusu (139/1) cevabı vermez. |
| 4 | ◆ 52/2 (↔ 52/1, 52/3, 84/3) | Ş [K→K]. Doğrudan: kovuşturma evresinden önce tanığın şüpheliyle yüzleştirilebileceği hâller. | orta | Bankada ve kardeşte "yüzleştirme" hiç geçmiyor. | 52/3 (kaydın zorunlu olduğu iki hâl); 58/3 (ağır tehlike); 84/3 (gerçeğe uygun tanıklığa engel olma); 43/1 (tutuklu işler) | İki hâl var: doğru şık ikisini birlikte taşırsa en uzun şık olur; öncüllü kurgu (dört hâl, "hangileri") daha güvenli, ama partide öncüllü en çok bir. PVSK Ek 6 teşhis soruları sınırdır; "teşhis" yazılmaz. |
| 5 | 48 (↔ 45, 51, 49) | A [K→K]. Kısa vaka: tanık şüphelinin yakını **değildir**; kendisine yöneltilen soru, kendi yakınını ceza kovuşturmasına uğratabilecek niteliktedir. Sorulan: tanığın hakkı. | orta/zor | md 48 hiç ölçülmemiş; 45 ve 46 altı kez. | 45 (tanıklıktan bütünüyle çekinme); 51 (yeminden çekinme); 60 (sebepsiz çekinme: disiplin hapsi); 46 (meslek sırrı) | Kökte yakın, 45/1'deki derecelerden biri olmalı; derece tartışması (üçüncü derece kan hısmı) köke girmez, "kardeşi" gibi tartışmasız yakın seçilir. Tanık aynı zamanda şüphelinin yakınıysa 45 de uygulanır: iki doğru. "Kendisi" kurgusu susma hakkı öğretisine kayar; **yakın** kurgusu seçilir. |

**Yedek (sırayla):**
- 80/3: sisteme kaydedilen inceleme sonuçlarının başka bir soruşturmada kullanılmasında savcı kararına karşı başvurulacak yer. Yalnız 18/12/2026'dan sonra ve 80/4 yönetmeliği doğrulanınca.
- 76/4: muayeneden kaçınmada kanuni temsilcinin de şüpheli olması hâli. İki basamaklı; kök uzar.
- 100/3-k: 7528 ile eklenen bent. Bankadaki j bendi sorusunun aynası olmamalı (aynı "tehdit" tuzağı kullanılmaz); kurulamıyorsa yazılmaz.

**Dışarıda:** md 43–47, 49–51, 52/3–4, 53–75, 77–79, 80/1–2 ve 80/4, 81–89, 138, 139/1–3 ve 5–7, 140, 140/A.

### `5271a-p3` ifade, müdafi, soruşturma, adli kolluk (tavan 4; önerilen 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ 161/5 birinci cümlenin ikinci yarısı (↔ 161/5 ikinci cümle, 161/6) | A [K→K]. Kısa vaka: Cumhuriyet savcısının yazılı emrini yerine getirmekte ihmali görülen bir kolluk görevlisi (unvan: en üst dereceli amir **olmadığı** tartışmasız biri). Sorulan: hakkındaki soruşturma usulü. | orta/zor | Bankadaki "yanlıştır" sorusu yalnız "kamu görevlileri" yarısını doğru önerme olarak basıyor; ayrı bir soru "en üst dereceli kolluk amirleri"ni ölçüyor. | 161/5 ikinci cümle (4483; hâkimlerin tabi olduğu usul); 161/6 (BAM yerindeki il başsavcılığı); 161/9 (Ankara Cumhuriyet Başsavcılığı); 166 (değerlendirme raporu: mülki idare amirine) | "En üst dereceli kolluk amiri" kimdir ⚑: kökteki unvan "polis memuru" ya da "komiser yardımcısı" olur; "emniyet müdürü", "ilçe emniyet amiri" yazılmaz. İhmal savcının **adli** emrine ilişkin olmalı; idari görevde ihmal 4483'e gider ve soru tartışmalı olur. 4483 sorularıyla (`4483-mevcut-sorular.txt`) benzerlik taraması şart. |
| 2 | ◆ 156/1-a (↔ 150/1, 156/2, 156/3) | M [K→K]. Koşul kökte: kollukta ifadesi alınacak şüpheli müdafi seçebilecek durumda olmadığını söylemiş ve müdafi istemiştir. Sorulan: baro bu görevlendirmeyi kimin istemi üzerine yapar. | orta | md 156 hiç ölçülmemiş; kardeş sorular yalnız 150/1'i basıyor. | 156/1-b (mahkemenin istemi); 162 (savcının sulh ceza hâkiminden istemi); 150/1 (şüphelinin istemi: görevlendirmenin şartı, baroya başvuran değil); 149/1 (kanuni temsilcinin seçmesi) | Doğru şık kökteki aktörle örtüşür (yankı): kök "kolluk" der, doğru şık metindeki genel ifadeyle yazılır. "Cumhuriyet savcısı" çeldiricisi güçlüdür; ifadeyi savcı alıyorsa o da doğrudur: kök ifadeyi **kolluğun** aldığını açıkça söyler. Yön. md 20 ile çelişki yok; ama açıklama 150/3'ü hiç anmaz (Şüpheli noktalar). |
| 3 | ◆ 154/2 son cümle (↔ 148/4, 154/1) | Sn [K→K]. Koşul kökte: 154/2 kapsamındaki bir suçtan gözaltındaki şüphelinin müdafii ile görüşme hakkı kısıtlanmıştır. Sorulan: kısıtlama süresince yapılamayacak işlem. | orta | İki soru yalnız süreyi ölçüyor ve karar merciini kökte veriyor. | 85/1 (yer gösterme); 81 (fizik kimlik tespiti); 91/3 (gözaltı süresinin uzatılması); 95 (yakınlara haber verme) | Çeldirici işlemlerin hepsi kısıtlama sırasında **yapılabilir** olmalı; metinde yasak olmayan ama tartışmalı işlem (ör. teşhis) yazılmaz. Süre ("yirmi dört saat") kökte verilebilir; doğru şık olmaz. Suç grubu bölüm adlarıyla değil tek suç adıyla anılır (terör suçu ya da örgüt faaliyeti çerçevesinde uyuşturucu ticareti). |
| 4 | ◆ 169/7 (↔ 119/3, 127/2, 139/2) | A, İ [K→K]. Koşul kökte: 3713 sayılı Kanun kapsamındaki bir suçun soruşturmasında kolluğun düzenlediği tutanak. Sorulan: görevlilerin tutanakta nasıl gösterileceği. | orta | md 169 hiç ölçülmemiş; kardeş yalnız imzadan kaçınmayı ölçüyor. | 119/3 ve 127/2 (açık kimlik); 139/2 (değiştirilmiş kimlik); 169/2 (imza); 58/2 (kimliğin saklı tutulması: tanık) | "Terörde kimlik gizlenir" sezgisi türü vermez; çeldiricilerin en az ikisi başka gizleme biçimi olmalı. Kapsam dışı maddeler (318, 319, 324, 325, 332) köke girmez. İkinci ve üçüncü cümle (iş yeri adresi) ayrı soru yapılmaz; aynı fıkradan ikinci soru aynadır. |

**Yedek (sırayla):**
- 165: adli kolluk dışındaki kolluk birimlerinin adli kolluk görevini yerine getirmekle yükümlü olduğu hâller. "Gerektiğinde" ifadesi belirsiz; doğru şık metnin sözcükleriyle kurulur. Adli Kolluk Yön. türetim sorularıyla benzerlik taraması şart.
- 156/2: görevlendirmeyi yapacak baro (yer). "Şüphelinin yerleşim yeri barosu" çeldiricisiyle; #2 ile birlikte yazılmaz.
- 143/3: iftira ya da yalan tanıklık nedeniyle gözaltı ve tutuklamada rücu. Değer D/O.

**Dışarıda:** md 145–151, 152, 153, 154/1, 155, 157, 158, 160, 161/1–4 ve 6–9, 162–164, 166–168, 169/1–6, 170, 171.

**Parti arası temas.** p1 #3 ve p2 #3'ün kökleri aynı suçu (uyuşturucu) kullanabilir: aynı partide değiller, ama iki soruda da doğru şık "Cumhuriyet savcısı" / "hâkim" ikilisine düşerse merci kalıbı oluşur; orkestratör doğru şık türlerini dağıtır. p1 #1 ile p3 #3 gözaltını anar; biri şartı, öbürü sonucu ölçer, sızıntı yok. p3 #1'in çeldiricisi (4483) `4483` türetim sorularıyla, p3 #4'ün kökü `3713` sorularıyla taranır.

## §8 CMK md 1–171'e özgü kurallar

### Üretici kuralları
1. **Önce üç dosyaya bak.** Her yuva için `5271-mevcut-sorular.txt`, `yakalama-mevcut-sorular.txt` ve `arama-mevcut-sorular.txt`'te hükmün anahtar sözcüklerini ara. Madde etiketine güvenme: 113 soru etiketsiz. Kök ya da şık cevabı yazıyorsa yuva boş kalır.
2. **Kanun adı.** Kök "5271 sayılı Kanun'a göre," ile açılır (kullanıcı tercihi: kısa ad). Madde numarası yazılmaz. Tırnaklı madde başlığı en çok iki soruda (PAEM kalıbı; cevabı vermemeli).
3. **Şüphe derecesi ve tedbir adı metindeki gibi.** "Makul şüphe", "somut delillere dayanan kuvvetli şüphe sebepleri", "elkoyma", "muhafaza altına alma" metinden aynen; öğreti adı yok (§6-7, 8).
4. **Merci şıkları tek tek.** "Hâkim veya gecikmesinde sakınca bulunan hâllerde Cumhuriyet savcısı" kalıbı bu kanunun varsayılanıdır; doğru cevap buysa soru yazılmaz. Aynı şık takımında "hâkim" ile "sulh ceza hâkimi", "Cumhuriyet savcısı" ile "Cumhuriyet Başsavcılığı" birlikte yer almaz (iç içe).
5. **Süre doğru şık olmaz.** Üç partide hiçbir sorunun doğru cevabı süre değildir; süre kökte olgu olarak verilebilir.
6. **Vaka.** Parti başına en çok iki; 1–2 cümle, unvanlı, adsız. Vakadaki suç ilgili kataloğun içinden seçilir; "katalog dışı suçla yapılamaz" ters kurgusu yazılmaz.
7. **Olumsuz kök** üç partide toplam en çok iki. "Hangisi doğrudur/yanlıştır" + beş madde cümlesi kalıbı yazılmaz: md 1–171 etiketli 347 sorunun 138'i olumsuz köklüdür ve çoğu bu kalıptadır.
8. **Açıklama.** Bankada ölçülmüş değerleri (24/48 saat, üç gün, otuzar gün, üç avukat, elden çıkarmada hâkim) yazmaz. md 82, 134, 138/2 ve 85/1'e atıf yapmaz. Yönetmelik adı anmaz.
9. **Yeni hükümler (128/A, 139/4, 80).** Kökte "2025'te eklenen", "yeni düzenleme" gibi tarih ipucu yok; değişiklik kanununun numarası yazılmaz.
10. **Doğru şık harfi.** Banka dengeli (A53 B65 C79 D79 E69); yeni sorularda A ve B'ye de düşsün.

### Gözcü kontrol listesi
1. Soru §6'daki listeye değiyor mu (82, 134, ölü atıflar, TL, öğreti adı, dolu küme)?
2. Kör çözüm: "yirmi dört saat", "hâkim; gecikmede savcı", "savcıya ulaşılamazsa kolluk amiri", "sulh ceza hâkimi" varsayılanlarıyla bulunan soru var mı?
3. Aynı kural Yakalama Yön., Arama Yön., Adli Kolluk Yön. ya da PVSK adıyla bankada var mı (ayna)? `-benzer.txt` taraması bu dört tabanı da kapsar.
4. Şık takımında iç içe merci, ters çift ya da "yalnız X" var mı?
5. Mevzuat gözcüsü: p1 #5'te 128/A'nın yürürlüğü (25/12/2025) ve TL fıkrasının dışarıda kalması; p2 #3'te suç ve yer unsurunun 139/4 ve 139/7-a-1 lafzıyla örtüşmesi; p3 #1'de ihmalin adli emre ilişkin olması ve unvanın tartışmasızlığı; p1 #4 ve p2 #1'de iki doğru.
6. Öğreti gözcüsü: açıklama madde lafzı dışında bir gerekçe (ölçülülük, lekelenmeme, silahların eşitliği) kullanıyor mu?
7. Kalite gözcüsü: iki ayrı partide aynı doğru şık türü (merci) üçten fazla mı?

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. **Kırpık başlıklar:** md 128/A ("askıya alınması ve elkoyma"), md 134 ("ve elkoyma"), md 151 ("yasaklanma"). Resmî başlıklar iki satırdır ("Bilişim suçlarının işlenmesi suretiyle elde edilen menfaatin bulunduğu hesabın askıya alınması ve elkoyma"; "Bilgisayarlarda, bilgisayar programlarında ve kütüklerinde arama, kopyalama ve elkoyma"; "Müdafi görevini yerine getirmediğinde yapılacak işlem ve müdafilik görevinden yasaklanma"). İçe aktarımda yalnız son satır alınmış.
2. **md 3** mülga olduğu hâlde "Görev" başlığıyla listede duruyor (gövde yalnız şerh).
3. **md 82 ve md 134**: ertelenmiş AYM iptalleri bankada görünmüyor (bellek notundaki takvimle aynı; yeni bulgu değil). Resmî sayfadaki [9] no'lu dipnotta "iptal" sözcüğü düşmüş.
4. **Kanunun kendi ölü atıfları** (banka kusuru değil, resmî metin böyle): 138/2 → 135/6 (katalog 135/8'de); 85/1 → 250/1; 100/3-c, d ve 135/8-c'de mülga 4389 ve 4926; 164/1'de mülga 485 sayılı KHK; 128/1'de "Hazine Müsteşarlığı". Konu özeti, kart ve derslerde bu atıflar "güncel kural" gibi anlatılıyorsa gözden geçirilmeli.

**Bankadaki sorular**
5. **Yanlış öncüllü soru (md 43 etiketli):** "Tutuklu işlerde tanıklar hakkında verilen zorla getirme kararına ilişkin yazıda gösterilecek süreye dair ibare, 7499 sayılı Kanunla nasıl değiştirilmiştir?" md 43'te süre yoktur ve 7499 md 43'ü değiştirmemiştir. 7499'un "yedi gün" → "iki hafta" değişikliği **md 41/1**'dedir (eski hâle getirme dilekçesi; resmî dipnot [3]). Soru esasa ilişkin kusurludur; çekilmesi ya da kökünün md 41'e göre yeniden yazılması gerekir (karar kullanıcıda).
6. **Yakalama Yön. md 20 ↔ CMK 150/3:** yönetmelik "üst sınırı en az beş yıl hapis cezasını gerektiren suçlarda" istem aranmaksızın müdafi görevlendirileceğini yazıyor; kanun (5560 ile, 2006) "alt sınırı beş yıldan fazla" diyor. Bankadaki iki kardeş soru ("müdafi tayini … yanlıştır"; "müdafi ile ilgili hususlardan hangisi yanlıştır") yönetmelik cümlesini **doğru önerme** olarak basıyor. Sorular "Yönetmeliğe göre" diye sorulduğu için biçimsel olarak savunulabilir, ama kanuna aykırı kuralı öğretiyor; `rapor/durum.md`'deki 153/4 çelişkisiyle aynı türdendir. Kullanıcıya bildirilir.
7. **md 85/1 ikinci cümleyi doğru sayan soru** (md 85 etiketli öncüllü soru, öncül III: "kanunda belirtilen suçlarda adli kolluk amiri tarafından yer gösterme yaptırılabilir"). Atıf yapılan 250/1 bugün başka bir kurumu düzenliyor; önerme lafzen doğru, uygulamada karşılıksız. Çekme gerekmez; açıklamalarına not düşülebilir.
8. **Konu etiketi kusuru:** CMK konusundaki etiketsiz iki soru ("polisin önleme araması yapabileceği yerler", öncüllü ve "biri değildir") PVSK md 9 ve Arama Yön. md 19 sorusudur. Ayrıca "nezarethane işlemleri", "polisin durdurma yetkisi", 5395 kapsamındaki dört soru ve SEGBİS Yönetmeliği sorusu CMK madde havuzunda sayılıyor.
9. **Dört şıklı sekiz soru** md 1–171 etiketlileri arasında (bellekteki "dört şıklı sorular" işinin parçası; yeni bulgu değil, sayı bilgisi).
10. **Mükerrer çiftler** §2'nin sonunda listelendi (127, 38/A, 108, 163, 94, 142, 91/3, 140, 132/2).
11. **Kapsam dışı ama görülen (öbür analiste not):** md 268 etiketli bir soru ve etiketsiz bir soru, sulh ceza hâkimliğinin tutuklama ve adli kontrol kararlarına itirazı "asliye ceza mahkemesi"nin incelediğini doğru sayıyor; 268 7331 ve 7499 ile değişti. Md 172+ analisti doğrulamalı.

**Emin olunamayanlar**
- 7550 sayılı Kanun'un 5271'e dokunup dokunmadığı: resmî cetvelde satırı yok; başka kaynaktan doğrulanmadı.
- 80/4'teki yönetmeliğin ve Beden Muayenesi Yönetmeliği'nin güncel durumu doğrulanmadı (yuva açılmadı).
- 164/1'deki 3201, 2803 ve 2692 atıflarının bugünkü madde numaralarıyla örtüşüp örtüşmediği doğrulanmadı (yuva açılmadı).
- "En üst dereceli kolluk amiri" kavramının kapsamı metinde yok (p3 #1 bu yüzden unvanı sabitliyor).
- Bankadaki soruların kaynağı (hangisi gerçek PAEM sorusu) bu dosyalardan görülemiyor; §1'deki A kümesi biçimden çıkarımdır.
