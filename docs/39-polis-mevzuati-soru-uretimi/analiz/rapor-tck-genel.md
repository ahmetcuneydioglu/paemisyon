# Türk Ceza Kanunu, Genel Hükümler: sınav ve kaynak analizi (5237, md 1–75)

Doc 39, 24 Kas 2026 (Ek 19). Kapsam: Birinci Kitap (md 1–75). Özel hükümler (md 76+) başka analisttedir; burada yuva açılmaz.

Kaynaklar:
- `mevzuat/5237.txt` (md 1–75; 687 satır), `mevzuat/5237-madde-kapsam.txt`, `mevzuat/5237-mevcut-sorular.txt` (912 soru; betikle ayrıştırıldı: 465'i md 1–75 etiketli, ≈120'si etiketsiz);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: TCK genel hükümlerini ölçen resmî soru yok (yalnız sınır: Kabahatler [151]'in hata şıkkı, idare korpusunda 5237'yi adıyla anan bir vaka). PAEM'in TCK'yı nasıl sorduğu bankadaki PAEM üsluplu sorulardan çıkarıldı (§1);
- `analiz/rapor-5326-kabahatler.md` (biçim), `rapor-polis-mevzuati.md` §2–§9 (kök, şık, dil ölçüleri; burada tekrarlanmaz).

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/tck-genel/indirilen/5237-iframe.html`), düz metne çevrildi (`resmi.txt`, `betik/duz.py`) ve md 1–75 banka metniyle sözcük sözcük karşılaştırıldı (`betik/karsilastir.py` → `fark.txt`). Değişiklik cetveli `cetvel.txt`, soru dökümü `sorular.json` ve `ozet-secili.txt` aynı klasörde.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer kanunda başka yerde de geçer; kök olguyla tek hükme kilitlenir. **⚑** metin dışı bilgi (öğreti, içtihat, gerekçe, başka kanun); ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluğun işine doğrudan değen hüküm. **TL** değeri para tutarına dayanan hüküm. **Δ** son üç yılda değişen hüküm.

## 0. Özet

| Kanun | Bankada (konu) | md 1–75 etiketli | Etiketsiz | Genel hükümlerde sorusuz dolu madde | 1–2 sorulu | PAEM üsluplu soru (genel hükümler) |
|---|---|---|---|---|---|---|
| 5237 (md 1–75) | 912 | 465 | ≈120 (büyük kısmı genel hükümler öğretisi: kast, taksir, teşebbüs, iştirak, içtima vakaları) | md 1, 3, 10, 14, 15, 17, 41, 47, 48, 71, 72 | md 5, 19, 20, 28, 32, 46, 55, 57, 68, 69, 70, 73, 74 | 16 (22 PAEM üsluplu sorunun 16'sı md 1–75'te) |

- **Banka bu bölümde çok dolu ve çoğu çıkmış soru.** 465 etiketli sorunun ağırlığı öğreti kümelerindedir: md 43 (31), 35 (21), 50 (21), 25 (20), 58 (20), 22 (18), 38 (15), 29 (14), 54 (13). Bu kümelerde yuva YOKTUR: hem dolu hem öğretiyle iç içe.
- **PAEM genel hükümleri dört biçimde sordu** (§1): (a) tanımdan kavram (“… şeklinde tanımlanmıştır”: bileşik suç ×2, itiyadi suçlu, azmettiren); (b) kanundaki sayı/süre (dava zamanaşımı basamakları ×3, yardım edenin cezası); (c) tırnaklı başlık altında “yanlıştır” önermesi (zaman bakımından uygulama, taksir, amirin emri, meşru savunma, ceza sorumluluğunu kaldıran nedenler); (d) merci (md 59, sınır dışı: iki kez, ikincisi 7328 değişikliğinden sonra yeni lafızla). Vaka yok; öğreti nitelendirmesi yok. PAEM md 59'u değişiklikten sonra yeniden sordu: **yeni değişen hüküm PAEM'de sınav konusudur** (Kabahatler [142] ile aynı davranış).
- **Açık kalan gerçek boşluk üç kümedir:**
  1. **Δ 2025–2026 değişiklikleri** (7550: md 35/2; 7571: md 32/2, 57/2; 7593: md 31/2–4). Bankada bu hükümlerin yeni lafzını ölçen soru yok. En yüksek sınav olasılığı buradadır.
  2. **Uygulama alanının ince fıkraları** (md 10, 11/2, 12/2, 14). Küme kalabalık (md 8–13: ≈45 soru) ama hepsi aynı beş bilgiyi yineliyor (mülkilik, md 9 yeniden yargılama, 12/1 Adalet Bakanı, md 13 kataloğu, md 16 mahsup).
  3. **Zamanaşımı ve düşmenin ölçülmemiş fıkraları** (67/4, 68/1 ara basamaklar, 68/5, 73/7, 75/6 son cümle) ile ertelemenin ölçülmemiş şartı (51/1-a).
- **Dürüst sayım.** Kestirmesiz, bankada ölçülmemiş, lafızdan tek adımda çözülen ve sınav değeri taşıyan yuva sayısı **15**'tir (üç parti: 4 + 5 + 6). Beklenen KABUL **8–11**. Yedekte 8 hüküm var; hiçbiri asıl yuvaların düzeyinde değil. md 20–44'te (ceza sorumluluğu, teşebbüs, iştirak, içtima) Δ dışında **hiç yuva açılmadı**: öğreti yasağı.
- **Metin.** Banka metni md 1–75'te resmî gövdeyle sözcük sözcük aynıdır. Eksik olan dipnotlar ve bir kısım başlıktır. Asıl tuzaklar: md 53'teki “yönünden” AYM iptalleri (bankada yalnız “(…)” görünür), TL tutarları (52/2, 61/6, 63, 75/1-b), 75/6-a-2'nin iki kez değişmesi (7531, 7571).
- **Ters ayırt etme riski.** Bilmeyen adayın bu bölümdeki sezgileri:
  - “yurt dışında yargılanan yeniden yargılanmaz” (md 10'da YANLIŞ: lehte);
  - “yurt dışı suçunda Adalet Bakanının istemi aranır” (12/2'de YANLIŞ: lehte);
  - “şikâyet süresi altı ay, öğrenmeden başlar” (11/2'de başlangıç YANLIŞ: lehte);
  - “seçimlik cezada hapis esas alınır” (md 14'te YANLIŞ: lehte);
  - “zamanaşımı kesilince baştan başlar” (67/4'ün üst sınırını vermez: lehte);
  - “çocuğa indirim yapılır” (31/4'te YANLIŞ olabilir: lehte);
  - “şikâyetten vazgeçme tazminat davasını etkilemez” (73/7'de YANLIŞ: lehte).

  Yuvaların çoğu sezgiyi kıran taraftadır; soru bu olguyla kurulur.

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| md 6 tanımlar (gece vakti, silah, kamu görevlisi, itiyadi suçlu…) | sahada nitelendirme | 10 soru; hemen her bent | tükendi |
| md 10 | yurt dışında Türkiye namına görev (irtibat görevlisi, müşavir, misyon koruma) | boş | 5237g-p1 #1 |
| md 24 | amirin emri; konusu suç olan emir | 7 soru (PAEM dahil) | tükendi |
| md 25–27 | meşru savunma, sınırın aşılması | 26 soru | tükendi; öğreti |
| md 31 Δ | çocuk şüpheli; yaş basamakları | 6 soru (hepsi “on iki yaş” eşiği) | 31/3 üst sınır ve 31/4: 5237g-p2 #1–2 |
| md 59 | hükümlü yabancının İçişleri Bakanlığına bildirilmesi | 3 (PAEM ×2) | tükendi |
| 68/5, md 71 | firari hükümlü; infaz için yakalama | 68/5 yalnız yanlış öncül; md 71 yalnız yanlış şık | 68/5: 5237g-p3 #4; md 71 yedek (ayna) |
| md 73 | şikâyet, vazgeçme (karakolda alınan beyan) | 73/1–6 ölçülmüş | 73/7: 5237g-p3 #5 |
| md 75 | önödeme | 12 soru | 75/6 son cümle: 5237g-p3 #6 |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi. md 1–75'in 75'inde banka gövdesi resmî gövdeyle sözcük sözcük aynı çıktı. Farklar yalnız: (a) resmî metindeki dipnot işaretleri ([2]–[29]) bankada yok; (b) md 1 (“Ceza Kanununun amacı”), md 66 (“Dava zamanaşımı”) ve md 75 (“Önödeme”) başlıkları bankada boş, kısım ve bölüm adları yok; (c) 32/2'de bir satır kırılması (“24/12/2025- 7571”). Kesik, kaymış, eksik fıkra ya da gövdeye karışmış dipnot artığı yok.

**Resmî değişiklik cetveli: genel hükümlere dokunan satırlar (aynen)**

| Değiştiren | Madde (md 1–75) | Yürürlük |
|---|---|---|
| 5328 | 59, 62 | 31/3/2005 |
| 5377 | 4, 7, 13, 30, 31, 43, 61, 66 | 8/7/2005 |
| 5560 | 61, 73 | 19/12/2006 |
| 5739 | 50 | 1/3/2008 |
| 5918 | 13, 55 | 9/7/2009 |
| 6545 | 12, 18 | 28/6/2014 |
| **AYM 8/10/2015, E. 2014/140, K. 2015/85** | **53** | 24/11/2015 |
| 6706 | 18 | 5/5/2016 |
| 6763 | 54, 75 | 2/12/2016 |
| KHK/700 | 6, 47 | 9/7/2018 |
| 7188 | 75 | 24/10/2019 |
| 7242 | 50, 51, 53 | 15/4/2020 |
| 7328 | 57, 59 | 25/6/2021 |
| 7406 | 62 | 27/5/2022 |
| **7499** | **63** (12/3/2024); **52, 75** (1/6/2024) | — |
| **7531** | **73, 75** | 14/11/2024 |
| **7550** | **35** | 4/6/2025 |
| **7571** | **32, 57, 75** | 25/12/2025 |
| **7593** | **31** | 18/8/2026 |

- Son üç yılda (Kas 2023 – Kas 2026) genel hükümlere dokunan kanunlar: **7499, 7531, 7550, 7571, 7593**. 7456 cetvelde yok (5237'yi değiştirmemiş). 7589 yalnız md 158'i değiştirmiş (kapsam dışı).
- Cetvelde genel hükümlere ilişkin tek AYM satırı md 53'tür. md 220 ve 314'e ilişkin AYM kararı (E. 2024/81; yürürlük 9/7/2025) özel hükümlerdedir; bu raporda yuva yok, genel hükümler sorusunda örnek suç olarak da **kullanılmaz**.
- Yürürlüğü ileri tarihli hüküm: md 1–75'te **yok** (cetvele göre 7593'ün md 31 değişikliği 18/8/2026'da yürürlükte).
- Cetvel dışında bir AYM iptali ya da “yönünden” karar olup olmadığı bu sayfadan öteye **doğrulanamadı**; cetvel ve dipnotlar esas alındı.

**Dipnotlar ve bugünkü metin (md 1–75)**

| Hüküm | Resmî şerh ya da dipnot | Bugünkü metin | Kullanım |
|---|---|---|---|
| 6/1-d | [2] KHK/700: “ve adlî, idarî ve askerî” → “, adlî ve idarî” | “yüksek mahkemeler, adlî ve idarî mahkemeler üye ve hakimleri ile Cumhuriyet savcısı ve avukatlar” | Bankada ölçülmüş. “Askerî mahkeme hâkimi” çeldirici bile olmaz. |
| 12/5 | 6545 ek | rüşvet ve nüfuz ticaretinde Bakan istemi aranmaz | Bankada vaka ile ölçülmüş. |
| 13/1-h; 13/2 | 5918 mülga; 5377 ek ([3]: teselsül) | — | 13/2'nin bölüm listesi sorulmaz (kitap/kısım/bölüm adı ezberi). 13/2 gövdesi nokta olmadan biter (resmî metinde de). |
| md 18 | 6706 mülga | geri verme TCK'da yok | sorulmaz; “geri verme” yalnız 12/3-b'nin lafzıyla anılır |
| **31/2** Δ | [4] **7593**: “oniki yıldan onbeş yıla” → “onüç yıldan onsekiz yıla”; “dokuz yıldan onbir yıla” → “on yıldan oniki yıla”; “yedi yıldan” → “dokuz yıldan” | bankada işlenmiş | Eski değerler yalnız çeldirici. 5237g-p2 #2 komşusu. |
| **31/3** Δ | [5] **7593**: “onsekiz yıldan yirmidört yıla” → “ondokuz yıldan yirmiyedi yıla”; “oniki yıldan onbeş yıla” → “onbeş yıldan onsekiz yıla”; “oniki yıldan fazla” → “onbeş yıldan fazla” | bankada işlenmiş | 5237g-p2 #2 |
| **31/4** Δ | (Ek: 8/8/2026-7593/2) | bankada işlenmiş | 5237g-p2 #1. Fıkra üç aylık; uygulama içtihadı yok, soru yalnız lafızla kurulur. |
| **32/2 son cümle** Δ | (Değişik cümle: 24/12/2025-7571/14) | “Kişi hakkında ayrıca akıl hastalarına özgü güvenlik tedbirine hükmolunur.” | 5237g-p2 #4. Değişiklik öncesi cümle resmî sayfada yok: **doğrulanamadı**; eski lafız çeldirici yapılmaz. |
| **35/2** Δ | [6] **7550**: “onüç yıldan yirmi yıla” → “ondört yıldan yirmibir yıla”; “dokuz yıldan onbeş yıla” → “on yıldan onsekiz yıla” | bankada işlenmiş | 5237g-p2 #3. Eski aralıklar yalnız çeldirici. |
| 43/1 son cümle; 43/3 | 5377 ek; [7] “cinsel saldırı, çocukların cinsel istismarı” çıkarıldı | — | Bankada dolu (31). Sorulmaz. |
| md 47 | [8] KHK/700: “tüzükte” → “Cumhurbaşkanınca çıkarılan yönetmelikte” | — | Sorulmaz (“yönetmeliği kim çıkarır” türü). |
| 50/6, 50/7 | [9] 5739; [10] 7242: “hükmü veren mahkeme” → “infaz hâkimliği” | bankada işlenmiş; bankada ölçülmüş | “Hükmü veren mahkeme” yalnız çeldirici. |
| 51/2, 51/5, 51/7 | [11], [12] 7242: “hakim” → “infaz hâkimi”; 51/7'ye “infaz hâkimliğince” | bankada işlenmiş | 51/2'nin aktörü bankada yanlış şıkla ölçülmüş. |
| **52/2** Δ TL | [13] **7499**: “En az yirmi ve en fazla yüz” → “En az yüz ve en fazla beşyüz Türk Lirası” (1/6/2024) | bankada işlenmiş; bankadaki soru güncel (“100 – 500”) | TL: sorulmaz. |
| **53/1, 53/1-b, 53/2, 53/4** | [14], [15], [17] **AYM 8/10/2015** (E. 2014/140, K. 2015/85): “…ve diğer siyasi hakları kullanmaktan” ibaresi ve 53/2, “seçme ve seçilme ehliyeti” **yönünden**; 53/1'in giriş bölümü ve “hapis cezasına” ibaresi (b) bendi yönünden; 53/4'teki “Kısa süreli hapis cezası ertelenmiş veya…” ibaresi “seçilme ehliyeti” yönünden iptal | Bankada yalnız 53/1-b'de “(…)” görünür; **“yönünden” iptaller bankada görünmez** | **md 53'te yuva açılmadı.** (b) bendi, 53/2 ve 53/4 hiçbir yeni soruda doğru şık, çeldirici ya da açıklama dayanağı olmaz. |
| 53/3 | [16] 7242: “denetimli serbestlik tedbiri uygulanarak cezası infaz edilen ya da” eklendi | bankada işlenmiş; bankada ölçülmüş | sorulmaz |
| 54/1 son cümle | 6763 ek | sınırlı ayni hak saklı | bankada ölçülmüş |
| 57/2 ek cümle Δ; 57/6 Δ | (Ek cümle: 24/12/2025-7571/15); (Mülga: 7571/15); [18] 7328: “mahkeme veya hakim” → “infaz hâkimi” | bankada işlenmiş | 57/2 ek cümle: 5237g-p2 #5. Mülga 57/6'nın içeriği sayfada yok: **doğrulanamadı**; hiçbir yerde anılmaz. |
| md 59 | 5328 değişik; [19] 7328: “koşullu salıverilmeden yararlandıktan” → “denetimli serbestlik tedbiri uygulanarak cezasının infazına veya koşullu salıverilmesine karar verildikten” | bankada işlenmiş | Bankada iki PAEM sorusu (eski ve yeni lafız). Sorulmaz. |
| 61/7–10 | 5377, 5560 ek; [20], [21] teselsül | — | bankada ölçülmüş |
| 61/6 TL | — | “bir Türk Lirasının artakalanı” | TL: sorulmaz |
| 62/1; 62/2 | [22] 5328: “beşte” → “altıda”; [23] 7406: ibare değişikliği, “(…)”, ek cümle | bankada işlenmiş | bankada ölçülmüş (6) |
| **md 63** Δ TL | [24] **7499**: “yüz” → “beşyüz” (12/3/2024) | bir gün beşyüz TL | TL: sorulmaz. Bankadaki iki hesap sorusu yeni tutarla tutarlı. |
| 66/5 | 5377 değişik | — | bankada doğru önerme |
| **73/2 ek cümle** Δ | (Ek cümle: 7/11/2024-7531/14) | hakarette şikâyet süresi fiilin gerçekleştiği tarihten itibaren iki yılı geçemez | Bankada doğru önerme olarak basılmış (etiketsiz “yanlıştır” sorusu). Sorulmaz. |
| 73 başlık; 73/8 | [25] 5560: başlıktan “, uzlaşma” çıkarıldı; 73/8 mülga | — | Uzlaşma TCK'da yok (CMK 253): sorulmaz. |
| **75/1** Δ TL | [26] 6763: “üç” → “altı”, “yirmi” → “otuz”; [27] **7499**: “otuz” → “yüz” (1/6/2024); 7188: taksit cümleleri | altı ay; her gün için yüz TL; on gün; üç eşit taksit | Bankada dolu. TL: sorulmaz. |
| **75/6-a-2** Δ | [29] **7531** alt bent ekledi; **(Değişik: 24/12/2025-7571/16)** | “Hakaret (üçüncü fıkranın (a) bendi hariç, madde 125)” | **Şüpheli:** alt bent on üç ayda iki kez yazılmış; 7531 ile 7571 lafızları arasındaki fark sayfada görünmüyor (**doğrulanamadı**). Önödemede hakaret hiçbir yeni soruda olgu, şık ya da açıklama olmaz. Bankadaki iki soru için bkz. Şüpheli noktalar. |
| 75/6 (öbür bentler), 75/7 | 6763 ek; 7188: (c), (d) | — | 75/6 son cümle: 5237g-p3 #6 |

**Para tutarları.** 52/2 (yüz–beşyüz TL), 61/6 (bir TL), md 63 (beşyüz TL), 75/1-b (yüz TL) 2024'te değişti ve yeniden değişmeye açıktır. **Hiçbir TL tutarı doğru şık, çeldirici ya da vaka olgusu olmaz.** Gün sayısı (beş gün, yediyüzotuz gün), taksit sayısı ve süreler TL değildir; ama hepsi bankada ölçülmüştür (§2).

**Eski değerler: yalnız çeldirici olabilir, doğru şık olmaz**

| Eski değer | Yer | Not |
|---|---|---|
| onüç–yirmi yıl; dokuz–onbeş yıl | 35/2, 7550 öncesi | “dokuz yıldan onbeş yıla” aralığı kanunda başka yerde yok; “onbeş yıldan yirmi yıla” 39/1'de yürürlükte ✱ |
| oniki–onbeş; dokuz–onbir; “yedi yıldan fazla olamaz” | 31/2, 7593 öncesi | “dokuz yıl” bugün 31/2'nin üst sınırı ✱ |
| onsekiz–yirmidört; oniki–onbeş; “oniki yıldan fazla olamaz” | 31/3, 7593 öncesi | “onsekiz yıldan yirmidört yıla” bugün md 29'da yürürlükte ✱; “oniki yıl” 31/2'de geçer ✱ |
| “hükmü veren mahkeme”, “hakim” | 50/6–7, 51/2, 51/5, 51/7, 57/2, 57/5–7 | bankada çeldirici olarak kullanılmış |
| “koşullu salıverilmeden yararlandıktan” | md 59 | PAEM'in eski sorusunun kökü; kullanılmaz |
| bütün eski TL değerleri (yirmi, otuz, yüz) | 52/2, 63, 75/1 | TL; hiç kullanılmaz |
| 32/2'nin 7571 öncesi son cümlesi; mülga 57/6 | — | sayfada yok; kullanılmaz |

---

## §1 PAEM bu bölümü nasıl sordu

Resmî korpus dosyalarında TCK genel hükümleri yoktur. Bankadaki dökümde tipografik kesme işaretiyle (“Kanunu’na göre,”) yazılmış 22 soru PAEM üslubundadır (kaynak etiketi dökümde yok; ayrım üsluptan yapıldı, **kesin değil**). 16'sı md 1–75'tedir:

| Hüküm | Açı | Kök tipi | Çeldirici türü | Şık |
|---|---|---|---|---|
| md 42 (×2) | K | tanım tırnak içinde, “hangisi … şeklinde tanımlanmıştır” | aynı bölümün kavramları (zincirleme suç, fikri içtima, faillik, kast) | 5 ve 4 |
| 6/1-h | K | tanım → kavram | 6/1'in öbür bentleri (suçu meslek edinen, örgüt mensubu) | 5 |
| 38/1 | K | tanım → kavram | iştirak şekilleri | 4 |
| 66/1 (×3) + 66/1 “yanlıştır” | S | “kaç yıl geçmesiyle düşer”; bir basamak | sayı dizisi; “yanlıştır”da tek basamak değiştirilmiş (yirmibeş → yirmi) | 5, 5, 4 |
| 39/1 | S | “en fazla kaç yıl” | sayı dizisi | 5 |
| md 7, 22, 24, 25, 34 | Ş, K | tırnaklı başlık + “yanlıştır / söylenemez” | kanun cümlesinde tek unsur değiştirilmiş (oran, olumsuzluk, fail) | 5 ve 4 |
| md 26 | K | “hangisi … ile ilgilidir” | komşu maddelerin ilk cümleleri | 5 |
| md 61 başlık kümesi | K | “… arasında sayılmamıştır” | başka bölümün kurumu (azmettirme) | 5 |
| md 59 (×2) | M | hüküm aynen, “nereye bildirilir” | bakanlıklar, kurumlar | 4 ve 5 |

**Çıkarım.**
- Hepsi lafızdan çözülür; vaka, nitelendirme, öğreti terimi yok. Kök 130–250 karakter, tek cümle.
- Açı dağılımı: önerme 5, sayı/süre 5, tanım → kavram 4, merci 2. Koşul → kural ve ayırt etme sorusu yok: yeni partiler bu açığı doldurur, ama PAEM biçimini (tek cümle, lafız) bozmadan.
- Sayı sorularında PAEM yaptırım aralığını doğrudan sorar (39/1). 35/2 ve 31/2–3'ün yeni aralıkları aynı kalıba oturur.
- md 59 iki dönemde, ikincisi değişen lafızla soruldu. Δ hükümleri (§0) bu yüzden birinci önceliktir.
- Öbür kaynakların (hâkimlik, KPSS, kitap) soruları vaka ve öğreti ağırlıklıdır; yeni sorular onları örnek ALMAZ.

## §2 Bankada ölçülenler (yeniden sorulmaz)

Yalnız yuva düşünülen ya da yuvaya komşu maddeler. Etiketsiz sorular anahtar sözcükle arandı (arama terimleri ilgili satırda).

| Hüküm | Açı | Kaç kez · nasıl | Karar |
|---|---|---|---|
| md 6 tanımlar | K | 10: itiyadi suçlu ×2 (PAEM), gece vakti ×3, kamu görevlisi ×3, yargı görevi yapan, silah (kırılmış şişe, asit, sprey), vatandaş, basın ve yayın yolu ×2, “tanımlanmamıştır” ×2 | tükendi. “Suçu meslek edinen kişi” ve “örgüt mensubu suçlu” yalnız çeldirici olarak geçti; tanım → kavram sorusunun aynası olur, sorulmaz. |
| md 7 | Ş, İ | 12: 7/1–4'ün hepsi; 7/3 dört kez | tükendi |
| md 8 | K | 12: 8/1, 8/2 bentleri, konsolosluk, sabit platform | tükendi |
| md 9 | Sn | 5: “Türkiye'de yeniden yargılanır” ×4 | tükendi. **md 10 ölçülmemiş** (“namına memuriyet”, “görev suç” araması: 0). |
| 11/1 | Ş | 4: yabancı ülkede hüküm verilmemiş olması; kovuşturulabilirlik; bir yıl; “şikâyet aranmaz” | Sorulmaz. **11/2'nin süre başlangıcı ölçülmemiş** (“girdiği tarihten” araması: 0; 11/2 yalnız yanlış şıkta “her durumda şikâyet gerekir”). |
| 12/1, 12/5 | M, S | 4: Adalet Bakanı; bir yıl; rüşvet vakası (resen) | Sorulmaz. **12/2, 12/3, 12/4 ölçülmemiş** (“özel hukuk tüzel kişisinin zararına”, “mağdur yabancı”, “üç yıldan az olmayan” aramaları: 0). |
| md 13 | K | 6: katalog (rüşvet, kasten öldürme, cinsel saldırı sayılmamış) ×5; 13/3 dolaylı (parada sahtecilikten mahkûm yabancı yeniden yargılanamaz) | Sorulmaz. 13/2 ölçülmemiş ama bölüm adı ezberi: yazılmaz. |
| md 14, 15, 17 | — | 0 (“seçimlik sayılmış”, “soruşturma koşulu”, “haktan yoksunluğu” aramaları: 0) | **md 14 açık.** md 15 ve 17 düşük değer. |
| md 16 | K | 4: gözaltı, gözlem altı, tutukluluk, hükümlülük; adli kontrol ve deneme süresi sayılmaz | tükendi |
| md 19 | İ | 1 vaka (19/2-b: Türk vatandaşına karşı işlenince üst sınır kuralı uygulanmaz) | sorulmaz |
| md 24 | Ş, Sn | 7: dört fıkranın hepsi (24/4 PAEM'de yanlış önerme) | tükendi |
| md 31 | S, Sn | 6: hepsi “on iki yaşını doldurmamış” (kovuşturma yapılamaz, tedbir uygulanabilir); 12–15 grubunda “yetenek ayrıca değerlendirilir” | **31/2–3'ün ceza aralıkları, indirim oranları, üst sınırları ve 31/4 ölçülmemiş** (“dokuz yıldan”, “onüç yıldan”, “üçte biri indirilir”, “uygulanmayabilir”, “7593” aramaları: 0). |
| md 32 | S | 1: 32/2 “yirmi beş yıl” | **32/2 son cümle ölçülmemiş** (“ayrıca … güvenlik tedbirine hükmolunur” araması: 0). |
| md 33, 34 | Ş | 3 + 3 | sorulmaz |
| md 35 | K, Ş | 21: elverişlilik, icraya başlama, vakalar; **35/2'nin ceza aralıkları hiç sorulmamış** (“müebbet hapis cezası yerine” araması: 0) | 35/1 tükendi; 35/2 aralıkları açık |
| md 36, 41 | Sn | 10 + 0; md 41 iki yanlış şıkta dolaylı (“bir failin vazgeçmesi bütün ortakları kurtarır”, “vazgeçen çaba göstermek zorunda değildir”) | 41/1 fiilen ölçülmüş; 41/2 açık ama öğreti sınırında: yedek |
| md 39 | S | 7: PAEM “en fazla kaç yıl” (yirmi); “yarısı indirilir, sekiz yılı geçemez” | Sorulmaz. 35/2 sorusunun çeldirici kaynağı. |
| md 45–49 | K, S | 45 (3), 46 (2), 49 (3: kısa süreli = bir yıl ×2; üst sınır yirmi yıl); 47–48 farkı bir öncülde | Sorulmaz. 49/1'in alt sınırı (“bir ay”) ölçülmemiş: yedek (zayıf). |
| md 50 | Ş, K | 21: 50/1 bentleri, 50/2, 50/3 (yaş vakaları ×6), 50/4 (bilinçli taksir ×4), 50/5, 50/6 (otuz gün; infaz hâkimliği), 50/7 | tükendi |
| md 51 | S, Ş | 11: iki yıl / üç yıl (yaş); denetim süresi bir–üç yıl ve alt sınır; taksirli suçtan mahkûmiyet engel değil; yükümlülük zorunlu değil; uzman kişi; 51/7 yanlış şıklarda (“kasıtlı veya taksirli”, “herhangi bir suç”); 51/8 “infaz edilmiş sayılır” ×3; 51/2 yanlış şıkta (“hükmü veren mahkemece salıverilir”) | Küme dolu. **51/1-a'nın eşiği (“üç aydan fazla”) ölçülmemiş** (“üç aydan fazla”, “3 aydan fazla” aramaları: 0). 51/5 “üçer aylık rapor” ölçülmemiş ama ayrıntı. |
| md 52 | S | 6: beş–yediyüzotuz gün; yüz–beşyüz TL; mehil bir yıl; taksit süresi iki yıl; taksit sayısı dört; 52/3 | tükendi |
| md 53 | K, S | 8: 53/1 bentleri, 53/2, 53/3, 53/4, 53/6 | sorulmaz (ayrıca AYM: Metnin durumu) |
| md 54, 55 | Ş, K | 13 + 2: 54/1–6'nın hepsi; 55/1 iki cümle, 55/2 | Tükendi. 55/3 ölçülmemiş; düşük değer. |
| md 57 | Sn | 1: 57/7 (bağımlılar; “hükmü veren mahkeme” yanlış öncül) | **57/1–5 ve 57/2 ek cümle ölçülmemiş** (“yüksek güvenlikli”, “tehlikeliliğinin”, “tıbbi kontrol” aramaları: 0). |
| md 58 | S, Ş, İ | 20: süreler (beş / üç yıl) ×5; başlangıç ×2; yabancı hüküm kataloğu ×4; kasıtlı ↔ taksirli; on sekiz yaş; 58/3; 58/6; 58/9 | tükendi |
| md 59, 60 | M, K | 3 + 3 | tükendi |
| md 61, 62, 63 | K, S | 12 + 6 + 3 | tükendi |
| md 64 | Sn | 5: sanığın ölümü → düşme; hükümlünün ölümü → hapis ve infaz edilmemiş adli para cezası kalkar; müsadere ve yargılama gideri infaz olunur | Sorulmaz. 64/1 ikinci cümle ölçülmemiş (“davaya devam olunarak” araması: 0): yedek. |
| md 65 | Sn, A | 11 | tükendi |
| md 66 | S, K | 8 + etiketsiz: basamaklar ×4 (PAEM ×3); 66/2 “yarısı” (doğru önerme); 66/3; 66/4 ilk cümle (yukarı sınır); 66/5; 66/6 (teşebbüs, kesintisiz, zincirleme, çocuk); 66/7 | Sorulmaz. 66/2 “üçte ikisi” ve 66/4 ikinci cümle (seçimlik ceza) ölçülmemiş: yedek. |
| 67/1–2 | K | 7: durduran ve kesen nedenlerin hepsi; 67/3 yanlış öncülle (“ilk kesme nedeni”) | Sorulmaz. **67/4 ölçülmemiş** (“uzar”, “en fazla yarısı”, “kesilme hâlinde” aramaları: 0). |
| md 68 | S | 1: “en alt ve en üst sınır” (on yıl – kırk yıl); 68/5 yanlış öncülle (“kamu davasının açıldığı veya sanığın yakalandığı gün”) | **Ara basamaklar (otuz, yirmidört, yirmi), 68/2, 68/4 ve 68/5'in doğru hâli ölçülmemiş** (“yirmidört yıl”, “kalan ceza”, “kesintiye uğradığı”, “en ağır ceza için” aramaları: 0). |
| md 69, 70 | Sn, S | 2 (mükerrer çift) + 1 (+ iki yanlış öncül/şık) | sorulmaz |
| md 71 | — | 0 doğrudan; 71/1 ve 71/2 iki soruda **dava** zamanaşımını kesen nedenler arasında yanlış şık olarak tam cümleyle basılmış | Ayna riski: yedek |
| md 72 | K | 72/2 bir öncülde doğru önerme (“resen uygulanır … vazgeçemez”) | sorulmaz |
| md 73 | S, Sn | 2 etiketli + 1 etiketsiz “yanlıştır”: 73/1, 73/2 (iki cümlesi), 73/3, 73/4 (kesinleşmeden önce), 73/5 (vaka ve önerme), 73/6 | Sorulmaz. **73/7 ölçülmemiş** (“şahsi haklarından da”, “hukuk mahkemesinde” aramaları: 0). |
| md 74 | Sn | 1: 74/1 (özel af, müsadere); 74/3 son cümle iki yanlış şıkta dolaylı (“yargılama giderleri sanığa iade edilir”) | 74/2 ve 74/3 ilk cümle ölçülmemiş: yedek |
| md 75 | Ş, S, K | 12: kapsam (altı ay; uzlaşma hariç) ×4; on gün; üç taksit; 75/1 son cümle (beş yıl içinde → yarı oranında artırma) ×2; 75/2; 75/3; 75/4; 75/5 ×3; 75/6 kataloğu ×5 | Küme dolu. **75/6 son cümle ve 75/7 ölçülmemiş** (“önödeme hükümleri uygulanmaz”, “sisteme kaydedilir” aramaları: 0). |

**Banka kökü ve şık sızıntıları (yeni soru bunların verdiği cevaba dayanamaz):**
- Zamanaşımı öncüllü sorusu (etiketsiz; “Müsadereye ilişkin hüküm … 5 yıl”): 72/2'yi doğru, 68/5 ve 67/3'ü yanlış biçimiyle basar. 68/5 sorusunun çeldiricisi bu öncülün uydurma değeri (“kamu davasının açıldığı gün”) OLMAZ.
- “Dava zamanaşımını kesen nedenlerden biridir” sorusu: 71/1 ve 71/2'nin tam cümlelerini yanlış şık olarak basar.
- Erteleme “yanlıştır” soruları (×3): 51/3, 51/6, 51/8 ve “taksirli suçtan mahkûmiyet engel değildir” cümlesini doğru önerme olarak basar. 51/1-a sorusunda “taksirli suç” ayrımı zaten bilinen yarıdır; ölçülen unsur **eşik** olmalıdır.
- Önödeme “yanlıştır” soruları: 75/1 son cümleyi (beş yıl; yarı oranında artırma; taksirli suçlar hariç) iki kez tam cümleyle basar. 75/6 son cümle sorusunda bu cümle en güçlü çeldiricidir; açıklama onu değeriyle yazmaz.
- md 39 sorusu “yarısı indirilir; sekiz yılı geçemez” değerini, PAEM sorusu “yirmi”yi basar.

## §3 Değer tablosu (yalnız aday maddeler)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 1, 3, 4, 5 | D | K | | | 0–1 | amaç listesi, ilke; ezber ya da sağduyu | yazılmaz |
| **10** | O/Y | Sn, A | ◆ | evet | boş | “yurt dışında mahkûm olan yeniden yargılanmaz” sezgisi yanlışa götürür (lehte); md 9 ezberi doğruya götürür (aleyhte, kısmen) | **p1 #1** |
| **11/2** | O | A, S | | | boş (yalnız yanlış şık) | “altı ay” 73/1 ile aynı ✱; başlangıç sezgisi (“öğrenme”) yanlışa götürür (lehte) | **p1 #2** (yalnız başlangıç anı) |
| **12/2** | O/Y | M, A | | evet | boş | “yurt dışı + yabancı fail → Adalet Bakanı” sezgisi yanlışa götürür (lehte) | **p1 #3** |
| 12/3 | O | Ş, S | | evet | boş | eşik sayısı (üç yıl); 11/1 ve 12/1'in “bir yıl”ı ile karışır | yedek |
| 12/4 | D | Sn | | | boş | 12/1'in tekrarı | yazılmaz |
| 13/2 | D | İ | | | boş | bölüm adı ezberi | yazılmaz |
| **14** | O/Y | Sn, A | | evet | boş | “seçimlik cezada hapis esas alınır” (66/4) ve “adli para cezası esas alınır” (75/4) bilgisi yanlışa götürür (lehte) | **p1 #4** |
| 15, 17 | D | K | | | boş | hesap tekniği; savcının istemi | yazılmaz |
| 19/1 | O | Ş | | | 19/2 vaka ile | 19/1 kuralı vakanın yanlış şıkkında basılı | yazılmaz |
| 20–30 | — | — | | | dolu | öğreti | yuva yok |
| **31/2–3 aralık ve üst sınırlar** Δ | Y | S | ◆ | | boş | eski değerler ezberde (lehte: eski değeri bilen yanlışa gider) | **p2 #2** (31/3 üst sınırı) |
| **31/4** Δ | Y | İ, Sn | ◆ | evet | boş | “çocuğa indirim zorunludur” sezgisi yanlışa götürür (lehte) | **p2 #1** |
| **32/2 son cümle** Δ | O/Y | Sn | | evet | boş | “indirim alan kişiye tedbir uygulanmaz” ya da “cezanın yerine tedbir” sezgileri yanlışa götürür (lehte) | **p2 #4** |
| 33, 34 | O | Ş | | | dolu | — | sorulmaz |
| **35/2** Δ | Y | S | | | boş (aralık hiç sorulmamış) | eski aralık ve md 39 aralığı ezberde (lehte) | **p2 #3** |
| 37/2, 38/2–3, 40/2–3 | O | Ş | | | dolu (her biri ≥1) | — | sorulmaz |
| 41/2 | O | Sn | | evet | boş; 41/1 dolaylı | sezgiye aykırı (suç işlenmiş olsa da yararlanır); ama “gayret”in ölçüsü öğreti ⚑ | yedek |
| 43/3 | Y | İ | | | dolu | — | sorulmaz |
| 47, 48 | D | K | | | bir öncülde | — | yazılmaz |
| 49/1 alt sınır | D/O | S | | | boş | “bir ay” = “otuz gün” (61/6): 50/3'ün “otuz gün”üyle iki doğru riski | yedek (zayıf) |
| **51/1-a** | Y | Ş, S | | evet | boş (eşik); “taksirli suç engel değil” dolu | “daha önce hapis cezası almış olan erteleme alamaz” sezgisi yanlışa götürür (lehte) | **p3 #1** |
| 51/2 | O | Sn | | | yanlış şıkta | aktör bankada basılı | yazılmaz |
| 51/5 | D | S | | | boş | ayrıntı (üçer aylık rapor) | yazılmaz |
| 53/5 | O | S | | | boş | md 53 AYM gölgesinde | **yuva yok (şüpheli)** |
| 55/3 | D | Ş | | | boş | TMK atfı ⚑ | yazılmaz |
| 57/1, 57/3–5 | O/D | M, Sn | | | boş | “infaz hâkimi” bankada 57/7 ile sezdirilmiş | yazılmaz |
| **57/2 ek cümle** Δ | O | S, Ş | | evet | boş | “süre sağlık kurulu raporuna bağlı, asgarisi yok” sezgisi yanlışa götürür (lehte) | **p2 #5** |
| 58/7 | D | K | | | boş | usul kırıntısı | yazılmaz |
| 64/1 ikinci cümle | O | İ, Sn | | evet | boş | “sanık ölünce dava biter” sezgisi yanlışa götürür (lehte); ama “hükmolunabilir” takdiri | yedek (ilk sıra) |
| 66/2 “üçte ikisi” | O | S | | | “yarısı” dolu | 31/3'ün “üçte biri” ile ters çift | yedek |
| 66/4 ikinci cümle | O | A | | evet | boş | p1 #4'ün çeldiricisi | yedek (p1 #4 ile birlikte yazılmaz) |
| **67/4** | Y | S, Sn | | | boş | “kesilince süre baştan, sınırsız işler” sezgisi yanlışa götürür (lehte) | **p3 #2** |
| **68/1 ara basamak** | O/Y | S, A | ◆ kısmen | | boş (yalnız uçlar) | 66/1'in değerleri ezberde; aynı ceza için 66 ve 68 farklı (lehte) | **p3 #3** |
| 68/2, 68/3 | D | S | | | boş | 66/2 ve 66/7'nin tekrarı | yazılmaz |
| 68/4 | O | Sn | | evet | boş | “en ağır ceza” sezgisi doğruyu verir | yazılmaz |
| **68/5** | Y | A | ◆ | evet | yanlış öncülde | “suç tarihinden” (66/6) ve “infazın bittiği tarihten” (58/2) bilgisi yanlışa götürür (lehte) | **p3 #4** |
| 71/1, 71/2 | O/Y | K, Ş | ◆ | evet | iki soruda yanlış şık (ayna) | bankadaki “dava zamanaşımını kesmez” bilgisi cevabı sezdirir | yedek |
| 72/2 | O | K | | | doğru önerme | — | sorulmaz |
| **73/7** | O/Y | Sn, A | ◆ | evet | boş | “ceza davası hukuk davasını etkilemez” (74/2) sezgisi yanlışa götürür (lehte) | **p3 #5** |
| 74/2, 74/3 | O | Sn | | | 74/3 dolaylı | 73/7 sorusunun çeldiricisi | yedek |
| **75/6 son cümle** | O/Y | A, Sn | | evet | boş | 75/1 son cümle (“yarı oranında artırılır”) bankada iki kez: bilen aday yanlışa gider (lehte) | **p3 #6** |
| 75/7 | D | K | | | boş | kayıt usulü | yazılmaz |

## §4 Değer tabloları

**Süreler ve oranlar (TL dışı; yuvalarla ilgili olanlar)**

| Değer | Yer | Bankada |
|---|---|---|
| altı ay ✱ | 11/2 şikâyet (Türkiye'ye giriş) · 73/1 şikâyet (öğrenme) · 57/2 asgari süre · 75/1 kapsam eşiği | 73/1 ve 75/1 dolu; 11/2 ve 57/2 boş |
| bir yıl ✱ | 11/1, 12/1 eşik · 49/2 kısa süreli · 51/3 denetim alt sınırı · 52/4 mehil · 57/2 asgari süre · 6/1-h | 57/2 dışında dolu |
| üç yıl ✱ | 12/3-a eşik · 51/1 (yaş) · 51/3 denetim üst sınırı · 53/6 · 58/2-b | 12/3 dışında dolu |
| üç ay ✱ | 51/1-a eşik · 53/6 alt sınır | 51/1-a boş |
| iki yıl ✱ | 51/1 · 52/4 taksit · 71/2 eşik · 73/2 hakaret | 71/2 yalnız yanlış şıkta |
| beş yıl ✱ | 58/2-a · 66/1-d–e ve 68/1-d–e basamak sınırı · 75/1 son cümle · 75/6 son cümle | 75/6 son cümle boş |
| yarısı ✱ | 67/4 uzama üst sınırı · 66/2, 68/2 (12–15 yaş) · 31/2 indirim · 39/1 indirim · 50/1, 53/5 “yarısından bir katına” | 67/4 ve 31/2 boş |
| dava zamanaşımı: otuz, yirmibeş, yirmi, onbeş, sekiz yıl | 66/1 | dolu (PAEM ×3) |
| ceza zamanaşımı: kırk, otuz, yirmidört, yirmi, on yıl | 68/1 | yalnız kırk ve on |
| teşebbüs: ondört–yirmibir; on–onsekiz Δ | 35/2 | boş |
| 12–15 yaş: onüç–onsekiz; on–oniki; üst sınır dokuz yıl Δ | 31/2 | boş |
| 15–18 yaş: ondokuz–yirmiyedi; onbeş–onsekiz; üst sınır onbeş yıl Δ | 31/3 | boş |
| yardım eden: onbeş–yirmi; on–onbeş; üst sınır sekiz yıl | 39/1 | dolu |
| haksız tahrik: onsekiz–yirmidört; oniki–onsekiz | md 29 | dolu (md 29: 14 soru) |

- **“Kaç yıl” sorusu yalnız üç yerde kurulur:** 35/2, 31/3 ve 68/1. Hepsinde çeldiriciler komşu hükmün yürürlükteki değeri ya da aynı hükmün eski değeridir; uydurma sayı yazılmaz.
- “Otuz yıl” üç yerde geçer (66/1-a, 68/1-b, 61/7) ✱: 68/1 sorusunda kök “ceza zamanaşımı” ve ceza türüyle kilitlenir.

**Aktörler (yuvalarla ilgili)**

| Aktör | Yer · iş |
|---|---|
| Adalet Bakanı (istem / talep) | 12/1, 12/3, 12/4, 13/2, 13/3 |
| suçtan zarar gören (şikâyet) | 11/2 (yabancı hükûmetle seçimli), 12/2 |
| hiç kimse (soruşturma açılmaz) | md 14 |
| mahkeme | 51/1 erteleme; 51/4–6 yükümlülük, uzman |
| infaz hâkimi / infaz hâkimliği | 50/6–7, 51/2, 51/7, 57/2, 57/5, 57/7 |
| Cumhuriyet savcılığı | 50/6 tebligat, 57/4 sağlık kuruluşuna gönderme, 75/1 önödeme tebliği |
| İçişleri Bakanlığı | md 59 |

**Seçimlik ceza (hapis ya da adli para cezası): beş ayrı hükümde beş ayrı sonuç**

| Hüküm | Sonuç | Bankada |
|---|---|---|
| md 14 | 11 ve 12'deki hâllerde soruşturma veya kovuşturma açılmaz | boş |
| 50/2 | hapse hükmedilmişse artık adli para cezasına çevrilmez | dolu (×6) |
| 58/3 | tekerrürde hapis cezasına hükmolunur | dolu |
| 66/4 | zamanaşımında hapis cezası esas alınır | boş |
| 75/4 | önödeme miktarı adli para cezası esas alınarak belirlenir | dolu |

## §5 Ayırt etme malzemesi

- **md 9 ↔ md 10 ↔ 11/1 ↔ 13/3: yabancı hükmün etkisi** [K→K]
  - md 9: suç Türkiye'de işlenmiş → yeniden yargılanır (bankada ×4).
  - md 10: yabancı ülkede Türkiye namına memuriyet ya da görev üstlenmiş, **bundan dolayı** suç işlemiş → mahkûmiyet verilmiş olsa bile yeniden yargılanır.
  - 11/1: vatandaşın yurt dışındaki öbür suçlarında yabancı ülkede hüküm verilmemiş olması koşuldur (bankada).
  - 13/3: yalnız (a) ve (b) bentlerindeki suçlarda, Adalet Bakanının talebi üzerine.
  - Eksik aday md 10'u 11/1'e bağlar (“hüküm verilmişse yargılanamaz”) ya da 13/3'e (“Bakan talep ederse”).
- **12/1 ↔ 12/2 ↔ 12/3: yabancının yurt dışındaki suçunda kim harekete geçirir**
  - Türkiye'nin zararına → Adalet Bakanının istemi (bankada).
  - Türk vatandaşının ya da Türk kanunlarına göre kurulmuş özel hukuk tüzel kişisinin zararına → zarar görenin şikâyeti; ek koşul: yabancı ülkede hüküm verilmemiş olması.
  - Mağdur yabancı → Adalet Bakanının istemi; aşağı sınırı üç yıldan az olmayan hapis; geri verme yok ya da kabul edilmemiş.
- **11/2 ↔ 73/1–2: iki “altı ay”.** 11/2'de süre vatandaşın Türkiye'ye girdiği tarihten; 73/2'de fiili ve faili öğrendiği günden (bankada). 11/2'de şikâyetçi “zarar gören veya yabancı hükûmet”.
- **md 14 ↔ 66/4 ↔ 75/4 ↔ 50/2 ↔ 58/3:** §4'teki seçimlik ceza tablosu.
- **66/1 ↔ 68/1: aynı ceza, iki süre.** Dava zamanaşımı “gerektiren” cezanın yukarı sınırına (66/4), ceza zamanaşımı “hükmedilen” cezaya bakar. Müebbet: yirmibeş ↔ otuz. Yirmi yıl ve üstü: yirmi ↔ yirmidört. Beş yıldan fazla: onbeş ↔ yirmi. Beş yıla kadar: sekiz ↔ on.
- **66/6 ↔ 68/5 ↔ 58/2 ↔ md 70: dört başlangıç anı**
  - dava zamanaşımı: suçun işlendiği gün (ve türevleri; bankada);
  - ceza zamanaşımı: hükmün kesinleştiği ya da infazın herhangi bir suretle kesintiye uğradığı gün; kalan ceza üzerinden;
  - tekerrür süresi: cezanın infaz edildiği tarih (bankada);
  - müsadere: kesinleşme (bankada).
- **67/3 ↔ 67/4:** kesilince süre yeniden işler, birden çok nedende son nedenden (bankada yanlış öncülle); ama toplam uzama ilgili suça ilişkin sürenin en fazla yarısıdır.
- **73/7 ↔ 74/2 ↔ 75/5: düşmenin şahsi hakka etkisi.** Kural: kamu davasının düşmesi şahsi hak davasını etkilemez (74/2); önödeme kişisel hakkın istenmesini etkilemez (75/5; bankada ×3). İstisna: şikâyetten vazgeçerken şahsi haklarından da vazgeçtiğini **ayrıca açıklayan** artık hukuk mahkemesinde de dava açamaz (73/7).
- **75/1 son cümle ↔ 75/6 son cümle: iki “beş yıl içinde”.** Genel kural: yeniden önödemelik suç → miktar yarı oranında artırılır (taksirli suçlar hariç; bankada ×2). Altıncı fıkra kapsamındaki suçun beş yıl içinde tekrar işlenmesi → **aynı suçtan** dolayı önödeme hükümleri uygulanmaz.
- **31/2 ↔ 31/3 ↔ 31/4:** olağan rejimde 12–15 için yarı indirim ve dokuz yıl; 15–18 için üçte bir indirim ve onbeş yıl. 31/4: sayılan iki suçta, dört ölçütten biri ya da birkaçı gözetilerek, 15–18 için üçüncü fıkra **uygulanmayabilir**; 12–15 (ceza sorumluluğu bulunan) için ikinci fıkra yerine üçüncü fıkra **uygulanabilir**.
- **32/1 ↔ 32/2 ↔ 34/1:** 32/1'de ceza verilmez, güvenlik tedbirine hükmolunur; 32/2'de ceza indirilerek verilir **ve** ayrıca tedbire hükmolunur; 34/1'de ceza verilmez, tedbir öngörülmemiş.

## §6 Kaçınılacaklar (BAĞLAYICI)

- **Öğreti (⚑), en sıkı biçimde.** Şunlar ne kök, ne doğru şık, ne çeldirici, ne açıklama olur:
  - kast türleri, olası kast ↔ bilinçli taksir ayrımı, taksirin unsurları, nedensellik, objektif isnadiyet;
  - hukuka uygunluk nedeni ↔ kusurluluğu kaldıran neden sınıflandırması (kanun “ceza sorumluluğunu kaldıran veya azaltan nedenler” der; “hukuka uygunluk nedeni” terimi yalnız bölüm başlığındaki lafızla anılır);
  - hata türleri (tip, yasak, hukuka uygunluk hatası), şahısta hata, hedefte sapma;
  - hazırlık ↔ icra hareketi, elverişlilik, işlenemez suç, eksik ↔ tam teşebbüs;
  - müşterek ↔ dolaylı faillik, fiil hâkimiyeti, bağlılık kuralının derecesi, özgü suça iştirak tartışmaları;
  - içtima vakaları (zincirleme ↔ fikri içtima, “aynı suç”, “bir suç işleme kararı”);
  - mütemadi, ani, kesintisiz, mürekkep suç sınıflandırmaları;
  - mülkilik, şahsilik, koruma, evrensellik, ikame yargı ilke adları (bankada ×5; kanun bu adları kullanmaz);
  - “güvenlik tedbiri ceza mıdır”, müsaderenin hukuki niteliği, tekerrürün niteliği, affın sonuçları tartışmaları;
  - madde gerekçeleri, Yargıtay içtihadı (ör. meşru savunmada orantı ölçüleri, 51/1-a'da “kesinleşme” aranıp aranmadığı, 68/5'te firarda sürenin hesabı).
- **Bankada dolu kümeler (hiçbir açıdan yeniden sorulmaz):** md 2, 6, 7, 8, 9, 13, 16, 21–30, 35/1, 36–40, 42–44, 50, 52, 54, 58, 59, 61, 62, 65, 66/1, 66/6, 67/1–2, 75/1–6 kataloğu. Bu maddelerin değerleri yeni soruda **doğru şık olmaz**; çeldirici olabilir, ama açıklama onları değeriyle yazmaz.
- **md 53 bütünüyle** (AYM “yönünden” iptalleri; bankada görünmüyor). Seçme ve seçilme ehliyeti, “siyasi haklar”, 53/2 ve 53/4 hiçbir yerde anılmaz.
- **75/6-a-2 (önödemede hakaret)** ve genel olarak hakaret suçu: olgu, şık ya da örnek olmaz (7531 ve 7571; lafız geçmişi doğrulanamadı). 73/2'nin hakaret cümlesi bankada basılı; o da sorulmaz.
- **TL:** 52/2, 61/6, 63, 75/1-b. Tutar, tutar oranı, mahsup hesabı.
- **Eskimeye açık / çok yeni:** 31/4'te ölçütlerin (a–d) uygulamada nasıl tartılacağı ⚑; soru yalnız fıkranın kapsamını ve sonucunu ölçer. 31/4'ün “ceza sorumluluğu bulunan” kaydı kökte aynen korunur.
- **Sağduyuyla çözülen:** md 1 (amaç), 3/1 (orantılılık), md 4 (kanunu bilmemek), 20/1, 45, 46, 48, 56, 68/4 (“en ağır ceza”), 72/1 (bir ay otuz gün), 74/1.
- **İki seçenekli / varsayılan cevaplı:** “kim karar verir” sorusunda infaz hâkimliği ↔ mahkeme ikilisi (50/6–7, 51/2, 51/7, 57: bankada beş kez “hükmü veren mahkeme” çeldiricisiyle işlendi; yeni merci sorusu yazılmaz); “uygulanır / uygulanmaz” ters çifti (31/4, 73/7, 75/6 son cümle sorularında doğru şıkkın düz tersi ayrı şık olmaz).
- **Ayna:** md 71 (bankadaki “dava zamanaşımını kesen / kesmeyen” sorularının aynası); “suçu meslek edinen kişi” ve “örgüt mensubu suçlu” tanımları (itiyadi suçlu sorularının aynası); 12–15 için 31/4 ikinci cümle, 15–18 sorusuyla birlikte (aynı partide ikisi yazılmaz); 66/2 ↔ 68/2.
- **Metin dışı (⚑):**
  - sınır dışı işlemi, geri verme usulü (6706), uzlaşma (CMK 253), hükmün açıklanmasının geri bırakılması, denetimli serbestlik ve koşullu salıverilme oranları (5275), çocuklara özgü tedbirlerin içeriği (5395), mükerrirlere özgü infaz rejimi (5275 md 108);
  - 31/4'te sayılan md 81, 82, 87'nin içeriği (özel hükümler; kökte yalnız fıkradaki adlarıyla anılır: “kasten öldürme”, “neticesi sebebiyle ağırlaşmış yaralama”); 87'nin hangi fıkralarının kapsamda olduğu soru konusu OLMAZ (fıkra numarası ezberi);
  - md 14'te “seçimlik” cezanın hangi suçlarda bulunduğu; md 10'da “Türkiye namına görev”in kapsamı (diplomatik dokunulmazlık, 6458, Viyana Sözleşmeleri);
  - 12/2'de şikâyet süresi (md 73'ün uygulanıp uygulanmayacağı metinde yazmaz);
  - 57/2'de “üst sınırı on yıldan fazla” ile müebbet arasındaki basamakta (on yıl ve altı) asgari süre bulunmadığı sonucu: mefhumu muhaliften çıkar, soru konusu olmaz;
  - 67/4'te “ilgili suça ilişkin olarak Kanunda belirlenen süre”nin çocuklarda (66/2) nasıl hesaplanacağı; “uzamış zamanaşımı” terimi;
  - 68/5'te koşullu salıverilmenin geri alınması, infazın ertelenmesi gibi kesinti örneklerinin hukuki niteliği (kök yalnız “infaz kurumundan kaçma” gibi tartışmasız bir kesinti ya da soyut lafız kullanır).
- **İki okumalı:**
  - md 10'da “mahkûmiyet hükmü verilmiş bulunsa bile”: beraat hâli lafızda yok; kök “mahkûm edilmiştir” der, “beraat etmiştir” demez;
  - 11/2'de “zarar görenin veya yabancı hükûmetin şikâyeti”: hangisinin hangi hâlde gerektiği metinde yok; şikâyetçinin kimliği ölçülen unsur olmaz;
  - 12/2'de “bu suçtan dolayı yabancı ülkede hüküm verilmemiş olması koşulu”: kök bu koşulu sağlar (hüküm verilmemiştir);
  - 51/1-a'da “mahkûm edilmemiş olması”: kesinleşme, erteleme, adli para cezasına çevrilmiş hapis, silinmiş sabıka ⚑; kökte önceki ceza doğrudan “üç ay” eşiğinin açıkça altında ya da üstünde ve “kasıtlı / taksirli” nitelemesi açık olur;
  - 64/1'de “hükmolunabilir” (takdir);
  - 75/6 son cümlede “aynı suçtan dolayı”: tekrar işlenen suçun aynı suç olması gerekir; kök aynı suçu tekrar ettirir.
- **Biçim:** öncüllü “hangileri doğrudur” (bankada bu bölümde çok); uzun vaka; adlı kişi (Ahmet, (A), (B)); “hangisi doğrudur” kökü; madde numarası; “TCK”, “Yasa”, “yargıç” (bankadaki kitap dili; yeni sorular “5237 sayılı Kanun'a göre,” ve kanunun terimleriyle yazılır).

## §7 Parti önerisi

Üç parti. Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir. Yuva satırlarında cevap yazılmamıştır; hükmün yeri ve açısı verilmiştir.

### `5237g-p1` kanunun uygulama alanı (tavan 4; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|---|
| 1 | ◆ md 10 (↔ md 9, 11/1, 13/3, 16) | Sn, A [K→K]. Koşul kökte: yabancı ülkede Türkiye namına görev üstlenmiş kişi, bu görevinden dolayı bir suç işlemiş ve o ülkede **mahkûm edilmiştir**. Sorulan: Türkiye'de yargılama bakımından sonuç. | orta/zor | md 10 sorusuz; “namına memuriyet” araması 0 | 11/1'in koşulu (yabancı ülkede hüküm verilmemiş olması); 13/3 ve 12/1 (Adalet Bakanının talebi / istemi); 11/2 (şikâyet); md 16'nın tek başına okunması (süre mahsup edilir) | Doğru şık bankadaki md 9 cevabıyla aynı sözcükleri taşır; kök “suçu yabancı ülkede işlemiştir” olgusunu açık yazmalı ki md 9 sorusunun kopyası olmasın. Mahsup (md 16) gerçekte de uygulanır: mahsup geçen şık “yeniden yargılanmaz” eklentisiyle yanlışlanır, tek başına “mahsup edilir” yazılmaz (iki doğru). “Beraat etmiş” olgusu kurulmaz. | md 9 soruları (×4); md 11 vakası (“tekrardan yargılanamaz”) |
| 2 | 11/2 (↔ 73/1–2) | A, S. Koşul kökte: vatandaşın yabancı ülkede işlediği, aşağı sınırı bir yıldan az hapis gerektiren suçta yargılama şikâyete bağlıdır ve süre altı aydır (kökte verilir). Sorulan: altı aylık sürenin **başladığı an**. | orta | “girdiği tarihten” araması 0; 11/2 yalnız yanlış şıkta | 73/2 (fiilin ve failin öğrenildiği gün); 66/6 (suçun işlendiği gün); 68/5 türü (yabancı ülkedeki hükmün kesinleştiği gün: kullanılmaz, 11/1 ile çelişir; yerine “yabancı ülkede soruşturmanın sona erdiği gün” de uydurmadır) ; 12/3-b'den “geri verme isteminin reddedildiği tarih” | Şıklardan en az üçü metinden gelmeli; uydurma an en çok bir. “Altı ay”ı şıkta sormak 73/1 ile aynı değeri ölçer ✱: yapılmaz. Şikâyetçinin kim olduğu ölçülmez. | md 11 “yanlıştır” vakası (E şıkkı); md 19 vakası (E şıkkı); md 73 soruları |
| 3 | 12/2 (↔ 12/1, 12/3) | M, A [K→K]. Koşul kökte: bir yabancı, 12/1'deki ağırlıkta bir suçu yabancı ülkede bir Türk vatandaşının zararına işlemiş, Türkiye'de bulunmaktadır ve yabancı ülkede hüküm verilmemiştir. Sorulan: Türk kanunlarına göre cezalandırılması neye bağlıdır. | orta/zor | “özel hukuk tüzel kişisinin zararına” araması 0; küme hep 12/1'i sordu | 12/1 (Adalet Bakanının istemi: en güçlü); 12/5 türü (herhangi bir isteme bağlı değildir); 13/2 (Adalet Bakanının talebi: 12/1 ile ikiz, **ikisi birlikte yazılmaz**); 12/3-b (geri verme isteminin kabul edilmemiş olması); md 17 (Cumhuriyet savcısının istemi) | “Adalet Bakanının istemi” ile “talebi” aynı şık takımında ikiz olur. Kökte suç rüşvet ya da nüfuz ticareti olmaz (12/5). Kök “Türkiye'nin zararına” dememeli. Mağdur Türk özel hukuk tüzel kişisi de olabilir; vatandaş seçilir (daha yalın). | “yargılama yapılması aşağıdakilerden hangisinin istemine bağlıdır” (12/1; Adalet Bakanı) |
| 4 | md 14 (↔ 66/4, 75/4, 11/2) | Sn, A [K→K]. Koşul kökte: yabancı ülkede işlenen ve 11 ya da 12'nci madde kapsamına giren suçun kanun maddesinde hapis cezası ile adli para cezasından birinin uygulanması seçimlik sayılmıştır. Sorulan: soruşturma bakımından sonuç. | zor | md 14 sorusuz; “seçimlik sayılmış” araması 0 | 66/4 (hapis cezası esas alınır); 75/4 (adli para cezası esas alınır); 11/2 (yargılama şikâyete bağlıdır); 12/1 (Adalet Bakanının istemine bağlıdır) | Kök madde numarası yazamaz: “vatandaşın ya da yabancının yabancı ülkede işlediği suçlara ilişkin hükümlerin uygulandığı hâllerde” gibi bir çerçeve gerekir; bu çerçeve uzarsa kök 250 karakteri aşar. md 13 kataloğundaki suç örnek seçilmez (md 14 yalnız 11 ve 12'yi anar). Partinin en ayırt edici sorusu; kör çözümde 66/4'ü bilen aday yanlışa gitmeli. | 50/2 ve 58/3 soruları (seçimlik ceza; başka sonuç) |

**Yedek (sırayla):**
- 12/3: mağdur yabancı ise aranan koşullar; ölçülecek unsur ceza eşiği. Çeldirici 11/1 ve 12/1'in eşiği. #3 ile aynı şık takımını taşırsa ayna olur; ikisi birlikte yazılmaz.
- 66/4 ikinci cümle: yalnız #4 yazılmazsa (aynı ayrımı ters yönden ölçer).

**Dışarıda:** md 1–9, 11/1, 12/1, 12/4, 12/5, 13, 15, 16, 17, 18, 19.

### `5237g-p2` 2025–2026'da değişen hükümler (tavan 5; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|---|
| 1 | ◆ Δ 31/4 (↔ 31/3) | İ, Sn [K→K]. Koşul kökte: fiili işlediği sırada onbeş yaşını doldurmuş, onsekiz yaşını doldurmamış kişi **kasten öldürme** suçunu işlemiştir; mahkeme fıkradaki ölçütleri gözetmiştir. Sorulan: yaş küçüklüğü indirimi bakımından mahkemenin yapabileceği. | orta/zor | 7593 (18/8/2026); “uygulanmayabilir” araması 0 | 31/3'ün olağan sonucu (üçte bir indirim zorunludur); 31/2'nin sonucu (yarı indirim); 58/5 türü (tekerrür hükümleri uygulanmaz); 62/1 (takdiri indirim uygulanmaz: uydurma, yazılmaz); 50/3 türü (ceza seçenek yaptırıma çevrilir) | Doğru şık takdir bildirir (“…-ebilir”); çeldiriciler mutlak olursa doğru şık biçimden seçilir: en az bir çeldirici de takdir kipinde yazılır. Ters çift kurulmaz. Suç “kasten öldürme” seçilir; “neticesi sebebiyle ağırlaşmış yaralama” seçilirse fıkra numarası (87/2, 87/4) sorunu doğar. Ölçütlerin (a–d) hangisinin gerçekleştiği kökte tartışılmaz. Fıkra çok yeni: mevzuat gözcüsü yürürlüğü ve lafzı ayrıca doğrular. | md 31 soruları (hepsi on iki yaş) |
| 2 | ◆ Δ 31/3 son cümle (↔ 31/2, 39/1, 61/7) | S. Doğrudan: onbeş yaşını doldurmuş, onsekiz yaşını doldurmamış kişi hakkında, indirim yapılan hâlde her fiil için verilecek hapis cezasının **üst sınırı**. | orta | “onbeş yıldan fazla”, “dokuz yıldan fazla” aramaları 0 | 31/2'nin üst sınırı; 31/3'ün 7593 öncesi üst sınırı; 39/1'in üst sınırı; 61/7 ve 49/1'in üst sınırları | Şıklar artan, tek birim (yıl). Kök yaş grubunu ve “ağırlaştırılmış müebbet ve müebbet dışındaki cezalar”ı açık yazmalı; yoksa 31/3'ün aralıkları da cevap olur. Ayna: aynı partide 31/2'nin üst sınırı ayrıca sorulmaz. | md 39 “sekiz yılı geçemez” sorusu |
| 3 | Δ 35/2 (↔ 39/1, md 29, 38/3) | S. PAEM kalıbı ([md 39] sorusu gibi): suça teşebbüs hâlinde, ağırlaştırılmış müebbet hapis cezası **yerine** verilecek cezanın aralığı (ya da tek ucu: “en fazla kaç yıl”). | orta | md 35'te 21 soru var, hiçbiri 35/2 aralığını sormuyor (“müebbet hapis cezası yerine” araması 0); 7550 (4/6/2025) | 35/2'nin 7550 öncesi aralığı; 39/1 aralığı; md 29 aralığı; 38/3 aralığı; 35/2'nin müebbet için aralığı | Aralık şıkkı kurulacaksa beş aralığın hepsi kanunda (ya da eski metinde) geçen gerçek aralık olur. “En fazla kaç yıl” biçiminde 39/1'in PAEM sorusuyla aynı kalıp olur ama değer farklıdır: kabul edilebilir; kökte “teşebbüs” açık yazılır. Üçüncü cümle (dörtte birinden dörtte üçüne) bankada md 29 ve 43 ile karışık ölçülmüş: sorulmaz. | md 39 PAEM sorusu; md 35 soruları (35/1) |
| 4 | Δ 32/2 son cümle (↔ 32/1, 34/1) | Sn, A [K→K]. Koşul kökte: akıl hastalığı, kişinin davranışlarını yönlendirme yeteneğini azaltmış, ama birinci fıkradaki dereceye varmamıştır. Sorulan: hakkında verilecek karar (ceza ve tedbir birlikte). | orta/zor | 7571 (25/12/2025); md 32'de tek soru (yirmi beş yıl) | 32/1'in sonucu (ceza verilmez; güvenlik tedbirine hükmolunur); 34/1'in sonucu (ceza verilmez); yalnız indirim (son cümlesiz 32/2); 57/7 türü (tedavi altına alınır; ceza verilmez) | Bileşik şık (ceza kısmı + tedbir kısmı) kurulursa ızgara kuralı: her değer en az iki şıkta. İndirim oranı (“altıda birden fazla olmamak üzere”) ve “indirilebilir” takdiri köke ya da doğru şıkka taşınırsa iki bilgi birden ölçülür: ölçülen unsur **tedbir**dir; ceza kısmı şıklarda sabit tutulabilir. Eski son cümle yazılmaz. | md 32 sorusu (32/2, yirmi beş yıl) |
| 5 | Δ 57/2 ek cümle (↔ 57/2 ilk cümle) | S, Ş [K→K]. Koşul kökte: 32'nci maddenin birinci fıkrası uyarınca güvenlik tedbirine hükmedilen akıl hastası, ağırlaştırılmış müebbet ya da müebbet hapis cezasını gerektiren bir suç işlemiştir. Sorulan: kurumda geçirilecek sürenin **alt sınırı**. | orta | 7571 (25/12/2025); md 57'de tek soru (57/7) | ek cümlenin öbür değeri; 51/3 ve 53/6'nın alt sınırları; 49/1; “süre sınırı yoktur, rapora bağlıdır” (57/2 ilk cümlenin 7571 öncesi okuması: sezgi) | Sayı şıkları tek birimle (ay ya da yıl) artan sıra; iki değer farklı birimde (bir yıl, altı ay): hepsi ay cinsinden ya da hepsi yazıyla tek soru içinde tutarlı yazılır. “Sınır yoktur” şıkkı sayı dizisini bozar; ya hiç yazılmaz ya da soru sayı yerine “serbest bırakılabilmesi için aranan” koşul olarak kurulur. PAEM değeri orta; kör çözümde tahmin edilirse RED beklenir. | md 57 sorusu (57/7) |

**Yedek (sırayla):**
- 31/2 son cümle: 12–15 yaş için indirim oranı ve üst sınır (#2 yazılmazsa).
- 31/4 ikinci cümle: 12–15 yaş, ceza sorumluluğu bulunan çocuk; ikinci fıkra yerine üçüncü fıkra (#1 yazılmazsa; ikisi birlikte yazılmaz).

**Dışarıda:** 73/2 hakaret cümlesi (bankada), 75/6-a-2 (şüpheli), 52/2, 63, 75/1-b (TL), md 59 (bankada ×3).

### `5237g-p3` yaptırım, zamanaşımı ve düşme (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|---|
| 1 | 51/1-a (↔ 58/4, 50/3) | Ş, S [K→K]. Kısa vaka (unvansız, adsız): kişi daha önce **kasıtlı** bir suçtan, eşiğin altında kalan süreyle hapis cezasına mahkûm edilmiştir; şimdi iki yıldan az hapis cezası almıştır. Sorulan: önceki mahkûmiyetin ertelemeye etkisi. Ya da doğrudan: ertelemeye engel olan önceki mahkûmiyetin niteliği ve süresi. | orta/zor | “üç aydan fazla” araması 0; küme “taksirli suç engel değil”i üç kez bastı, eşiği hiç ölçmedi | 50/3 (“daha önce hapis cezasına mahkûm edilmemiş olmak”: en güçlü; seçenek yaptırımın şartı); 58/2 (beş / üç yıl geçmiş olması); 53/6 ve 51/3'ün süreleri; “kısa süreli hapis” (49/2) | Kesinleşme, önceki cezanın ertelenmiş ya da paraya çevrilmiş olması ⚑: köke girmez. Önceki ceza eşiğe eşit olmaz (“üç ay” tam sınırda: “üç aydan fazla” lafzı). Doğrudan biçimde sayı şıkları (bir, üç, altı ay; bir yıl; iki yıl) kanunda geçen değerlerden seçilir. | erteleme “yanlıştır” soruları (A şıkları: taksirli suç) |
| 2 | 67/4 (↔ 67/3, 66/2) | S, Sn. Doğrudan: dava zamanaşımının kesilmesi hâlinde sürenin, ilgili suç için Kanunda belirlenen sürenin **en fazla ne kadarına** kadar uzayacağı. | orta | “uzar”, “en fazla yarısı” aramaları 0; 67/1–3 dolu | 66/2 ve 68/2'nin oranları; 31/3 ve 62/1'in oranları; 50/1 “bir katı” | Oran dizisi tek birimle (kesir) artan sıra. “Süre yeniden işlemeye başlar” (67/3) bankada; kökte verilir, şıkta sorulmaz. “Sınırsız uzar” şıkkı sağduyuyla düşer: yazılmaz. Hesap vakası (sekiz yıl → on iki yıl) kurulabilir ama 66/1-e'nin değerini basar: tercih doğrudan sorudur. | “kesen nedenlerden biri değildir” soruları; zamanaşımı öncüllü sorusu (IV) |
| 3 | 68/1 ara basamak (↔ 66/1) | S, A. PAEM kalıbı ([md 66] soruları gibi): **ceza** zamanaşımında, belli bir ceza basamağı için sürenin kaç yıl olduğu. Ara basamaklardan biri seçilir (uçlar bankada). | orta/zor | md 68'de tek soru (alt ve üst sınır); “yirmidört yıl” araması 0 | aynı ceza için 66/1'deki dava zamanaşımı süresi (en güçlü); 68/1'in komşu basamakları; md 70 | Kök “ceza zamanaşımı” ve “hükmedilen ceza”yı açık yazmalı; “kamu davası düşer” dili kullanılmaz. Seçilen basamağın değeri 66/1'de başka bir basamağın değeriyle aynıysa ✱ çeldirici gücü artar; şıklarda iki maddenin değerleri karışık durur. Bankadaki uç değerler (on, kırk) doğru şık olmaz. | md 68 sorusu; md 66 PAEM soruları (×3) |
| 4 | ◆ 68/5 (↔ 66/6, 58/2, md 70) | A [K→K]. Kısa vaka: hükümlü, cezasının bir kısmını çektikten sonra infaz kurumundan kaçmıştır (infaz kesintiye uğramıştır). Sorulan: ceza zamanaşımının işlemeye başladığı gün **ya da** sürenin hangi ceza miktarı üzerinden hesaplanacağı (tek konum). | zor | “kesintiye uğradığı”, “kalan ceza” aramaları 0; bankada yalnız yanlış öncül | 66/6 (suçun işlendiği gün); 68/5'in öbür ucu (hükmün kesinleştiği gün: bu vakada yanlış); 58/2 (cezanın infaz edildiği tarih); 71/1 (yakalandığı gün: keser, başlatmaz); hesap konumunda: “hükmolunan cezanın tamamı”, “suçun kanundaki cezasının yukarı sınırı” (66/4) | İki konum (başlangıç + hesap) tek soruda bileşik şık olursa ızgara kuralı. “Hükmün kesinleştiği gün” lafızda da geçer: kök kesintiyi açık kurmalı ki bu şık bu vakada yanlış olsun; soyut kökte (“ne zaman başlar”) iki uç da doğrudur → **soyut kök yazılmaz**. Firarın ayrıca suç olması köke girmez. | zamanaşımı öncüllü sorusu (II); md 58 “süre ne zamandan başlar” soruları |
| 5 | ◆ 73/7 (↔ 74/2, 75/5, 73/4) | Sn, A [K→K]. Koşul kökte: suçtan zarar gören şikâyetinden vazgeçmiş, kamu davası bu nedenle düşmüş ve vazgeçerken şahsi haklarından da vazgeçtiğini ayrıca açıklamıştır. Sorulan: tazminat için hukuk mahkemesine başvurması bakımından sonuç. | orta | “şahsi haklarından da”, “hukuk mahkemesinde” aramaları 0 | 74/2 (kamu davasının düşmesi şahsi hak davasını etkilemez: en güçlü); 75/5 (kişisel hakkın istenmesini etkilemez); 73/6 (sanık kabul etmedikçe etkilemez); 73/1 türü (altı ay içinde dava açabilir) | Ters çift (“açabilir / açamaz”): doğru şık ve düz tersi yerine, şıklar farklı gerekçelerle kurulur ya da soru koşulu sorar (“hangi hâlde hukuk mahkemesinde de dava açamaz”) ve şıklar vazgeçmenin farklı biçimleri olur (hükmün kesinleşmesinden sonra vazgeçme; sanıklardan biri hakkında vazgeçme; sanığın kabul etmediği vazgeçme: hepsi 73/4–6'dan). İkinci biçim daha sağlam. | etiketsiz md 73 “yanlıştır” sorusu; md 75 önödeme “kişisel hak” soruları (×3) |
| 6 | 75/6 son cümle (↔ 75/1 son cümle) | A, Sn [K→K]. Koşul kökte: fail, hapis cezasının üst sınırı nedeniyle genel kapsama girmeyen ama altıncı fıkrada sayıldığı için önödemeye tabi olan bir suçtan önödemede bulunmuş, beş yıl içinde **aynı suçu** yeniden işlemiştir. Sorulan: ikinci suçta önödeme bakımından sonuç. | zor | “önödeme hükümleri uygulanmaz” araması 0; 75/1 son cümle bankada ×2 | 75/1 son cümle (miktar yarı oranında artırılır: en güçlü); 75/1 taksit (üç eşit taksit hakkı kalkar: uydurma, yazılmaz); 58/3 türü (hapis cezasına hükmolunur); 75/3 (dava açılmışsa hâkim bildirir) | Kökteki suç: özel işaret ve kıyafetleri usulsüz kullanma ya da suçu bildirmeme. **Hakaret seçilmez** (şüpheli alt bent). Genel güvenliğin taksirle tehlikeye sokulması seçilirse 75/1'in “taksirli suçlar hariç” kaydı çeldiriciyi zayıflatır: kasıtlı suç seçilir. Suçun cezası köke yazılmaz (özel hüküm değeri; eskimeye açık). Kök uzun olmaya yatkın; 250 karakter sınırı zorlanır. | önödeme “yanlıştır” soruları (75/1 son cümle); 75/6 katalog soruları (×5) |

**Yedek (sırayla):**
- 64/1 ikinci cümle: sanığın ölümünde müsadereye tabi eşya ve maddi menfaatler bakımından davanın akıbeti. Çeldirici 64/2 (bankada). “Hükmolunabilir” takdiri nedeniyle doğru şık kip taşır.
- ◆ md 71: ceza zamanaşımını kesen nedenler. Bankadaki iki “dava zamanaşımını kesen” sorusunun aynasıdır; yalnız 71/2'nin koşulu (kasıtlı suç; üst sınır eşiği) tek başına ölçülürse ve çeldiriciler 67/2'den gelmezse yazılabilir.
- 74/2–3: düşmenin şahsi hak davasına ve yargılama giderlerine etkisi; #5 yazılmazsa.
- 66/2: 15–18 yaş grubunda dava zamanaşımı oranı; “yarısı” (bankada) çeldirici.
- 41/2: iştirakte, suç vazgeçenin bütün gayretine rağmen işlenmişse sonuç. Lafız açık ama “gayret”in ölçüsü öğretiye açılır; denetçi itiraz ederse düşer.
- 49/1 alt sınır: en zayıf yedek (“bir ay” ↔ “otuz gün” iki doğru riski).

**Dışarıda:** md 45–50, 51/2–8, 52–55, 57/7, 58–63, 64/2, 65, 66/1, 66/3, 66/5–7, 67/1–3, 68/2–4, 69, 70, 72, 73/1–6, 74/1, 75/1–5, 75/6 kataloğu, 75/7.

**Parti arası temas.**
- p1 #4 (md 14) ile p3 yedeği 66/4 aynı ayrımı ölçer: ikisi birlikte yazılmaz; p1 #4'ün açıklaması 66/4 ve 75/4'ü değeriyle yazmaz.
- p1 #2 (11/2) çeldiricisi 73/2; p3 #5 (73/7) aynı maddededir: açıklamalar birbirinin cevabını yazmaz.
- p2 #2 (31/3 üst sınırı) ile p2 #3 (35/2) ortak çeldirici kaynağı 39/1'dir: aynı değer iki soruda aynı konumda (ör. ikisinde de C şıkkı) durmaz.
- p3 #3 (68/1) ile p3 #2 (67/4) ikisi de sayısaldır; partide üçüncü bir “kaç yıl / ne kadar” sorusu (#1'in doğrudan biçimi) yazılırsa sayı sorusu oranı %50'yi bulur: #1 vaka biçiminde kurulur.
- p2'de beş sorunun üçü sayıya dayanır (31/3, 35/2, 57/2): parti düzeyinde süre/sayı oranı yüksek kalır; kullanıcı kabul etmezse #5 düşer.

## §8 TCK genel hükümlerine özgü kurallar

### Üretici kuralları
1. **Dayanak yalnız madde lafzı.** Açıklama yalnız maddeyi ve fıkrayı anar; “öğretide”, “Yargıtay'a göre”, “gerekçede”, “ilke olarak” yazılmaz. Vaka çözümü tek adımdır: kökteki olgu maddedeki koşulla sözcük düzeyinde örtüşür.
2. **Önce bankaya bak.** Her yuva için `5237-mevcut-sorular.txt`'te §2'deki arama terimlerini yeniden çalıştır (bankaya bu turdan sonra soru eklenmiş olabilir). Kök ya da bir şık cevabı yazıyorsa yuva boş kalır.
3. **Kök dili PAEM'dir, kitap değil.** “5237 sayılı Kanun'a göre,” ile açılır; “TCK”, “Yasa”, “yargıç”, “eylem”, “(A)”, “Ahmet” yok. Madde numarası yok. Vaka en çok parti başına bir (p3 #4; gerekirse p3 #1), 1–2 cümle, adsız (“bir hükümlü”, “bir Türk vatandaşı”).
4. **Δ hükümlerde eski değer en güçlü çeldiricidir,** ama yalnız resmî dipnotta yazan eski değer kullanılır (Metnin durumu tablosu). 32/2'nin eski son cümlesi ve mülga 57/6 yazılmaz. Açıklama “7593 ile değişti” gibi tarihçe yazabilir; eski değeri değeriyle yazmaz.
5. **Sayı soruları:** yalnız 31/3, 35/2, 57/2, 67/4, 68/1 (ve p3 #1'in doğrudan biçimi). Şıklar artan, tek birim, yazıyla; çeldiricilerin en az üçü kanunda aynı birimle geçen gerçek değer (§4). Bankada doğru şık olmuş değer (otuz yıl dava zamanaşımı, yirmi yıl md 39, on–kırk yıl md 68) yeni soruda doğru şık olmaz.
6. **Takdir kipi tek şıkta kalmaz.** 31/4, 64/1 gibi “-ebilir” hükümlerinde en az bir çeldirici de aynı kipte yazılır.
7. **Ters çift ve iç içe küme yazma.** “Yargılanır / yargılanamaz”, “dava açabilir / açamaz”, “uygulanır / uygulanmaz” çiftleri; “Adalet Bakanının istemi” ile “talebi”; “infaz hâkimi” ile “infaz hâkimliği”; “mahkeme” ile “hükmü veren mahkeme” aynı şık takımında yer almaz.
8. **Özel hükümlerden örnek suç en az düzeyde.** Kökte suç adı gerekiyorsa fıkranın kendi andığı ad kullanılır (31/4: kasten öldürme; 75/6: özel işaret ve kıyafetleri usulsüz kullanma, suçu bildirmeme). Suçun cezası, nitelikli hâli, şikâyete bağlılığı yazılmaz. Hakaret, md 220 ve md 314 hiçbir soruda örnek olmaz.
9. **TL, md 53 ve uzlaşma yok.** Açıklamada da yok.
10. **Olumsuz kök** üç partide toplam en çok iki; “hangisi doğrudur” ve öncüllü soru yok (bankada bu bölümde aşırı). Partilerin en az yarısı [K→K].
11. **Doğru şık harfi** partide dengeli; bankadaki PAEM sorularında A ve D yığılmış, yeni sorularda B, C, E'ye de düşsün.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu: öğreti terimi, md 53, hakaret, TL, bankada dolu kümenin değeri doğru şıkta?
2. **Öğreti testi:** açıklamadan madde numarası dışındaki her dayanak silinince çözüm ayakta kalıyor mu? Kökteki olgu maddedeki koşulun dışında bir nitelendirme (kast türü, icra ↔ hazırlık, aynı suç) gerektiriyor mu?
3. Kör çözüm (sınav gözcüsüne anahtar verilmez): “yeniden yargılanır”, “Adalet Bakanı”, “altı ay”, “hapis cezası esas alınır”, “infaz hâkimliği”, “otuz yıl” varsayılanlarıyla bulunan soru var mı? Lehte kurulan yuvalarda (§0 listesi) sezgi gerçekten yanlışa götürüyor mu?
4. Mevzuat gözcüsü, Δ sorularında (p2'nin tamamı) hükmü mevzuat.gov.tr'deki güncel metinle yeniden karşılaştırır: 31/2–4 (7593), 32/2 ve 57/2 (7571), 35/2 (7550). 31/4 için AYM'de iptal davası ya da yürürlüğü durdurma olup olmadığına bakar (bu raporda **doğrulanamadı**).
5. Sayı şıklarında eski değer doğru şık olmuş mu (31/3: oniki; 35/2: yirmi; 31/2: yedi)?
6. p1 #1'de kök suçun yabancı ülkede ve görevden dolayı işlendiğini, mahkûmiyetin verildiğini açık yazıyor mu; “mahsup edilir” tek başına şık olmuş mu?
7. p3 #4'te kök infazın kesintiye uğradığını açık kuruyor mu; “hükmün kesinleştiği gün” şıkkı bu vakada gerçekten yanlış mı?
8. p3 #6'da suç kasıtlı ve altıncı fıkrada sayılan bir suç mu; aynı suç mu tekrar edilmiş?
9. Kalite gözcüsü `-benzer.txt`'te şu kümelere ayrıca bakar: md 9 (yeniden yargılanır), md 12 (Adalet Bakanı), md 39 (PAEM sayı sorusu), md 66 PAEM soruları, erteleme “yanlıştır” soruları, önödeme “yanlıştır” soruları, etiketsiz md 73 ve zamanaşımı öncüllü soruları; ayrıca CMK bankasında şikâyet ve vazgeçme soruları (73/7 için) ve Kabahatler md 20–21 (zamanaşımı dili).

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. `mevzuat/5237.txt` md 1–75'te resmî gövdeyle aynı; düzeltme gerekmiyor. Eksikler biçimsel: md 1, 66 ve 75 başlıkları (“Ceza Kanununun amacı”, “Dava zamanaşımı”, “Önödeme”), kısım ve bölüm adları.
2. **md 53: “yönünden” AYM iptalleri bankada görünmüyor** (E. 2014/140, K. 2015/85; yürürlük 24/11/2015). Bankada yalnız 53/1-b'de “(…)” var; 53/1 giriş bölümünün, 53/2'nin ve 53/4'ün seçme ve seçilme ehliyeti yönünden iptal edildiği dipnotlardadır. Madde özeti, konu özeti, ders ya da bilgi kartı 53/1-b'yi, 53/2'yi ya da 53/4'ü seçme-seçilme hakkına uyguluyorsa yanlıştır; kontrol edilmeli (`mevzuat-dipnot-kaybi` notundaki örüntünün TCK'daki karşılığı).
3. **75/6-a-2 (önödemede hakaret)** 7531 (14/11/2024) ile eklendi, 7571 (25/12/2025) ile “değişik” olarak yeniden yazıldı. İki lafız arasındaki fark resmî sayfadan çıkarılamadı: **doğrulanamadı**. Bankadaki iki önödeme sorusu (“… gıyapta hakaret suçlarından hangileri bakımından ön ödeme hükümleri uygulanabilir?” ve “… sesli, yazılı veya görüntülü bir iletiyle işlenen hakaret … uygulanamaz?”) 7531 dönemine göre yazılmış olabilir; 7571 metniyle (ve md 125'in güncel hâliyle) yeniden okunmalı. md 125 özel hükümler analistinin kapsamındadır.
4. 32/2'nin 7571 öncesi son cümlesi ve mülga 57/6'nın içeriği resmî sayfada yok; bankadaki eski tarihli içerik (özet, kart, ders) bu iki hükmü eski hâliyle anlatıyorsa eskimiştir. Bankadaki sorularda eski lafza dayanan soru **bulunmadı** (md 32: 1, md 57: 1 soru; ikisi de bugünkü metinle tutarlı).
5. 31/2–3'ün ceza aralıkları ve üst sınırları 7593 ile değişti (18/8/2026). Bankadaki altı md 31 sorusunun hiçbiri bu sayılara dayanmıyor: **eskiyen soru yok.** Ama konu özeti, ders ve bilgi kartlarında “yedi yıl”, “oniki yıl”, “oniki yıldan onbeş yıla” gibi eski değerler kalmış olabilir; taranmalı.
6. 35/2'nin aralıkları 7550 ile değişti (4/6/2025). Bankada aralığı soran soru yok; öbür içerik türleri için aynı tarama gerekir.
7. 13/2 gövdesi resmî metinde de noktasız biter; kusur değil.
8. 31/4 için AYM'de derdest dava ya da uygulamayı etkileyen bir karar olup olmadığı **doğrulanamadı** (kanun üç aylık).
9. Dökümde PAEM soruları kaynak etiketiyle ayrılamıyor; §1'deki 22 soruluk küme üsluptan çıkarıldı (**kesin değil**).

**Bankadaki sorular (genel hükümler; rastlananlar, tam tarama değildir)**

| Soru (ilk sözcükler) | Bulgu | Öneri |
|---|---|---|
| “Türk ceza hukukunda yaş küçüklüğüyle ilgili aşağıdaki ifadelerden hangisi yanlıştır?” (iki ayrı kayıt, md 31) | **Banka içi çelişki.** Birinde “Çocuklara özgü güvenlik tedbirleri, çocuk on sekiz yaşını doldurduğunda her durumda kendiliğinden sona erer” YANLIŞ önerme olarak cevaptır; ötekinde “Çocuklara özgü güvenlik tedbiri 18 yaşın doldurulmasıyla kendiliğinden sona erer” doğru önerme olarak durur (cevap başka şık). Dayanak TCK'da değil (5395) ⚑. | iki kayıt birlikte denetlenmeli |
| “5237 sayılı Türk Ceza Kanunu’na göre işlediği suç nedeniyle hapis cezasına mahkûm edilen yabancı, koşullu salıverilmeden yararlandıktan …” (md 59; PAEM üsluplu, 4 şık) | Kök 7328 öncesi lafzı taşıyor; cevap (İçişleri Bakanlığı) bugün de doğru. Aynı hükmün yeni lafızlı sorusu da bankada (mükerrer çift). Dört şıklı. | dokunulmaz (çıkmış soru); bilgi |
| “(A), işlediği suç nedeniyle hüküm kesinleşmeden önce 30 gün …” ve “Ahmet, … 50 gün boyunca tutuklu kalmıştır …” (md 63) | Mahsup hesabı bir gün = beşyüz TL üzerine kurulu; bugün metinle tutarlı (7499). Tutar yeniden değişirse eskir. | izlenmeli |
| “… bir gün karşılığı hükmedilebilecek adli para cezası miktarının en alt ve üst sınırı …” (md 52) ve “… ön ödeme hükümleri uygulanırken bir gün karşılığı olarak esas alınacak tutar …” (md 75) | TL; bugün metinle tutarlı (100 – 500; 100 TL). | izlenmeli |
| Önödemede hakaret soruları (iki kayıt; yukarıda madde 3) | 7571 sonrası lafızla yeniden okunmalı | denetim |
| “… kanunun uygulama alanıyla ilgili aşağıdaki ifadelerden hangisi doğrudur?” (md 9; doğru şık: yabancı ülkede parada sahtecilikten mahkûm olan yabancı Türkiye'de yargılanamaz) | Cevap 13/3'ün karşıt kavramına dayanıyor (yalnız (a) ve (b) bentlerinde yeniden yargılama); lafızda açık hüküm yok, 13/1 ile birlikte okununca tartışmaya açık ⚑. | bilgi; yeni soruya örnek alınmaz |
| md 8–13 kümesinde ilke adı soruları (mülkilik, faile göre şahsilik, ikame yargı; ×5) | Kanunda geçmeyen öğreti terimleri; çıkmış soru. | dokunulmaz; yeni soruya örnek alınmaz |
