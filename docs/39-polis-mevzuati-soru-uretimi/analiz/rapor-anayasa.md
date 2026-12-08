# T.C. Anayasası: sınav ve kaynak analizi (2709)

Doc 39, 24 Kas 2026 (19. ek, tur 19). Kaynaklar:
- `19-ek-anayasa-tck-cmk-idare.md` (analist brifi), `analiz/rapor-5326-kabahatler.md` (biçim), `analiz/rapor-polis-mevzuati.md` §2–§9 (kök, şık, dil, yapay zekâ izi ölçüleri; burada tekrarlanmaz, uygulanır);
- `mevzuat/anayasa.txt` (199 başlık: Başlangıç, md 1–177, Geçici 1–21), `anayasa-madde-kapsam.txt`, `anayasa-mevcut-sorular.txt` (818 soru);
- komşu taban (aynı kuralın başka adla ölçülüp ölçülmediği için): `5271-`, `5237-`, `2559-`, `657-`, `2577-`, `arama-`, `yakalama-`, `5682-mevcut-sorular.txt`;
- `analiz/resmi-idare-personel.txt` ve `resmi-polis-mevzuati.txt`: bu iki korpusta Anayasa başlıklı yalnız 5 soru var (hepsi hâkimlik / KPSS / HMGS); PAEM'in Anayasa'yı nasıl sorduğu bu yüzden bankadaki PAEM üsluplu köklerden okundu (§1).

Resmî metin mevzuat.gov.tr'den 24 Kas 2026'da indirildi (`MevzuatNo=2709, Tur=1, Tertip=5`), düz metne çevrildi ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı. Ara dosyalar scratchpad'de: `tur19/anayasa/indirilen/anayasa-iframe.html`, `resmi.txt`, `resmi-maddeler.json`, `karsilastirma2.txt`, `betik/duzmetin.py`, `betik/karsilastir2.py`, `betik/ara.py` (banka araması).

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluk amirinin işinde karşılaştığı hüküm. **⚑** metin dışı bilgi (öğreti, içtihat, başka kanun); ne doğru şık ne açıklama dayanağı olur. **basılı**: hüküm bankadaki bir sorunun şıkkında doğru önerme olarak aynen yazılı. **gölge**: aynı kural bankada başka bir mevzuat adıyla ölçülmüş.

## 0. Özet

| | |
|---|---|
| Bankadaki soru | 818 (807'si beş şıklı, 11'i dört şıklı). Yaklaşık 70'i Anayasa'nın değil yan mevzuatın sorusu (6216, 2820, 2839, 298, 6271, TBMM İçtüzüğü, eski anayasalar); bu ekin kapsamı dışındadır. |
| Madde etiketi | Dosya başlığı 162 etiketsiz der; `[md …]` ön eki taşımayan blok sayısı 217'dir (fark öncüllü ve yan mevzuat sorularından). Etiketler yaklaşık: bir soru çoğu kez yalnız doğru şıkkın maddesine bağlanmış. |
| Madde kapsamı | 148 dolu maddenin 40'ı sorusuz, 38'i 1–2 sorulu görünüyor. Anahtar sözcük taramasından sonra **gerçekten ölçülmemiş ve sınav değeri taşıyan** hüküm sayısı çok daha az (aşağıda). |
| Doğru şık dağılımı | A140 B153 C184 D177 E164: dengeli. |

- **PAEM Anayasa'yı ezber düzeyinde ve dört kalıpla soruyor** (bankada "T.C. Anayasası’na göre" kökü taşıyan 85 soru):
  1. sınıflama: "hangi başlık / kısım altında düzenlenmiştir", "hangisi kişinin hakları ve ödevlerindendir" (≈20);
  2. işlem türü ve atama mercii: "hangisiyle düzenlenir", "kim atar" (≈10);
  3. sayı ve süre: üye sayısı, yaş, gün (≈12);
  4. tırnaklı başlıkla önerme: “dernek kurma hürriyeti” ile ilgili … yanlıştır / doğrudur (≈30); doğru önermeler madde cümlesinin kendisi.
  Madde kümeleri: genel esaslar (md 4–10), temel hakların sınıflaması, yasama (78, 84, 86, 89, 94), yürütme (101, 104, 106, 108, 118), yargı (140, 146, 148, 149, 153, 159, 160). Vaka, koşul → kural ya da ayırt etme sorusu yok.
- **Banka dolu ve hâkimlik düzeyinde derin.** Bankanın çoğunluğu "1982 Anayasası'na göre" köklü hâkimlik / KPSS sorusu; devlet organları (md 75–160) cümle cümle taranmış. Sayı ve süre hükümlerinde açık hücre bulunamadı.
- **Temel haklarda görünen boşluğun yarısı gölgedir.** Arama, el koyma, yirmi dört / kırk sekiz saat (md 20–22), kanunsuz emir (md 137), ancak idare aleyhine dava (md 129/5, 40/3), yerindelik denetimi (md 125/4) bankada Anayasa adıyla az ya da hiç ölçülmemiş; ama aynı kural PVSK, Arama Yönetmeliği, 657 ve 2577 adıyla ölçülmüş. 22 Kas kural 4 gereği yeniden sorulmaz.
- **Gerçek boşluk dar ve üç yerde:** (a) md 19'un ölçülmemiş fıkraları (2, 7, 8); (b) basın kümesi md 28 / 30 (bir soru; kapatma, dağıtımı önleme, basın araçları hiç ölçülmemiş); (c) tek tek kalmış kolluk temaslı hükümler: md 23/5, md 39, md 83/2 son cümle.
- **Dürüst sayım.** Kestirmesiz, bankada ölçülmemiş, öğretiye kaymayan ve PAEM değeri taşıyan yuva sayısı **6**'dır (iki parti, üçer yuva); **6 yedek** var, hepsi zayıf ya da gölgeli. Beklenen KABUL **3–4**. Bundan fazlası ya bankayı ya başka dersin sorusunu yineler ya da hâkimlik düzeyi teşkilat ayrıntısına gider.
- **Metin.** Banka metni resmî metinle 198 madde başlığının 197'sinde sözcük sözcük aynı; tek kusur md 148'e karışmış dipnot artığı. Anayasa'da 6771 (2017) sonrası değişiklik yok; son üç yılda değişen, iptal edilen ya da yürürlüğü bekleyen hüküm yok.
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur; yuva bunları kıran olguyla kurulur:
  - "hak kısıtlamasına hâkim karar verir";
  - "milletvekili → TBMM";
  - "borç için hapis olmaz";
  - "basın hürdür, hiçbir şeyine dokunulmaz";
  - "kamu görevlisi daha çok korunur" (md 39'da tersidir: lehte).

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada (Anayasa adıyla) | Gölge | Kullanım |
|---|---|---|---|---|
| 17/4 | silah kullanma sonucu öldürmenin yaşama hakkı dışında kaldığı haller | 2 soru | — | tükendi |
| 19/2 | hürriyetten yoksun bırakılabilecek haller listesi | 0 | — | **p1 #1** |
| 19/3 | tutuklama şartı; hâkim kararı olmadan yakalama | 0 | CMK md 90, 100 dolu | yedek (zayıf) |
| 19/4–6 | bildirim; kırk sekiz saat / dört gün; yakınlara haber | 4 soru | Yakalama Yön. | tükendi |
| 19/7–8 | tutuklananın istemleri; hürriyeti kısıtlananın yargı merciine başvurması | 0 | — | yedek (iki doğru riski) |
| 20/2, 21, 22/2 | arama, el koyma, haberleşmenin engellenmesi; yazılı emir; onay süreleri | md 21: 0; md 20/2: 0 | PVSK 4/A, Ek 7; Arama Yön. md 10, 22 | yazılmaz |
| 23/5 | yurt dışına çıkma hürriyetinin sınırlanması | 1 (basılı) | — | **p1 #2** |
| 28/5, 28/7, 28/9 | dağıtımı önleme, toplatma, kapatma (kolluk uygular) | 1 (toplatma sebepleri) | — | **p2 #1** |
| 30 | basın araçlarına el koyma yasağı | 0 | — | **p2 #2** |
| 33/5–6 | derneği faaliyetten men; kolluk mensuplarına sınırlama | 2 soru | — | tükendi |
| 34 | toplantı ve gösteri yürüyüşü | 4 + 1 etiketsiz | 2911 | tükendi |
| 38/6, 38/11 | hukuka aykırı bulgu; idarenin hürriyeti kısıtlayan müeyyidesi | 3 soru | — | tükendi |
| 39 | kamu görevlisine görevle ilgili isnatta ispat hakkı | 0 | TCK md 127 (kısmen) | **p1 #3** |
| 40/3, 129/5 | görevlinin haksız işleminden doğan zarar; ancak idare aleyhine dava; rücu | 0 | 657 md 13 (basılı) | yedek |
| 83/2 | milletvekilinin tutulması; yetkili makamın yükümlülüğü | istisna 2 kez; son cümle 0 | — | **p2 #3** |
| 95/3 | TBMM'de kolluk hizmetleri | md 94 sorusunda basılı | — | yedek (zayıf) |
| 129/6 | ceza kovuşturması için idari merciin izni | basılı | 4483 dolu | sorulmaz |
| 137 | kanunsuz emir | 2 soru | 657 md 11 dolu | sorulmaz |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Resmî konsolide metne erişildi. Banka metnindeki 198 madde gövdesi (md 1–177, Geçici 1–21) resmî gövdeyle betikle karşılaştırıldı; 197'si sözcük sözcük aynı çıktı. Başlangıç metni karşılaştırma dışında kaldı (betik madde başlığına göre böler; yuva yok). Farklar:

| Yer | Fark | Sonuç |
|---|---|---|
| **md 148** | Üçüncü fıkranın ortasına üç dipnot metni (82, 83, 84) karışmış; ayrıca gövdede "(…)84", "(…)85", "(…)86", "87 88", "(…)89" dipnot numaraları duruyor. Hüküm cümleleri tam. | Banka metni kusuru; aşağıda bildirildi. md 148'de yuva yok. |
| md 77 | "halinde 101 inci maddedeki" satır kırılması | kusur değil |
| başlıklar | md 1, 31, 61, 75, 175 başlıksız; md 98 ve 119 başlığı "(…)"; md 133 başlığı kırpık ("ajansları"); md 159 başlığında "(…)102"; mülga maddeler eski başlıklarıyla duruyor | biçimsel; tırnaklı başlık resmî metinden alınır |
| kısım ve bölüm adları | bankada yok | sınıflama sorusu zaten yazılmaz (§6) |

**Değişiklik cetveli.** Resmî sayfadaki dipnotların tarih dökümü: 1987 (3361), 1993, 1995 (4121), 1999 (4446), 2001 (4709), 2002, 2004 (5170), 2005, 2006 (5551), 2007 (5678), 2008 (5735), 2010 (5982), 2011 (6214), 2016 (6718), **2017 (6771)**. 2017'den sonraki tek tarihler 6771'in yürürlük kademelerine aittir (30/4/2018 seçim takviminin başlaması; 9/7/2018 Cumhurbaşkanının göreve başlaması). **2018'den bugüne Anayasa'yı değiştiren kanun yok**; 2023–2026 arasında değişen, iptal edilen ya da yürürlüğü ileri tarihli hüküm yok.

**Dipnotla görünen AYM iptalleri (ikisi de 2008; bankada işlenmiş):**

| Hüküm | Resmî şerh | Bankada | Kullanım |
|---|---|---|---|
| md 10 son fıkra | 5735 ile eklenen "ve her türlü kamu hizmetlerinden yararlanılmasında" ibaresi AYM 5/6/2008, E. 2008/16, K. 2008/116 ile iptal | "(…)" | iptal edilen ibare soru, şık ya da açıklamada anılmaz |
| md 42 | 5735 ile eklenen fıkra aynı kararla iptal | iptal şerhi yazılı | anılmaz |

**Yuva önerilen maddelerin durumu**

| md | Son değişiklik | Dipnot | Banka = resmî | Not |
|---|---|---|---|---|
| 19 | 4709 (2001): beşinci fıkranın ilk cümlesi, altıncı ve son fıkra; 6771: beşinci fıkradan "sıkıyönetim" çıkarıldı | [14] | evet | İkinci fıkra 1982 lafzıdır ("serseri", "uyuşturucu madde veya alkol tutkunu"); sözcükler aynen kullanılır, güncellenmez. |
| 23 | 5982 (2010): beşinci fıkra değişti | yok | evet | 2010 öncesi lafız resmî sayfada yok: **doğrulanamadı**; eski sebepler ("vatandaşlık ödevi", "ülkenin ekonomik durumu") bellekten bilinir ama çeldirici yapılmaz. |
| 28 | 4709 (2001): ikinci fıkra mülga | yok | evet | Fıkra sayımı karışır: mülga fıkra sayılırsa kapatma hükmü son fıkradır. Kökte fıkra numarası zaten yazılmaz. |
| 30 | 5170 (2004): madde yeniden yazıldı | yok | evet | 2004 öncesi lafızdaki istisna resmî sayfada yok: **doğrulanamadı**; çeldirici yapılmaz. |
| 39 | 1982 lafzı | yok | evet | TCK md 127 ile lafız farkı var (§5). |
| 83 | 1982 lafzı; kenar başlık 1995 | [37] | evet | Geçici 20 (2016, 6718) bir defaya özgü dokunulmazlık istisnasıdır; sorulmaz, anılmaz. |

**6771 ile değişen ya da mülga olan maddeler** (güncel lafız esastır; eski lafız doğru şık olmaz): 8, 9, 15, 17, 19, 73, 75–79, 82, 87–89, 91, 93, 96, 98–127, 131, 134, 137, 142, 145, 146, 148–164, 166, 167. Mülga: 52, 91, 99, 100, 102, 107, 109–115, 120–122, 143, 145, 156, 157, 162–164; Geçici 4, 15. Bu maddelerin hiçbirinde yuva açılmadı.

**Eski değerler: yalnız çeldirici olabilir, doğru şık olmaz**

| Eski değer | Yer | Not |
|---|---|---|
| sıkıyönetim | md 15, 17, 19, 119–122, 125, 148 (6771 öncesi) | bankada çeldirici olarak çok kullanılmış; yeni soruda kullanılmaz |
| Bakanlar Kurulu, Başbakan, tüzük, kanun hükmünde kararname | 6771 öncesi | çeldirici bile olmaz (bilen aday anında eler) |
| beş yüz elli milletvekili; yirmi beş yaş; dört yılda bir seçim | md 75, 76, 77 | yuva yok |
| ölüm cezasına ilişkin istisnalar | md 15, 17, 38 (2004 öncesi) | bankada yanlış şık olarak var; yeniden kullanılmaz |

---

## §1 PAEM bu dersi nasıl soruyor

Resmî korpus dosyalarında PAEM'in Anayasa sorusu yok; çıkarım bankadaki 85 PAEM üsluplu kökten yapıldı (kökte “T.C. Anayasası’na göre,”; beş şık; tırnaklı başlık).

| Kalıp | Yaklaşık sayı | Örnek hüküm | Çeldirici türü |
|---|---|---|---|
| Sınıflama (başlık, kısım, hak kümesi) | 20 | md 6, 10, 29, 32, 34, 37, 42, 57, 70, 72 | komşu kümenin hakkı ya da başlığı |
| Tırnaklı başlıkla önerme (yanlıştır / doğrudur) | 30 | md 8, 12, 16, 23, 33, 68, 78, 90, 94, 101, 104, 106, 130, 135, 140, 149, 153, 159, 160, 169 | madde cümlesinde tek unsur değişmiş (makam, süre, olumsuzlama) |
| Sayı ve süre | 12 | md 78, 79, 86, 89, 133, 146, 151, 160, 161 | sayı dizisi |
| İşlem türü, atama mercii | 10 | md 20, 26, 86, 108, 142; md 108, 127, 140 | Kanun / CBK / yönetmelik; benzer makam |
| Boşluk doldurma | 4 | md 6, 84, 94, 160 | 2×2 ızgara |
| Öncüllü | 2 | md 90, 124 | — |

**Çıkarım.**
- PAEM temel haklarda sınıflama ve önerme soruyor; kolluğun uyguladığı güvenceleri (md 19–22, 34) koşul → kural biçiminde hiç sormamış. Kullanıcının kalite ölçütü (bilgi-yorum-muhakeme) bu yüzden PAEM'in kendi Anayasa sorularından değil, polis mevzuatı korpusundaki muhakeme sorularından (rapor-polis-mevzuati §5) alınır.
- İşlem türü sorusu ("hangisiyle düzenlenir") PAEM'de var, ama cevabı tahmin edilir ("Kanun"); rapor-polis-mevzuati kural 14 gereği yazılmaz.
- Sınıflama sorusu bankada en az 60 kez var (PAEM + hâkimlik); yeni sınıflama sorusu yazılmaz.

## §2 Bankada ölçülenler (yeniden sorulmaz)

Yalnız yuva açılması düşünülen ya da kolluk değeri taşıyan maddeler. Sayılar etiketli + anahtar sözcükle bulunan etiketsiz sorulardır.

| Hüküm | Açı | Kaç kez · nasıl | Karar |
|---|---|---|---|
| md 12, 14 | K | md 12 önermesinde 12/1, 12/2, 14/1, 14/2 basılı | sorulmaz |
| md 13 | K, A | 5 (ölçülülük kararı; sınırlama ↔ durdurma ölçütleri; öncüllü; "yanlıştır" ×2) | tükendi |
| md 15 | İ, K | 8 + 1 etiketsiz (çekirdek haklar beş kez; durdurma sebepleri; kısmen / tamamen) | tükendi |
| md 16 | Ş | 3 (boşluk doldurma dahil) | tükendi |
| 17/1–3 | K | eziyet yasağı öncülü; 17/2 basılı | sorulmaz |
| 17/4 | İ | 2 (sayılan haller; "zorunluluk hali" yanlış öğe) | tükendi |
| md 18 | İ | 4 | tükendi |
| 19/1, 19/9 | K | 2 (başlık soruları) | sorulmaz |
| 19/4 | S, Sn | öncüllü (toplu suçlarda bildirim doğru; "on gün içinde sözlü" yanlış) | sorulmaz |
| 19/5 | S, İ | 3 (kırk sekiz saat / dört gün; uzatma halleri; öncül) | tükendi |
| 19/6 | Sn | öncülde basılı | sorulmaz |
| **19/2, 19/3, 19/7, 19/8** | — | **0** ("hürriyetinden yoksun", "akıl hastası", "sınır dışı", "kuvvetli belirti", "makul süre", "güvence", "yargı merciine başvurma" aramaları boş) | 19/2 açık; 19/3 gölge (CMK); 19/7–8 yedek |
| 20/1 | K | sınıflama soruları | sorulmaz |
| 20/2 | — | 0; sınırlama sebeplerinden "genel ahlak" öncüllü soruda (md 20 ve 22 için) | gölge: PVSK 4/A, Arama Yön. md 10 ve 22 (yirmi dört / kırk sekiz saat; "el koyma kendiliğinden kalkar" boşluk sorusunda aynen) |
| 20/3 kişisel veri | K, Ş | 5 + 1 etiketsiz | tükendi |
| md 21 | — | 0 (yalnız md 15 sorusunda çeldirici) | gölge: aynı; yazılmaz |
| md 22 | K | 3 (22/1, 22/3 basılı; sınırlama sebebi) | sorulmaz |
| 23/1–3 | K | 6 (yerleşme sebepleri dört kez; seyahat sebepleri öncüllü; "kamu mallarını korumak") | tükendi |
| **23/5** | Ş | 1: "kişinin hakları" önermesinde E şıkkı olarak **basılı**; sınıflama öncülü | ayırt etme açısı açık (p1 #2) |
| 23/6 | İ | 2 | sorulmaz |
| md 24, 25 | K | 4 | sorulmaz |
| md 26 | K, İ | 4 (sebepler ×2; izin sistemi; işlem türü) | tükendi |
| 28/1 | K | md 26 sorusunda "basımevi kurmak" şıkkı | sorulmaz |
| 28/7 | K | 1 (toplatma sebepleri; "sayılmamıştır") | sorulmaz |
| **28/5, 28/6, 28/8, 28/9** | — | **0** ("dağıtım", "kapat", "yayım yasağı", "sansür", "zapt" aramaları boş) | açık |
| md 29 | Ş | 3 | sorulmaz |
| **md 30** | — | **0** (yalnız sınıflama sorusunda başlık) | açık |
| md 32 | S, K | 3 | sorulmaz |
| md 33 | Ş, M, S | 2 (kapatma ↔ faaliyetten alıkoyma; yirmi dört saat; kolluk mensupları basılı) | tükendi |
| md 34 | K | 5 (sebepler ×2; izin; sınıflama ×2) | tükendi |
| md 36, 37 | K | 4 (başlık; sınırlama sebebi öngörülmeyen hak) | sorulmaz |
| md 38 | K, İ | 6 (38/1, 3, 4, 5, 6, 8 basılı; 38/10 yıl; 38/11 istisna; 38/12 başlık; etiketsiz delil sorusu) | tükendi; 38/2 açık ama öğretiye kayar (§6) |
| **md 39** | — | **0** | açık (p1 #3) |
| 40/2 | Sn | 1 (2001 değişikliği) | sorulmaz |
| 40/3 | Sn | aynı sorunun yanlış şıkkında (2001'de gelmediği için yanlış) | gölge: 657 md 13 |
| md 66 | K | 2 (dört fıkra basılı) | tükendi |
| md 74 | K, M, S | 8 | tükendi |
| 83/1 | K | 1 (sorumsuzluk) | sorulmaz |
| 83/2 ilk iki cümle | İ | 4 (istisna ×2; "gözaltına alınamaz" öncülü; görevle ilgili / ilgisiz suç) | tükendi |
| **83/2 son cümle** | Sn | **0** ("bildirmek zorunda" araması boş) | açık (p2 #3) |
| 83/3–5 | Sn | siyasi parti grupları kaydı md 95 sorusunda basılı; 83/3, 83/4 ölçülmemiş | D (hâkimlik düzeyi) |
| 95/3 | M | md 94 sorusunda "TBMM'nin idari, mali ve kolluk işlerini yürütmek" doğru önerme | yedek (zayıf) |
| md 119 | S, M | 13 | tükendi |
| 125/3, 125/5, 125/6 | Ş | 2 (yürütmenin durdurulması öncüllü; "yazılı bildirim" basılı) | sorulmaz |
| 125/4 yerindelik | K | 0 | gölge: 2577 md 2 (idare analistinin kapsamı) |
| md 128 | K | md 129 sorusunda 128/2, 128/3 basılı | sorulmaz |
| 129/2, 129/3, 129/6 | Ş | 2 (ikisinde de basılı) | sorulmaz |
| **129/5** | M | 0 | gölge: 657 md 13 (iki soruda aynen basılı) |
| md 137 | Ş | 2 (öğreti karışımlı önermeler) | gölge: 657 md 11 dolu; sorulmaz |
| md 138 | K | 2 (başlık; "biri değildir") | sorulmaz |
| **md 141** | — | **0** ("duruşma", "gerekçeli" aramaları boş) | yedek; gölge: CMK md 182, 185 (kısmen) |

**Banka kökü sızıntıları (yeni soru bunların verdiği cevaba dayanamaz):**
- "Kişinin hakları ve ödevleri" önermesi (md 23 etiketli): 23/5'i, 23/6'nın tersini, 25/2'yi, 17/2'yi ve 20/3 son cümleyi tek soruda basar.
- md 12 önermesi 14/1 ve 14/2'yi aynen basar.
- md 38 "düzenlenmemiştir" sorusu 38/3, 38/4, 38/5, 38/8'i aynen basar; 19/6 ile karşılaştırır.
- md 129 "yer almaz" sorusu 129/3, 129/6, 128/2, 128/3'ü basar.
- Arama Yönetmeliği md 22 boşluk sorusu Anayasa md 20/2 ve 21'in son iki cümlesini (süreler ve sonuç) aynen basar.

## §3 Değer tablosu (yalnız aday maddeler)

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 3, 5 | D | K | | | 0 (md 4 sorusunda öğe) | sağduyu; amaç listesi ezberi | yazılmaz |
| 14/3 | D | — | | | 0 | işlem türü | yazılmaz |
| **19/2** | Y | K, A | ◆ | | 0 | "borç için hapis olmaz" sezgisi yanlış öğeyi kısmen verir | **p1 #1** |
| 19/3 | O | Ş | ◆ | evet | 0 | CMK bilgisi cevabı verir; "kuvvetli belirti" ↔ CMK "kuvvetli şüphe" lafız tuzağı | yedek (zayıf) |
| 19/7 | O | Ş | ◆ kısmen | | 0 | sağduyu | yedek (19/8 ile birlikte) |
| 19/8 | O/Y | A | ◆ | evet | 0 | en "hukuki" görünen şık; 19/7 ve 19/9 ile iki doğru riski | yedek |
| 20/2, 21, 22/2 | Y | S, M, Sn | ◆ | | 0 | gölge | yazılmaz |
| **23/5** | Y | A, Ş | ◆ | evet | 1 (basılı) | "hâkim kararı" sezgisi usulü verir; sebebi vermez | **p1 #2** |
| 27 | D | K | | | 0 | — | yazılmaz |
| 28/5 | O | M, S | ◆ | | 0 | "hâkim kararı; gecikmede merci" bu Anayasa'nın varsayılanı; süreler gölge | p2 #1'in çeldiricisi |
| 28/6 | O | İ | | evet | 0 | "hâkim kararı saklı" varsayılanı | yedek |
| 28/8 | O | A | ◆ | | 0 | — | p2 #2'nin çeldiricisi |
| **28/9** | O/Y | A, Ş | ◆ | evet | 0 | "hâkim kararı" varsayılanı YANLIŞ koşula götürür (lehte) | **p2 #1** |
| **30** | O | A, İ | ◆ | evet | 0 | "suç aletine el konulur" sezgisi yanlışa götürür (lehte) | **p2 #2** |
| 31 | D | K | | | 0 | — | yazılmaz |
| 38/2 | O | K | | | 0 | öğreti (lehe kanun, zamanaşımının niteliği) | yazılmaz |
| **39** | O/Y | A, Ş | ◆ | evet | 0 | "kamu görevlisi daha çok korunur" sezgisi yanlışa götürür (lehte) | **p1 #3** |
| 40/1 | D | K | | | 0 | soyut | yazılmaz |
| 40/3 ↔ 129/5 | Y | M, Sn | ◆ | evet | 0 | gölge: 657 md 13 | yedek |
| 43–50, 58, 63–65 | D | K | | | 0–2 | sosyal haklar; PAEM yalnız sınıflama soruyor | yazılmaz |
| 46, 47 | D | S, Ş | | | 0–1 | hâkimlik düzeyi; kolluk değeri yok | yazılmaz |
| 71 | D/O | İ | | | 0 | 3628 gölgesi | yazılmaz |
| 81, 97, 103 | D | — | | | 0 | yemin metni; görüşmelerin açıklığı | yazılmaz |
| **83/2 son cümle** | Y | Sn | ◆ | evet | 0 | "milletvekili → TBMM" sezgisi doğruya yaklaştırır | **p2 #3** (riskli) |
| 95/3 | O | M | ◆ | | basılı | "Meclis Başkanlığı" tahmin edilir | yedek (zayıf) |
| 123, 126, 128 | O | K | | | basılı | idare analistinin kümesi; işlem türü | yazılmaz |
| 125/4 | O | K | | | 0 | gölge: 2577 | yazılmaz |
| 132, 136 | D | K | | | 0 | teşkilat | yazılmaz |
| 141/1 | O | K | | | 0 | iki sebep; "kamu düzeni" ↔ "kamu güvenliği" lafız ayrımı (ezber) | yedek |
| 141/3–4 | D | K | | | 0 | sağduyu | yazılmaz |
| 165, 171–173 | D | — | | | 0 | ekonomik hükümler | yazılmaz |
| Geçici 1–21 | — | — | | | 0 | geçici madde | yazılmaz |

## §4 Değer tabloları

**Hâkim kararı – merci emri şeması (hepsi aynı kalıp; bu yüzden süre sorusu kurulmaz)**

| Hüküm | Kural karar | Gecikmesinde sakınca | Onay / bildirim | Hâkimin süresi ve sonuç | Bankada |
|---|---|---|---|---|---|
| 20/2 arama, el koyma | hâkim kararı | kanunla yetkili kılınmış merciin yazılı emri | yirmi dört saat içinde onaya | el koymadan itibaren kırk sekiz saat; el koyma kendiliğinden kalkar | gölge |
| 21 konut | aynı | aynı | aynı | aynı | gölge |
| 22/2 haberleşme | aynı | aynı | aynı | kırk sekiz saat; karar kendiliğinden kalkar | gölge (PVSK Ek 7) |
| 28/5 dağıtımı önleme | hâkim kararı | kanunun açıkça yetkili kıldığı merciin emri | en geç yirmi dört saat içinde bildirim | kırk sekiz saatte onaylanmazsa hükümsüz | 0 |
| 28/7 toplatma | hâkim kararı (soruşturma ya da kovuşturmaya geçilmişse) | aynı merci (sayılan beş sebep) | aynı | aynı | sebepler 1 kez |
| 28/9 kapatma | mahkeme kararı (mahkûmiyet hâlinde; geçici) | yok | — | — | 0 |
| 33/5 dernek | hâkim kararı (kapatma, faaliyetten alıkoyma) | kanunla bir merci yalnız faaliyetten men | yirmi dört saat | kırk sekiz saat; idarî karar kendiliğinden yürürlükten kalkar | 2 |
| 135 meslek kuruluşu | (33/5 kalıbı) | | | | 1 |

- Yirmi dört / kırk sekiz saat beş maddede aynıdır ve bankada Anayasa md 33, md 135 ile PVSK ve Arama Yönetmeliği adıyla ölçülmüştür. **"Kaç saat" sorusu yazılmaz.**
- Kalıbı kıran tek hüküm **28/9**'dur (merci emri yok; soruşturma yetmez). p2 #1 bunu ölçer.

**Sınırlama sebepleri (liste sorusu yazılmaz; bankada md 23, 26, 28, 34 için sekiz kez var)**

| Sebep | 20–22 | 23 yerleşme | 23 seyahat | 23/5 yurt dışı | 26 | 28/7 | 33 | 34 |
|---|---|---|---|---|---|---|---|---|
| millî güvenlik | + | | | | + | + | + | + |
| kamu düzeni | + | | | | + | + | + | + |
| suç işlenmesinin önlenmesi | + | + | + | | + | + | + | + |
| suç soruşturma ve kovuşturması | | | + | + (ve hâkim kararı) | | (ön koşul) | | |
| genel sağlık | + | | | | | | + | + |
| genel ahlâk | + | | | | | + | + | + |
| başkalarının hak ve özgürlükleri | + | | | | + (şöhret, haklar) | | + (hürriyetleri) | + |

## §5 Ayırt etme malzemesi

- **19/2 ↔ 38/8** ◆: 19/2 "kanunda öngörülen bir yükümlülüğün gereği olarak" yakalamayı sayar; 38/8 "yalnızca sözleşmeden doğan" yükümlülük için özgürlükten alıkoymayı yasaklar. İki hüküm aynı sözcükle (yükümlülük) zıt sonuca varır.
- **19/7 ↔ 19/8 ↔ 19/9:** 19/7 yalnız tutuklananı anar (makul sürede yargılanma; serbest bırakılmayı isteme; güvence). 19/8 "her ne sebeple olursa olsun hürriyeti kısıtlanan" herkesi anar (yetkili yargı merciine başvurma). 19/9 tazminatı "bu esaslar dışında işleme tâbi tutulan" herkese tanır. Üç fıkranın süjeleri iç içedir; tek doğrulu soru zor kurulur (yedek).
- **23/3 ↔ 23/5** ◆ [K→K]: seyahat hürriyetinin iki sebebi var, kanunla sınırlanır; vatandaşın yurt dışına çıkma hürriyetinde sebep daralır ve bir usul şartı eklenir. Eksik aday seyahatin sebebini yurt dışına taşır.
- **28/5 ↔ 28/7 ↔ 28/9** ◆ [K→K]: dağıtımı önleme ve toplatmada gecikme hâlinde merci emri vardır; kapatmada yoktur. Toplatma soruşturmaya geçilmesiyle mümkündür; kapatma için ön koşul daha ağırdır. Kapatılan yayının devamı niteliğindeki yayın için ayrı bir karar türü öngörülmüştür.
- **28/8 ↔ 30** ◆ [K→K]: yayının kendisi (basılmış ürün) ile basımevi ve basın araçları ayrı rejime tabidir. Eksik aday ikisini tek rejimde birleştirir.
- **39 birinci cümle ↔ ikinci cümle (↔ TCK md 127)** ◆ [K→K]: isnat kamu görevlisinin görevinin yerine getirilmesiyle ilgiliyse sanığın konumu ile öbür hâllerde ispat isteminin bağlı olduğu iki seçimli koşul. TCK md 127 üçüncü bir hâl daha sayar (isnat edilen fiilin suç oluşturması ve ispatı) ⚑: Anayasa sorusuna girmez.
- **83/2 ↔ 83/3:** tutulabilme istisnası ve yetkili makamın yükümlülüğü ↔ ceza hükmünün yerine getirilmesinin ertelenmesi.
- **40/3 ↔ 129/5 ↔ 125/7:** üç sorumluluk hükmü; ikisinde rücu açıkça yazılı, birinde yok. Aynı kural 657 md 13'te (gölge).
- **141/1 ↔ 20–22:** duruşmanın kapalı yapılmasında yalnız iki sebep sayılır; "kamu güvenliği" bu listede var, 20–22 listesinde yok ("kamu düzeni" var). Salt lafız ayrımı.

**Bilmeyen adayın sezgiyle bulacağı hükümler (tek başına soru olmaz):** 17/3; 19/1; 19/6; 21 ilk cümle; 25; 28/1 ilk cümle; 36; 38/4; 38/7; 40/1; 141/3; 141/4; 95/3; 3; 5.

## §6 Kaçınılacaklar (BAĞLAYICI)

- **Sınıflama ve başlık sorusu** ("hangi başlık altında", "hangisi kişinin haklarındandır", "hangi kısımda"): bankada en az 60 kez.
- **İşlem türü** ("kanunla mı, Cumhurbaşkanlığı kararnamesiyle mi düzenlenir") ve **atama mercii**.
- **Sınırlama sebebi listesi** ("sebeplerinden biri değildir"): md 23, 26, 28, 34 için dolu; md 20–22, 33 için aynı kalıbın tekrarı olur.
- **Sayı ve süre:** yirmi dört / kırk sekiz saat (beş madde; gölge), kırk sekiz saat / dört gün (19/5), yedi gün (32), bütün üye sayıları, yaşlar, seçim ve dava süreleri. Bu değerler doğru şık olmaz.
- **Gölge kurallar** (başka adla ölçülmüş; Anayasa adıyla da yeniden sorulmaz): arama ve el koymada yazılı emir ve onay (PVSK 4/A, Ek 7; Arama Yön. md 10, 22); kanunsuz emir (657 md 11); ancak idare aleyhine dava ve rücu (657 md 13); yerindelik denetimi, yürütmenin durdurulması şartları (2577); memur yargılamasında izin (4483); tutuklama ve yakalama şartları (CMK md 90, 100); toplantının izne bağlı olmaması (2911).
- **Tükenmiş kümeler:** md 13, 15, 16, 17/4, 18, 19/5, 20/3, 23/1–3, 26, 34, 38, 66, 67–69, 74, 76–79, 83/1–2 (istisna), 84–90, 93–96, 98, 101, 104–106, 108, 116–119, 124, 127, 146–155, 159–161, 175.
- **Öğretiye kayan (⚑):**
  - hakkın özü, ölçülülüğün alt ilkeleri, demokratik toplum düzeni ölçütü; çekirdek hak tartışması (md 13, 15);
  - md 38/2: zamanaşımının maddi mi usule ilişkin mi olduğu, lehe kanun;
  - md 137: emrin biçimsel / maddi denetimi, "hukuka aykırı ama suç oluşturmayan emir" sınıflaması (bankadaki iki soru öğreti diliyle yazılmış; örnek alınmaz);
  - md 83: sorumsuzluk ↔ dokunulmazlık ayrımının öğretideki sonuçları, "ifade alınabilir mi", "kamu davası açılabilir mi" (bankadaki öncüllü soru bunu ölçüyor; metin "tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz" der, ötesi yorumdur);
  - md 90/son: sözleşme ↔ kanun çatışması; md 148: bireysel başvurunun kapsamı;
  - md 19/3: "kuvvetli belirti" ile CMK'daki "kuvvetli şüphe" arasındaki ilişki;
  - md 23/5 ile 5682 sayılı Kanun md 22 arasındaki uyum tartışması; idari makamın pasaport vermemesi.
- **İki okumalı:**
  - 19/7 ↔ 19/8: "serbest bırakılmayı isteme" yalnız tutuklananın mı;
  - 28/9: "mahkeme kararı" ile "hâkim kararı" ayrımı (aynı şık takımında ikisi birlikte ayırt edici olmaz; iç içe merci);
  - 30: "kanuna uygun şekilde basın işletmesi olarak kurulan" kaydının tersinden çıkan sonuç (kanuna aykırı kurulan basımevi) metinde yazmaz;
  - 39: "kamu görev ve hizmetinde bulunanlar" kimlerdir; "açılan hakaret davaları" özel hukuk davasını kapsar mı;
  - 83/2: "yetkili makam" kimdir (kolluk mu, savcı mı): metin söylemez; soru makamı adlandırmaz;
  - 95/3: "ilgili makamlar" kimdir.
- **Eskimeye açık:** yok (Anayasa değişikliği gündemi ⚑; soru bugünkü lafza dayanır). Geçici maddeler, Geçici 20, Geçici 21 yazılmaz.
- **Sağduyuyla çözülen:** §5 sonundaki liste.
- **Biçim:** "1982 Anayasası'na göre" kökü yerine kısa ad kuralına uygun kök (§8); öncüllü en çok bir; "hangisi doğrudur" yok.

## §7 Parti önerisi

İki küçük parti. Sayılar TAVANDIR. Yuva kestirmesiz kurulamıyorsa boş kalır; yedekten doldurmak zorunlu değildir. Cevap yazılmadı; hükmün yeri ve açısı yazıldı.

### `anayasa-p1` kişi hürriyeti ve yargısal güvenceler (tavan 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 19 ikinci fıkra (↔ md 38 sekizinci fıkra) | K, A. Olumsuz kök: kişinin hürriyetinden yoksun bırakılabileceği haller arasında sayılmamıştır. Doğru önermeler ikinci fıkranın hallerinden dördü, kısaltılarak; yanlış öğe 38'inci maddenin sekizinci fıkrasındaki halden kurulur. | orta/zor | "hürriyetinden yoksun", "akıl hastası", "sınır dışı", "yükümlülüğün gereği" aramaları boş; 19'uncu maddenin beş sorusu 19/1, 19/4–6, 19/9'u ölçüyor | 19/2'nin beş hali (özellikle "kanunda öngörülen bir yükümlülüğün gereği" ve "usulüne aykırı şekilde ülkeye girmek isteyen" halleri) | Şıklar uzar (medyan > 5 sözcük); hal adları kısaltılır. "Borç için hapis olmaz" sezgisi yanlış öğeyi sezdirir: yanlış öğe 19/2'nin "yükümlülük" haliyle aynı sözcük kalıbında yazılır ki ayırt etme metin bilgisine dayansın. md 38 sorusu 38/8'i doğru önerme olarak basıyor; açıklama onu değeriyle yinelemez. Partinin tek olumsuz kökü. |
| 2 | ◆ md 23 beşinci fıkra (↔ üçüncü fıkra) | A [K→K]. Koşul kökte: sınırlanan hürriyet vatandaşın yurt dışına çıkma hürriyetidir. Sorulan: bu hürriyetin sınırlanma koşulu (sebep ve usul birlikte ya da yalnız sebep). | orta | Hüküm bankada bir kez, başka bir sorunun doğru önermesi olarak basılı; seyahat hürriyetinin sebepleriyle ayırt edilmesi ölçülmemiş | 23/3 (seyahat hürriyetinin öbür sebebi); 23/2 (yerleşme hürriyetinin sebepleri); 20–22 (kanunla yetkili kılınmış merciin yazılı emri; millî güvenlik); 13 (yalnız "kanunla") | Bankadaki E şıkkı hükmü aynen verir: yeni soru cümleyi yinelemez, seyahat ↔ yurt dışı farkını ölçer. Bileşik şık kurulursa ızgara kuralı (her değer ≥ 2 şıkta). 2010 öncesi sebepler çeldirici yapılmaz (doğrulanamadı). 5682 sayılı Kanun köke ve açıklamaya girmez. |
| 3 | ◆ md 39 (birinci ↔ ikinci cümle) | A [K→K]. Koşul kökte: hakaret davasına konu isnat, kamu görevlisinin görevinin yerine getirilmesiyle ilgilidir (ya da ilgili değildir). Sorulan: sanığın ispat bakımından durumu / ispat isteminin kabulünün bağlı olduğu koşul. | zor | md 39 hiç ölçülmemiş; "ispat" yalnız sınıflama sorularında başlık | 39'un ikinci cümlesindeki iki koşul; "şikâyetçinin kamu görevlisi olması yeterlidir" (görev bağını silen aşırı okuma); 38/4 (suçluluğu hükmen sabit oluncaya kadar); 38/5 (kendini suçlayan beyana zorlanamama) | TCK md 127'nin Anayasa'da olmayan hali (isnat edilen fiilin suç oluşturması) şıklara girmez: kökte "Anayasa'ya göre" yazsa da iki doğru tartışması açar. "Mahkemenin takdiri" türü uydurma şık yazılmaz. İkinci cümle sorulacaksa doğru cevap seçimlidir (iki koşuldan biri): en kapsamlı şık kestirmesi; tercih edilen kurgu birinci cümleyi ölçendir. |

**Yedek (sırayla):**
- md 19 sekizinci fıkra (↔ yedinci): hürriyeti her ne sebeple olursa olsun kısıtlanan kişinin başvuru hakkı. Tazminat (19/9) ve "serbest bırakılmayı isteme" (19/7) şıkları iki doğru doğurur; bu ikisi yazılmadan dört güçlü çeldirici bulunamıyorsa yuva boş kalır.
- md 19 üçüncü fıkra ikinci cümle: hâkim kararı olmadan yakalamanın iki hali. CMK bilgisiyle çözülür; değeri düşük.
- md 40 üçüncü fıkra ↔ md 129 beşinci fıkra: görevlinin kusurundan doğan tazminat davasının hasmı ve rücu. 657 md 13 gölgesi; yalnız kalite gözcüsü `657-mevcut-sorular.txt`'teki iki soruyla çakışma görmezse.

**Dışarıda:** md 12–18, 19/1, 19/4–6, 19/9, 20–22, 23/1–3, 23/6, 24–27, 29, 31–38, 40/1–2.

### `anayasa-p2` basın güvenceleri ve yasama dokunulmazlığı (tavan 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|---|
| 1 | ◆ md 28 kapatma fıkrası (son fıkra) (↔ toplatma ve dağıtımı önleme fıkraları) | A, Ş [K→K]. Koşul kökte: Türkiye'de yayımlanan bir süreli yayın hakkında geçici kapatma söz konusudur. Sorulan: kapatmanın ön koşulu (toplatmanın ön koşulundan farkı). | zor | md 28'de tek soru var (toplatma sebepleri); "kapat", "dağıtım", "yayım yasağı" aramaları boş | toplatma fıkrası (soruşturma ya da kovuşturmaya geçilmiş olması; gecikmede merci emri); dağıtımı önleme fıkrası (tedbir yoluyla); 29/2 (yetkili merciin mahkemeye başvurması; yayının durdurulması); 32/2 (hâkimin yedi gün içinde karar vermesi) | "Mahkeme kararı" ile "hâkim kararı" aynı şık takımında ayırt edici olmaz (iç içe merci): soru merciyi değil ön koşulu ölçer. Süreler (yirmi dört / kırk sekiz) şıklarda değer olarak durmaz. Kapatma sebepleri listesi sorulmaz (liste ezberi). |
| 2 | ◆ md 30 (↔ md 28 zapt ve müsadere fıkrası) | A, İ [K→K]. Koşul kökte: kanuna uygun şekilde basın işletmesi olarak kurulmuş bir basımevinin makineleri bir suçun işlenmesinde kullanılmıştır. Sorulan: bu araçlar hakkında Anayasa'nın öngördüğü sonuç. | orta/zor | md 30 hiç ölçülmemiş ("zapt", "basın araç", "basımevi" aramaları yalnız sınıflama sorusu buluyor) | 28'in zapt ve müsadere fıkrası (yayınlar için genel hükümler); toplatma fıkrası (hâkim kararı; merci emri); 20/2 (yazılı emirle el koyma, hâkim onayı); kapatma fıkrası (mahkeme kararıyla geçici) | Doğru şık şık takımında tek olumsuz ifade olursa göze batar: ya kök olumsuz kurulur ("uygulanamaz") ve şıklar işlem adı olur, ya da en az bir çeldirici daha olumsuz yazılır. Kökte "kanuna uygun şekilde kurulan" kaydı bulunmalı; kanuna aykırı kurulan basımevi vakası yazılmaz (metin söylemez). 2004 öncesi istisna çeldirici yapılmaz. |
| 3 | ◆ md 83 ikinci fıkra son cümle (↔ üçüncü fıkra) | Sn [K→K]. Koşul kökte: bir milletvekili, dokunulmazlığın dışında kalan hallerden birinde Meclis kararı olmadan tutulmuştur. Sorulan: Anayasa'nın bu halde yetkili makama yüklediği yükümlülük. | orta | İstisnanın kendisi dört kez ölçülmüş; yükümlülük hiç ("bildirmek zorunda" araması boş) | 83/3 (hükmün yerine getirilmesinin üyeliğin sonuna bırakılması); 83/4 (Meclisin dokunulmazlığı yeniden kaldırması); 19/6 (yakınlarına derhal bildirim); 19/5 (kırk sekiz saat içinde hâkim önüne çıkarma); 85 (Anayasa Mahkemesine başvuru) | "Milletvekili → TBMM" sezgisi doğruya götürür: kör çözümde salt şıkla bulunuyorsa RED beklenir. Bunu azaltmak için şıkların en az ikisi de TBMM'yi içeren gerçek hükümlerden kurulur (83/4, 85) ve ayırt edici unsur yükümlülüğün niteliği olur. "Yetkili makam" adlandırılmaz (kolluk, savcı ⚑). İçtüzük usulü (Adalet Bakanlığı aracılığı, karma komisyon) şıklara girmez ⚑; bankada İçtüzük sorusu var. |

**Yedek (sırayla):**
- md 28 yayım yasağı fıkrası: olaylar hakkında yayım yasağının istisnası. "Hâkim kararı saklı" varsayılanı nedeniyle zayıf.
- md 141 birinci fıkra: duruşmanın kapalı yapılmasına karar verilebilecek haller. İki sebep; çeldiriciler 20–22 listesinden gerçek değerler. Lafız ezberi; değer O.
- md 95 üçüncü fıkra: Meclis yerleşkesinde kolluk hizmetleri. md 94 sorusunda basılı ve tahmin edilir; en zayıf yedek.

**Dışarıda:** md 28'in basımevi cümlesi ve toplatma sebepleri, md 29, 31, 32, 83/1, 83/2 ilk iki cümle, 84, 85, 94, 95/1–2.

**Parti arası temas.** p1 #2 ile p2 #1–#2'nin çeldiricileri aynı kalıbı (hâkim kararı; merci emri) kullanır: iki partide de doğru şık bu kalıbın varsayılanı ("hâkim kararı") olmamalı. p1 #1'in yanlış öğesi md 38'dendir; p1 #3'ün çeldiricileri de md 38'den gelir: 38/8 p1 #3'te kullanılmaz.

## §8 Anayasa'ya özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak, etikete güvenme.** Her yuva için `anayasa-mevcut-sorular.txt`'te hükmün iki üç anahtar sözcüğünü ara (madde etiketi yaklaşık; 217 blok etiketsiz). Bir sorunun şıkkı hükmü aynen yazıyorsa (basılı) yeni soru o cümleyi yinelemez; ancak başka açıdan ölçer.
2. **Gölgeye bak.** Yuva temel hak güvencesiyse `2559-`, `5271-`, `arama-`, `yakalama-`, `657-`, `2577-mevcut-sorular.txt` dosyalarında aynı kuralı ara. Aynı kural başka adla ölçülmüşse yuva boş kalır.
3. **Öğreti yok.** Doğru şık ve açıklama yalnız madde cümlesine dayanır. "Hakkın özü", "çekirdek alan", "ölçülülüğün alt ilkeleri", "sorumsuzluk mutlaktır" gibi öğreti terimleri kökte, şıkta ve açıklamada geçmez. AYM kararı anılmaz.
4. **Kök.** "Anayasa'ya göre," ile açılır (kısa ad kuralı; "1982 Anayasası" ve "T.C. Anayasası" bankada sırasıyla hâkimlik ve PAEM kökleridir, ikisi de kullanılabilir; partide tek biçim). Madde ve fıkra numarası yazılmaz.
5. **Güncel lafız.** 6771 öncesi kurum ve terimler (Bakanlar Kurulu, Başbakan, sıkıyönetim, tüzük, kanun hükmünde kararname) hiçbir şıkta yer almaz.
6. **Sınıflama, işlem türü, liste, süre sorusu yazma** (§6).
7. **İç içe merci yazma.** "Hâkim kararı" ile "mahkeme kararı"; "yetkili merci" ile "mülki amir"; "TBMM" ile "TBMM Başkanlığı" aynı şık takımında ayırt edici olmaz.
8. **Varsayılanı çeldiriciye bağla.** Bu Anayasa'nın varsayılanı "hâkim kararıyla; gecikmesinde sakınca varsa yetkili merciin emriyle"dir. Doğru cevap bu varsayılansa soru yazılmaz; varsayılan çeldirici olur.
9. **Eski sözcükler aynen.** md 19/2'deki "serseri", "tutkunu", "müessese" güncellenmez; ama doğru şıkkı ele veren tek eski sözcük de olmamalı (çeldiriciler de metin sözcükleriyle yazılır).
10. **Olumsuz kök** iki partide toplam en çok iki (p1 #1; p2 #2 olumsuz kurulursa). "Hangisi doğrudur" yok. Vaka en çok bir (p2 #2), 1–2 cümle.
11. **Açıklama.** Bankada ölçülmüş değerleri (kırk sekiz saat, dört gün, yirmi dört saat, sınırlama sebebi listeleri) yazmaz; karıştırılan komşu hüküm yalnız varlığıyla anılır.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (sınıflama, işlem türü, liste, süre, gölge kural, tükenmiş küme)?
2. Kör çözüm: "hâkim kararı", "TBMM", "kanunla" varsayılanlarıyla ya da salt şıkla bulunan soru var mı?
3. Mevzuat gözcüsü: doğru şık ve açıklamadaki her unsur `anayasa.txt`'te ilgili fıkrada aynen geçiyor mu; öğreti terimi, AYM kararı, başka kanun (TCK md 127, 5682, 5187, İçtüzük) karışmış mı; md 39 sorusunda TCK'nın üçüncü hali şıkta mı?
4. Şık takımında iç içe merci ya da 19/7–19/8–19/9 türü iç içe süje var mı?
5. Kalite gözcüsü `-benzer.txt`'te şu sorulara ayrıca bakar: md 23 etiketli "kişinin hakları ve ödevleri" önermesi; md 38 "düzenlenmemiştir" sorusu; md 28 toplatma sebepleri; md 83 istisna soruları; `arama-` md 22 boşluk sorusu; `5237-` md 127 ve 129 soruları; `657-` md 11 ve md 13 önermeleri.
6. 6771 öncesi terim şıkta mı?

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. **md 148 gövdesinde dipnot artığı.** Üçüncü fıkranın ("Herkes, Anayasada güvence altına alınmış…") ortasına 82, 83 ve 84 numaralı dipnot metinleri girmiş (cümle "kamu gücü" ile "tarafından, ihlal edildiği" arasında bölünüyor); ayrıca "(…)84", "(…)85", "(…)86", "87 88", "(…)89" numaraları gövdede duruyor. Hüküm cümleleri eksiksiz; ama metin kullanıcıya gösteriliyorsa (madde okuma, kart, özet) bu artık görünür. Temizlenmeli.
2. md 159 başlığı "Hakimler ve Savcılar (…)102 Kurulu" (dipnot numarası başlıkta); md 133 başlığı kırpık ("ajansları"); md 98 ve 119 başlığı yalnız "(…)"; md 1, 31, 61, 75, 175 başlıksız. Resmî başlıklar: md 31 "D. Kamu tüzel kişilerinin elindeki basın dışı kitle haberleşme araçlarından yararlanma hakkı"; md 133 "F. Radyo ve Televizyon Üst Kurulu, radyo ve televizyon kuruluşları ve kamuyla ilişkili haber ajansları". Biçimsel.
3. Mülga maddeler (52, 91, 99, 100, 102, 107, 109–115, 120–122, 143, 145, 156, 157, 162–164) eski kenar başlıklarıyla listeleniyor (ör. md 91 "Kanun hükmünde kararname çıkarma yetkisi verme"). Kullanıcı yüzeyinde eski başlığın yürürlükteymiş gibi görünmesi yanıltabilir.
4. Bankada dipnot yok; Anayasa için sonucu sınırlı: görünmeyen iki AYM iptali (md 10 ibaresi, md 42 fıkrası) metne "(…)" ve iptal şerhiyle işlenmiş. Yürürlüğü bekleyen hüküm yok.
5. Başlangıç metni betikle karşılaştırılmadı (yuva yok).

**Bankadaki sorular** (denetim yapılmadı; analiz sırasında göze çarpanlar)

| Soru (ilk sözcükler) | Bulgu | Öneri |
|---|---|---|
| "[md 83] … TBMM kararı olmadıkça milletvekillerinin, I. Gözaltına alınabilmeleri… II. Haklarında kamu davası açılamaz. III. İfadeleri alınamaz." (cevap Yalnız I) | Metin "tutulamaz, sorguya çekilemez, tutuklanamaz ve yargılanamaz" der; II ve III'ün yanlış sayılması öğreti yorumuna dayanıyor. | bilgi; çıkmış soru, dokunulmaz |
| "[md 137] … kanunsuz emirle ilgili … yanlıştır" (iki soru) | Şıklar öğreti diliyle ("biçimsel açıdan inceleme", "hukuka aykırı fakat suç oluşturmayan emir"); biri ötekinin doğru önermesini yanlış şık olarak kullanıyor (yakın mükerrer). | bilgi |
| "[md 15] … sınırlanması ile ilgili … yanlıştır" (B: "çekirdek alan") | Öğreti terimine dayalı yanlış önerme; metinle çözülmüyor. | bilgi |
| md 108 "Devlet Denetleme Kurulunun Başkan ve üyeleri … atanır" | İki kayıt (biri dört şıklı, biri beş şıklı); mükerrer. md 133 "kaç üyeden oluşur" ve md 118 "yer almaz" da ikişer kayıt. | mükerrer; bilgi |
| dört şıklı 11 soru | Beş şık kuralı gereği hatırlatma. | bilgi |
| şıksız görünen 3 blok | Dökümde üç blokta şık satırı yok: üçü de giriş paragrafı kökten boş satırla ayrılmış sorular (biri md 10 etiketli); soru kaybı değil, döküm biçimi. | `doc39-mevcut-sorular-cikar.ts` çıktısı kontrol edilmeli |
| yan mevzuat soruları (≈70: 6216, 2820, 2839, 298, 6271, İçtüzük, 1876–1961 anayasaları) | Anayasa konusunda duruyorlar; madde kapsam sayımını şişirmiyor ama "818" sayısını şişiriyor. | bilgi |
| madde etiketleri | Örnekler: "Cumhurbaşkanlığı kararnameleri ile ilgili … yanlıştır" md 130'a; "basın ve yayın ile ilgili düzenlemeler içinde yer almaz" md 22'ye; "yurt dışına çıkma hürriyeti" öncülü md 35'e bağlı. Etiket doğru şıkkın maddesini gösteriyor, sorunun ölçtüğü kümeyi değil. | kapsam dosyası "0 soru" derken anahtar sözcükle doğrulanmalı (bu raporda yapıldı) |

**Emin olunamayanlar**
- md 23/5 ve md 30'un değişiklik öncesi lafızları resmî sayfada yok; eski lafızdan çeldirici önerilmedi.
- PAEM'in Anayasa sorularının hangi dönemde sorulduğu bu klasördeki dosyalardan okunamıyor (soru dökümünde kaynak etiketi yok); §1 üslup çıkarımıdır.
- Gölge taraması anahtar sözcükle yapıldı; `-benzer.txt` üretildiğinde p1 #3 (TCK md 127–129 soruları) ve p1 #2 (5682 soruları) için yeniden bakılmalı.
