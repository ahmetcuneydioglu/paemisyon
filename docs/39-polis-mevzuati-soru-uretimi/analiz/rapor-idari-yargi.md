# İdari yargı kanunları: sınav ve kaynak analizi (2577, 2575, 2576)

Doc 39 / 19. ek, 24 Kas 2026. Kaynaklar:
- `analiz/resmi-idare-personel.txt` (408 soru; idari yargıya değen 132 soru anahtar sözcükle süzüldü) ve `resmi-polis-mevzuati.txt`;
- `mevzuat/2577.txt` (82 madde başlığı), `2575.txt` (138), `2576.txt` (48) ve her birinin `-madde-kapsam.txt`, `-mevcut-sorular.txt` dosyaları (80, 25, 9 soru);
- komşu taban: `anayasa-mevcut-sorular.txt` (md 125, 129, 155), `4483-mevcut-sorular.txt` (Ek 1), `657-mevcut-sorular.txt`, `5393-mevcut-sorular.txt`; öbür kanunların `-cakisma-` ve `-diger-konu-` dosyalarına tesadüfen düşmüş İdare Hukuku soruları (46 tekil soru).
- **Görülemeyen taban:** İdare Hukuku dersinin maddesiz 446 sorusu bu klasörde dökülü değil. Çakışma dosyalarına düşen örnek, o 446 sorunun içinde İYUK'u doğrudan ölçen maddesiz sorular bulunduğunu gösteriyor (§2 sonu). Bu yüzden aşağıdaki her yuva üretimden önce `benzer-ara` betiğiyle bankaya karşı sınanmalıdır; "bankada boş" kaydı bu raporda yalnız görülen dosyalar için geçerlidir.

Resmî metinler mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/idari-yargi/indirilen/2577.html`, `2575.html`, `2576.html`), düz metne çevrildi (`resmi-2577.txt` …) ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı (`betik/html2txt.py`, `betik/karsilastir.py`; çıktılar `cikti-2577.txt` …). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer. **⚑ metinde yok**: öğreti ya da içtihat; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluk personelinin ya da kolluk amirinin doğrudan muhatap olduğu hüküm. **TL**: değeri para tutarına dayanan hüküm. **YENİ**: son üç yılda değişen metin.

## 0. Özet tablo

| Kanun | Bankada | Madde etiketsiz | Sorusuz dolu madde | Resmî korpusta doğrudan | PAEM / Misyon | Dürüst yuva | Beklenen KABUL |
|---|---|---|---|---|---|---|---|
| 2577 İYUK | 80 (10'u dört şıklı) | 8 | 29 | 69 ([53]–[121]) | PAEM 9: 3 ([82]–[84]) | 12 (iki parti, 6 + 6) | 6–8 |
| 2575 Danıştay | 25 | 2 | 80 | 25 ([19]–[43]) + [220], [239] | PAEM 9: 2 ([19], [20]) · PAEM 8: 1 ([220]) | 0 (yedek 1) | 0–1 |
| 2576 BİM | 9 | 1 | 34 | 9 ([44]–[52]) | yok (Adalet GYS 5) | 1 | 0–1 |

- **PAEM bu alanı çekirdekten ve bilgi düzeyinde soruyor.** Altı PAEM sorusunun hepsi kanunun en bilinen hükmüdür: dava açma süresi (2577 md 7/1), yürütmenin durdurulması şartları (27/2), zımni ret (10/2), Danıştay üyelerinin seçimi (2575 md 9), Danıştayın niteliği (md 1–2), karar organları (md 5). Vaka, koşul → kural ve ayırt etme sorusu yok. Kök kısa, kanun adı çoğu kez tam.
- **İçişleri ve Adalet GYS** aynı kanunları "… ile ilgili hangisi yanlıştır / doğrudur" kalıbıyla, madde başlığını tırnak içinde vererek soruyor (2577 md 5, 16, 18, 20/A, 20/B, 27, 45, 52; 2576 md 3/B, 10, 14). İçişleri GYS soruları dört şıklıdır.
- **Hâkimlik ve KPSS** soruları vakalıdır (md 3, 6, 9, 10, 15, 16, 17, 24, 26, 33, 43, 50); banka bunların hepsini taşıyor.
- **Banka 2577'de dolu, ama eşit dağılmamış.** İlk inceleme (md 14–15: 8 soru), yetki (md 32–37: 10), bağlantı (md 38–42: 5), yürütmenin durdurulması (md 27: 6), yargılamanın yenilenmesi (md 53: 4), çekinme ve ret (md 56–57: 4) doymuş. Açık kalan çekirdek: md 12, md 13, md 7/3–4, md 15/5, md 18/3, md 28/1 son cümle ve 28/4, md 45/4–5, md 49.
- **Asıl boşluk yeni metindedir.** 7588 (11/7/2026) md 28/1'e kolluk personelini adıyla sayan bir cümle ekledi; 7589 (31/7/2026) md 45/3, 45/5 ve 46/2'yi, 2576 md 7/1'i yeniden yazdı. Bankada bu hükümleri ölçen soru yok. PAEM 8'in Kabahatler'de yeni değişen süreyi sorduğu biliniyor (`rapor-5326-kabahatler.md` §1).
- **2575 ve 2576'da değer düşük.** 2575'in sorusuz 80 maddesinin hemen hepsi kadro, seçim, disiplin ve geçici maddedir; sınav değeri taşıyan görev hükümleri (md 1–5, 13, 24, 40–42) ölçülmüş. Görev maddelerinin bir kısmı (md 23/a, 25, 38) istinaf düzeniyle uyumsuz eski lafzı taşıyor; yuva açılmaz. 2575 için **boş parti** önerilir. 2576'da tek gerçek yuva md 7/1'dir (YENİ).
- **Dürüst sayım.** Kestirmesiz, görülen bankada ölçülmemiş ve sınav değeri taşıyan yuva sayısı **13**'tür (2577: 12; 2576: 1). Beklenen KABUL 7–9. Maddesiz 446 soru görülemediği için bu sayının bir kısmı `benzer-ara` aşamasında düşebilir; en riskli olanlar md 13/1 ve md 7/4'tür (çok klasik hükümler).
- **Metin.** 2577 banka metni resmî metinle sözcük sözcük aynıdır. 2575'te bir madde eksik (95/A), 2576'da bir maddenin gövdesi kayıp (md 3). Bankada dipnot olmadığı için üç "yönünden iptal" (2577 md 45/2, 45/6, 48/7) görünmüyor.
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur: "dava açma süresi altmış gün", "idare otuz günde cevap vermezse ret", "itiraz yedi gün, bölge idare mahkemesine", "üst mahkeme hukuka aykırı bulursa bozar ve geri gönderir" (bu sonuncusu istinafta yanlıştır; soru lehine), "memurun kusurunda dava idareye açılır", "duruşmaya gelinmezse dosya işlemden kaldırılır" (idari yargıda yanlıştır; soru lehine), "en hafif ceza tek hâkime gider". Soru bu sezgileri kıran olguyla kurulur; kıramıyorsa yazılmaz.

**◆ Kolluğa doğrudan değen hükümler**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| 2577 md 13/1 | Kolluk eyleminden doğan zarar: dava açmadan önce idareye başvuru zorunluluğu ve iki süre | görülen dosyalarda yok | 2577-p1 #2 |
| 2577 md 27/2 üçüncü cümle | Atama, naklen atama, görev ve unvan değişikliği, geçici veya sürekli görevlendirme "uygulanmakla etkisi tükenecek işlem" sayılmaz | 1 (doğru önerme; geçici görevlendirme) | sorulmaz; 2576-p1 #1'in çeldirici kaynağı |
| **2577 md 28/1 son cümle** (YENİ, 7588) | Jandarma, Sahil Güvenlik ve **Emniyet** personeli, adayları ve Polis Akademisi öğrencileri adıyla sayılır; göreve iade sonucunu doğuran kararların yerine getirilme zamanı | yok | 2577-p2 #1 (kullanıcı onayıyla; §6) |
| 2577 md 28/3–4 | Kararı yerine getirmeyen kamu görevlisi ve tazminat davasının hasmı | yok (4483 Ek 1 sorusunda benzer kalıp) | 2577-p2 #2 |
| 2577 md 33 | Kamu görevlisi davalarında yetkili mahkeme | 2 (vaka + önerme) | tükendi |
| 2577 md 46/1-d, 46/1-f | Meslekten ya da kamu görevinden çıkarma; daire başkanı ve üstü atamalar: temyize açık | yok | yazılmaz (46/2 ile birlikte iki okumalı; §6) |
| 2576 md 7/1-c, 7/1-d (YENİ, 7589) | Kamu görevlisinin geçici görevlendirme, yolluk, lojman, izin işlemleri ve uyarma cezası: tek hâkim | yok | 2576-p1 #1 |
| 2575 md 42/k | Memurların yargılanmasına ilişkin işler: Birinci Daire | 4483 tarafında ölçülmüş | sorulmaz |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Üç kanunun konsolide metnine erişildi; banka metni maddelere bölünüp resmî gövdeyle sözcük sözcük karşılaştırıldı.

| Kanun | Resmî / banka madde başlığı | Sonuç |
|---|---|---|
| 2577 | 84 / 82 | Gövde 82 maddenin 82'sinde aynı. Fark: madde başlıkları (yalnız md 8 ve 27'de var), bölüm adları ve dipnot işaretleri bankada yok; md 7, 26 ve Ek 1'de satır kırılması. Resmîdeki iki fazla başlık "işlenemeyen hükümler"dir (3622 ve 4001 geçici maddeleri); bankada olmaması doğru. |
| 2575 | 141 / 138 | Gövde aynı. **md 95/A bankada yok** (Bilgi İşlem Merkezi Müdürlüğü; sınav değeri yok). md 48 başlığında ve md 14 sonunda dipnot numarası artığı. |
| 2576 | 49 / 48 | **md 3'ün gövdesi bankada kayıp**: dört fıkranın yerinde eski metne ilişkin dipnotun ilk satırı duruyor. Öbür maddeler aynı. md 17'nin sonuna "işlenemeyen geçici madde" metni, Geçici 21'in başlığına dipnot artığı yapışmış. |

**Son üç yılda değişen, iptal edilen ya da yürürlüğü bekleyen hükümler (resmî cetvelden, aynen)**

| Değiştiren | Kanun / madde | Yürürlük | Bugünkü metin | Kullanım |
|---|---|---|---|---|
| 7471 | 2577 Geçici 11 | 9/11/2023 | deprem bölgesi usulü | geçici madde: sorulmaz |
| AYM 26/7/2023, E. 2023/36, K. 2023/142 | 2577 md 46/1-b | 13/7/2024 | bent iptal edildi; 7524 ile yeniden düzenlendi | TL: sorulmaz |
| AYM 26/10/2023, E. 2023/81, K. 2023/184 | 2577 md 45, Ek 1 | 21/9/2024 | 7524 ile yeniden yazıldı | TL: sorulmaz |
| 7524 | 2577 md 45/1 ikinci cümle, 45/2 son cümle, 46/1-b, 46/1-c, Ek 1 | 2/8/2024 | banka işlemiş | 45/2 son cümle: sorulmaz (45/2 "yönünden" iptalle bağlantılı) |
| 7531 | 2576 Ek 1 | 14/11/2024 | parasal sınırın artırılması | TL: sorulmaz |
| 7532 | 2575 Ek 3, (I) sayılı cetvel | 27/11/2024 | kadro | sorulmaz |
| 7547 | 2575 Geçici 29 | 16/5/2025 | geçici madde | sorulmaz |
| 7550 | 2577 Ek 1/2 | 4/6/2025 | davanın açıldığı tarihteki parasal sınır esas alınır | TL kuralı: sorulmaz |
| **AYM 27/3/2025, E. 2024/189, K. 2025/83** | 2577 **md 45/6 birinci cümle** | 26/6/2025 | "istinaf başvurusunun kısmen veya tümden kabulü hali" **yönünden** iptal; metinde cümle duruyor | **şüpheli: yuva açılmaz** |
| **7588** | 2577 **md 28/1 son cümle** | 11/7/2026 | banka işlemiş | 2577-p2 #1 (§6'daki kayıtla) |
| **7589** | 2577 **md 45/3, 45/5**, 46 (46/1-c mülga, **46/2** eklendi) | 31/7/2026 | banka işlemiş | 45/4–45/5: 2577-p2 #3, #4 · 46/2: yazılmaz |
| **7589** | 2576 **md 7/1** (yeniden yazıldı), 7/2 (tutar) | 31/7/2026 | banka işlemiş | 2576-p1 #1 (yalnız b–f bentleri) |
| 7589 | 2575 Geçici 27/17 | 23/7/2026'dan geçerli | geçici madde | sorulmaz |

Yürürlüğü ileri tarihli hüküm bu üç kanunda yok.

**Daha eski ama soruyu etkileyen kayıtlar**

| Hüküm | Resmî şerh ya da dipnot | Bugünkü metin | Kullanım |
|---|---|---|---|
| 2577 md 10/2 | [7]: **7331** (14/7/2021) birinci ve üçüncü cümlede "Altmış" → "Otuz", ikinci cümlede "altmış" → "otuz", beşinci cümlede "altı" → "dört", altıncı cümlede "altmış günlük" → "otuz günlük" | Doğrulandı. **Son cümledeki "cevabın tebliğinden itibaren altmış gün" değişmedi.** | Zımni ret ve dört ay bankada (4 soru). "Altmış" ve "altı ay" yalnız çeldirici olur. Son cümle yedek. |
| 2577 md 11/2 | [8]: 7331 "Altmış" → "Otuz" | doğrulandı | bankada ölçülmüş |
| 2577 md 13/1 | [9]: 7331 "altmış" → "otuz" (cevap verilmeme süresi) | doğrulandı; "bir yıl" ve "beş yıl" değişmedi | 2577-p1 #2 |
| 2577 md 24 son cümle | 7331 ile eklendi: kararların yazılma süresi | doğrulandı | yedek |
| 2577 md 20/C | 7329 (30/6/2021) ile eklendi; birinci fıkraya 7415 ile ek cümle (2022) | doğrulandı. **7415 resmî cetvelde yok** (yalnız madde içi şerhte) | askerî hizmet: PAEM değeri düşük, yuva yok |
| 2577 md 27/4 son cümle | 7351 ile eklendi, AYM 1/6/2022, E. 2022/14, K. 2022/70 ile iptal | cümle yok | vergi: sorulmaz |
| **2577 md 45/2 birinci cümle** | [32]: AYM 20/7/2022, E. 2022/48, K. 2022/93: "istinafın kanuni süre geçtikten sonra yapılması hâli" **yönünden** iptal | cümle metinde duruyor | **şüpheli: "istinaf, temyizin şekil ve usullerine tabidir" önermesi yeni soruda doğru şık olmaz** (bankadaki İçişleri GYS sorusunda doğru önerme olarak geçiyor) |
| **2577 md 48/7** | [41]: aynı karar: "ve 6 ncı" ibaresi aynı hâl yönünden iptal | ibare metinde duruyor | **şüpheli: 48/6–48/7'de yuva açılmaz** |
| 2577 md 28/1 | AYM 2013/90 ve 2015/109 ile üç cümle iptal; metinde "(…)" | boşluklar duruyor; 7588 cümlesi bunlardan sonra geliyor | iptal edilen cümlelerin içeriği hiçbir yerde anılmaz |
| 2577 md 9, 13/2, 15/1-a | [6], [10], [11]: KHK 703 "ve askeri" ibarelerini çıkardı | "adli (…) yargı" | "askerî yargı" çeldirici bile olmaz |
| 2575 md 13/1 | [18], [19]: 6723 daire sayısını ona indirdi; **Geçici 27/13**: Başkanlık Kurulu daire sayısını en geç on dört yıl içinde md 13'teki sayıya indirir, daireler kapatılıncaya kadar görev yapar | lafız "on daire"; fiilî sayı metinden çıkmaz | daire sayısı sorulmaz (bankada 2 soru var; §Şüpheli) |
| 2575 md 23/a, 25, 38 | 6545 ve 7035 bu maddeleri istinafa uyarlamadı | "idare ve vergi mahkemelerinden verilen kararlar … temyiz", "idare mahkemelerinden verilen ısrar kararları" | 2577 md 46 ve 50/3 ile lafzen çelişir: **yuva açılmaz** |

---

## §1 Resmî sorular

`resmi-idare-personel.txt` şu sözcüklerle tarandı: İYUK, 2577, 2575, 2576, idari yargı, Danıştay, bölge idare, idare mahkemesi, vergi mahkemesi, iptal davası, tam yargı, yürütmenin durdurulması, istinaf, temyiz, dava açma süresi, zımni, ivedi yargılama, yargılamanın yenilenmesi, kanun yararına. 132 isabetin 103'ü bu üç kanunu doğrudan ölçer; hepsi bankadadır.

| Sınav | Soru | Ölçülen hüküm | Açı ve kök |
|---|---|---|---|
| **PAEM 9** [82] | 2577 md 7/1 | idare mahkemesinde dava açma süresi | S; doğrudan, rakam |
| **PAEM 9** [83] | 2577 md 27/2 | yürütmenin durdurulmasının iki şartı | Ş; "hangi şartların birlikte" |
| **PAEM 9** [84] | 2577 md 10/2 | otuz günde cevap verilmemesinin sonucu | Sn; "hangisi doğrudur" |
| **PAEM 9** [19] | 2575 md 9 | üyeleri kim seçer | M; önerme |
| **PAEM 9** [20] | 2575 md 1–2 | niteliği; yürütmeyle ilgili işlerin hangi makam aracılığıyla yürütüldüğü | K; "yanlıştır" |
| **PAEM 8** [220] | 2575 md 5 | karar organları | K; "değildir" |
| İçişleri GYS [87]–[96] (dört şık) | 2577 md 5, 7, 16, 18, 19, 20/A, 20/B, 27, 45, 52 | başlıklı önerme soruları ve üç süre | Ş, S |
| Adalet GYS [44]–[48], [53], [85], [86] | 2576 md 3, 3/B, 10, 14; 2577 md 3, 20/A, 20/B | görev listeleri, atama mercii, hitap | K, M |
| Hâkimlik ve KPSS [54]–[81] | 2577 md 2, 3, 6, 7, 8, 9, 10, 14, 15, 16, 17, 24, 26, 30, 33, 41, 43, 50; 20/B | vaka ve koşul → kural | V, [K→K] |
| Soru kitabı [21]–[43], [49]–[52], [97]–[121] | 2575 md 3, 10, 13, 15–19/A, 21, 22, 24, 40–42, 45, 48, 52/A, 86, 87; 2576 md 3/A, 3/C, 5, 6; 2577 md 15, 16, 20, 29, 31–38, 41, 44, 51, 53, 56, 57, 61, 62 | görev, oluşum, yetki | K, M |
| Başka başlık altında | 2575 md 24/1-c ([190]), md 24/2 ([147], [149]: belediye meclisinin feshi ve başkanın düşmesi), md 42/g ([275]), md 8 ([239]); 2577 md 2/2 ([351]) | Danıştayın ilk derece görevi; yerindelik | M, K |

**Çıkarım.**
- PAEM ve GYS'nin sorduğu her hüküm bankada; ikinci kez sorulmaz.
- PAEM'in altı sorusunun altısı da "kanunun ilk on maddesi + en ünlü hüküm" çizgisindedir. Kanun yolu ayrıntısı (md 45–50) PAEM'de hiç sorulmadı; bu kümeden açılan yuvalar PAEM ölçeğinde "orta" değerdedir ve §3'te öyle işaretlendi.
- Vaka sorularını yalnız hâkimlik ve KPSS soruyor; hepsi tek hükme kilitli, 1–3 cümle.
- Resmî korpusta hiç ölçülmeyen çekirdek hükümler: 2577 md 12, 13, 28 (otuz gün dışında), 46, 48, 49; 2576 md 7.

## §2 Bankada ölçülenler (yeniden sorulmaz)

2577'de 80 soru: doğru şık dağılımı A12 B18 C22 D18 E10; olumsuz kök 29 (%36), öncüllü 7, "hangisi doğrudur" 11, **dört şıklı 10** (hepsi İçişleri GYS). 2575'te 25 soru (olumsuz kök 10), 2576'da 9 soru.

**2577**

| Hüküm | Açı | Kaç kez · nerede | Karar |
|---|---|---|---|
| md 2/1-a iptal davasının tanımı | K | 1 (doğru önerme) | sorulmaz |
| md 2/2 yargı yetkisinin sınırı | K | 3 + MEB sorusu ([351]) | sorulmaz |
| md 2: idari işlem niteliği (öncüllü) | K | 2 (mükerrer kayıt) | sorulmaz; ⚑ |
| md 3/1 hitap; 3/2 kimlik numarası eksikliği | K, Sn | 2 | sorulmaz |
| md 5/2 müşterek dilekçe; 3/3; 6/2 | Ş | 1 (önerme) | sorulmaz |
| md 6/4 harç eksikliği; 6/5 posta ücreti | Sn, V | 2 (biri maddesiz) | sorulmaz |
| md 7/1 altmış ve otuz gün | S | 5 (PAEM dahil) | sorulmaz; doğru şık olmaz |
| md 7/4 son cümle | — | yalnız yanlış şıkta, doğru hüküm olarak | 7/4 ikinci cümle açık: 2577-p1 #3 |
| md 8/3 yedi gün | S | 1 | Sorulmaz. 8/2 açık (yedek). |
| md 9/1 otuz gün; başvuru tarihi | S, V | 1 | Sorulmaz. 9/2 açık (yedek). |
| md 10/2 otuz gün, zımni ret, dört ay | S, Sn | 4 (PAEM dahil) | Sorulmaz. Son cümle açık (yedek). |
| md 11/1 durma | Sn | 1 ("kesintiye uğratır" yanlış şıkta: 11/3 de ölçülmüş sayılır) | sorulmaz |
| md 14/3 sıra | K | 2 (biri maddesiz) | sorulmaz |
| md 15/1 kararlar (a, c, d, e), 15/4 | Sn, V | 6 | Sorulmaz. **15/5 açık**: 2577-p1 #5. |
| md 16/1–3, 16/4 ıslah, 16/6 | S, Ş | 3 | sorulmaz |
| md 17/1, 17/3, 17/5; 18/1–4; 19 | Ş, S | 4 | Sorulmaz. **18/3 ikinci cümle açık**: 2577-p1 #6. 17/2 açık (yedek). |
| md 20/1, 20/3 ilk cümle | Ş | 1 | sorulmaz |
| md 20/A fıkra 2 (a, c, e, g, h, ı, j) | S | 2 | Sorulmaz. **Fıkra 1 (kapsam) açık**: 2577-p2 #6. |
| md 20/B (a, c, ç, e; kapsam) | S, K | 4 | tükendi |
| md 24 (kararda bulunacaklar) | K | 1 | Sorulmaz. Son cümle açık (yedek). |
| md 26/1 (takip hakkı), 26/3 (bir yıl) | Sn, S | 2 | Sorulmaz. 26/2 açık (yedek). |
| md 27/1, 27/2, 27/3, 27/6, 27/7 (süre, bir defa, kesinlik), 27/8, 27/9, 27/10 | Ş, S | 6 | Sorulmaz. 27/7 itiraz **mercii** açık (yedek). |
| md 28/1 otuz gün | S | 1 | Sorulmaz; doğru şık olmaz. **28/1 son cümle ve 28/4 açık**: 2577-p2 #1, #2. |
| md 29, 30, 31/1 | Ş, K | 3 | sorulmaz |
| md 32–37 yetki | M | 10 | tükendi |
| md 38–42 bağlantı | Ş, M | 5 | tükendi |
| md 43/1-b, 44/1 | M, K | 2 | tükendi |
| md 45/1 otuz gün; 45/2 ilk cümle, 45/3-a, 45/7, 45/8 | S, Ş | 2 | Sorulmaz. **45/4 ve 45/5 açık**: 2577-p2 #3, #4. |
| md 48/2, 48/6 | S, Sn | 2 (maddesiz; çakışma dosyalarından) | sorulmaz; ayrıca "yönünden" iptal |
| md 50/5 ısrarın incelenmesi | M, V | 1 | Sorulmaz. 49/4 ile ayırt etme açık (yedek). |
| md 51, 52/2–5, 53/1–3 | Ş, S, M | 7 | tükendi |
| md 56, 57, 61, 62 | M, Ş | 6 | tükendi |

**Görülen dosyalarda hiç ölçülmemiş maddeler:** 1, 4, 12, 13, 20/C, 21, 22, 23, 25, 39, 40, 42, 46, 48 (etiketli soru yok), 49, 55, 58, 59, 60, Ek 1, Ek 2.

**2575:** md 1–2 (PAEM), 3, 5 (PAEM), 8 (kaymakamlık), 9 (PAEM), 10 (×2), 13 (×3), 15, 16, 17, 18 (+ 40/3 ve 40/4 doğru önerme), 19/A, 21, 22, 24 (öncüllü + maddesiz bir soru + [190]), 24/2 (5393 adıyla ×3), 40 (×2), 41, 42, 45, 48, 52/A, 86, 87.

**2576:** md 3/4 (atama mercii; madde etiketsiz, çünkü bankada md 3 gövdesi yok), 3/A, 3/B (×2), 3/C/4, 5, 6, 10, 14.

**Maddesiz İdare Hukuku sorularından görülen örnek** (öbür kanunların çakışma dosyalarına düşenler): ilk incelemede ilk sıra; harcın eksik yatırılması; süresi geçtikten sonra yapılan temyiz; temyiz dilekçesindeki eksikliğin tamamlatılma süresi; Danıştayın imtiyaz sözleşmesi görüşüne karşı açılan dava; Danıştayın ilk derece görevi (düzenleyici kurul yönetmeliği); geçici zarar verici eylemde dava türü ve fiilî yol (⚑). Bu örnek, maddesiz 446 sorunun md 6, 14, 15, 48 ve 2575 md 24'ü ayrıca ölçtüğünü gösterir; md 12 ve 13 için aynı ihtimal güçlüdür.

## §3 Değer tablosu (yalnız aday hükümler)

### 2577

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 7/3 | O | S, A | | | boş | sürenin başlangıcı için üç ayrı kural var (7/2, 7/3, 7/4); sayı tahmin edilmez | **p1 #4** |
| 7/4 ikinci cümle | Y | A, Sn | ◆ kısmen | evet | boş (son cümle yanlış şıkta) | "süre geçti, düzenleyici işlem artık dava edilemez" sezgisi yanlışa götürür (lehte); en kapsamlı şık kestirmesi | **p1 #3** |
| 8/2 | O | Sn | | evet | boş | "tatil süreyi uzatır" sezgisi yarı doğru | yedek |
| 9/2 | O | İ | | evet | boş | kural iki süreyi birlikte bilmeyi ister; kök uzar | yedek |
| 10/2 son cümle | O | S, Ş | | evet | boş | "altmış gün" kanunun varsayılan süresi ✱ | yedek |
| **12** | Y | A, S | ◆ kısmen | evet | boş | "iptal kararı kesinleşince" sezgisi yanlışa götürür (lehte) | **p1 #1** |
| **13/1** | Y | S, Ş | ◆ | evet | boş (maddesizde olabilir) | iki süre de bilinen değerler; bileşik şıkla kurulursa ızgara kuralı | **p1 #2** |
| 13/2 | O | İ | | evet | boş | "önce idareye başvur" kuralının istisnası; sezgi yanlışa götürür (lehte) | p1 #2'nin ikinci açısı; ayrı yuva değil |
| 14/4 (on beş gün) | D | S | | | 20/A sorusunda yanlış şık olarak | sayı | yazılmaz |
| 14/6 | O | Sn | | evet | boş | "ilk inceleme geçildiyse artık bakılmaz" sezgisi yanlış (lehte); tek başına iki seçenekli | yedek |
| **15/5** | Y | Sn | | evet | boş | "dilekçe yine reddedilir" sezgisi yanlışa götürür (lehte) | **p1 #5** |
| 17/2 | O | A | | | boş | ilk derecede istem yeter, kanun yolunda yetmez | yedek |
| **18/3 ikinci cümle** | O/Y | Sn | | evet | boş | hukuk yargılaması sezgisi yanlışa götürür (lehte) | **p1 #6** |
| 20/3 ikinci cümle | O | Sn | | | boş | tek başına sağduyu | yazılmaz |
| **20/A fıkra 1** | O/Y | K, İ | | | boş | liste; hariç tutulanlar güçlü çeldirici | **p2 #6** |
| 20/C | D | — | | | boş | askerî hizmet | yazılmaz |
| 22/2 | D | Sn | | | boş | müzakere tekniği | yazılmaz |
| 24 son cümle | O | S, A | | | boş | 27/9 ve md 19 ile aynı birim ✱ | yedek |
| 26/2 | O | Sn | | evet | boş | "yalnız öleni ilgilendiren dava"nın hangisi olduğu ⚑ | yedek (kök soyut kalırsa) |
| 27/7 merci | O | M | | evet | boş | "bölge idare mahkemesi" varsayılanı; 2576 md 3/A ve 3/D sorusu yarısını veriyor | yedek (yalnız Danıştay dairesi kolu) |
| **28/1 son cümle** | Y | İ, A | ◆◆ | evet | boş | genel kural (bankada ölçülmüş) güçlü çeldirici | **p2 #1** (kayıtlı) |
| **28/4** (28/3 ile) | Y | M | ◆ | evet | boş | "ancak idare aleyhine" kalıbı 4483 Ek 1 sorusunda doğru önerme; Anayasa md 129/5 bilgisi doğruya yaklaştırır | **p2 #2** |
| 28/2, 28/6 | D | — | | | boş | ödeme tekniği, faiz | yazılmaz |
| **45/4** | Y | A, Sn | | evet | boş | "üst mahkeme bozar ve geri gönderir" sezgisi yanlışa götürür (lehte) | **p2 #3** |
| **45/5** (YENİ) | O | K, İ | | evet | boş | liste yeni; ezber | **p2 #4** |
| 45/6, 45/2 | — | — | | | — | "yönünden" iptal | **şüpheli: yazılmaz** |
| 46/1 (a, d–n) | O | K | ◆ (d, f) | | boş | 46/2 ile birlikte "temyiz edilemez" yargısı iki okumalı | yazılmaz |
| 46/2 (YENİ) | O/D | İ | | | boş | iç atıflı, TL'ye bağlı bent var | yazılmaz |
| 48/3 son iki cümle | O | Sn | | evet | boş | kavram adı ("katılma yoluyla temyiz") ⚑ | yedek |
| 48/6, 48/7 | — | — | | | maddesizde | "yönünden" iptal | **şüpheli: yazılmaz** |
| **49/1-a ikinci cümle** | O/Y | Sn, A | | evet | boş | "gerekçe yanlışsa bozulur" sezgisi yanlışa götürür (lehte) | **p2 #5** |
| 49/2 | O | K | | | 53 sorusunda yabancı öğe olarak (a bendi) | ayna sorusu olur | yazılmaz |
| 49/4 (↔ 50/3) | O | A | | | 50/5 ölçülmüş | zor; tek sözcüğe ("ısrar hariç") dayanır | yedek |
| 58 | O | M | | | boş | "davaya bakan mahkeme" sağduyusu | yazılmaz |
| Ek 2 | O/D | S, M | | | boş | nadir usul | yazılmaz |

### 2575

| md | Değer | Açı | Bankada | Karar |
|---|---|---|---|---|
| 1, 2, 3, 5, 9 | Y | K, M | dolu (PAEM) | sorulmaz |
| 4 | D | K | boş | teminat; ezber cümle: yazılmaz |
| 13/2 (heyet, salt çoğunluk, gizlilik) | O | S | kısmen (öncüllü) | sorulmaz |
| 23/a ikinci cümle | O | K | boş | ilk cümlesi eski lafız: **şüpheli, yazılmaz** |
| 24/1-e | O | M | md 24 üç kez ölçülmüş; bu bent değil | **tek yedek** |
| 24/1-d, 24/1-f | D | M | boş | yazılmaz |
| 25, 38 | — | — | boş | eski lafız: **şüpheli, yazılmaz** |
| 27 | D | K | boş | iş bölümü | yazılmaz |
| 39 | D | K | boş | usul ayrıntısı | yazılmaz |
| 40/4 | O | K | doğru önerme olarak ölçülmüş | sorulmaz |
| 42/k | O | M | 4483 tarafında ölçülmüş | sorulmaz |
| 6–12, 14, 19–22, 46–98, Ek ve Geçici | D | — | çoğu boş | teşkilat, kadro, disiplin, geçici: yazılmaz |

### 2576

| md | Değer | Açı | Bankada | Karar |
|---|---|---|---|---|
| 1 | O | K | boş | tek sözcük ("genel görevli"); iki seçenekli: yalnız çeldirici kaynağı |
| 2 | D | M | boş | "Gümrük ve Tekel Bakanlığı", "Maliye Bakanlığı" eski adlar: **şüpheli, yazılmaz** |
| 3 | O | K | 3/4 ölçülmüş | **banka metni kayıp: yuva açılmaz** |
| 3/C/4-c, 3/C/5 | O/D | M, S | 3/C/4-a ölçülmüş | yedek |
| 3/D/2, 3/F | D | S | boş | toplantı sayıları: yazılmaz |
| 4 | D | S | boş | yazılmaz |
| **7/1 b–f** (YENİ) | O/Y | K, İ | ◆ (c, d) | boş | **p1 #1** |
| 7/1-a, 7/2, Ek 1 | — | — | boş | TL: yazılmaz |

## §6 Kaçınılacaklar (BAĞLAYICI)

- **TL:** 2577 md 17/1, 45/1 ikinci cümle, 46/1-b, 46/2-e, Ek 1; 2576 md 7/1-a, 7/2, Ek 1. Hiçbir tutar, eşik ya da "parasal sınır" kuralı; doğru şıkta, çeldiricide, vakada ve açıklamada. Vaka dava değerini anmaz.
- **"Yönünden" iptal edilen hükümler:** 2577 md 45/2 birinci cümle, 45/6 birinci cümle, 48/7 (ve onun atıf yaptığı 48/6). Bu hükümler ne doğru şık ne doğru önerme olur. "Bölge idare mahkemesinin temyize kapalı kararları kesindir" ve "istinaf, temyizin şekil ve usullerine tabidir" cümleleri yeni soruda yer almaz.
- **İptal edilmiş cümleler:** md 28/1'deki "(…)" boşlukları (AYM 2013/90, 2015/109), md 27/4 son cümle (AYM 2022/70). İçerikleri anılmaz.
- **md 28/1 son cümle (7588) özel kaydı:** hüküm yürürlükte ve metin doğrulandı; ama (a) dört aylık bir metindir, (b) aynı fıkraya 2014'te eklenen benzer cümleler AYM'ce iki kez iptal edilmiştir, yani eskimeye açıktır, (c) kapsamı uzun bir sayımdır. Yuva yalnız kullanıcı onayıyla ve yalnız lafızdaki unsurlarla yazılır: personel grubu, ayrılma gerekçesi ve "göreve iade sonucunu doğuran karar". Kararın yürütmenin durdurulması kararı olup olmadığı, "nihai karar"ın hangi aşama olduğu, güvenlik soruşturması kolunun ayrıntısı ve 375 sayılı KHK Geçici 35 soruya girmez.
- **Bankada ölçülmüş değerler** (§2). Özellikle: altmış ve otuz gün (md 7/1); otuz gün ve dört ay (10/2); durma (11); ilk inceleme sırası ve kararları (14/3, 15/1); cevap süresi otuz gün (16/3); duruşma davetiyesi otuz gün, karar on beş gün (17/5, 19); yürütmenin durdurulmasının iki şartı, itiraz süresi yedi gün (27); idarenin otuz günü (28/1); istinaf süresi (45/1); ısrarın incelendiği kurul (50/5); yargılamanın yenilenmesi süreleri (53/3). Bu değerler yeni soruda **doğru şık olmaz**; çeldirici olabilir, ama açıklama onları değeriyle yazmaz.
- **Dolu kümeler:** yetki (md 32–37), bağlantı (38–42), görev ve yetki uyuşmazlığı (43–44), kanun yararına temyiz (51), yargılamanın yenilenmesi (53), çekinme ve ret (56–57), çalışmaya ara verme ve nöbetçi mahkeme (61–62), 20/A fıkra 2 ve 20/B süreleri.
- **Öğretiye kayan (⚑):**
  - iptal davasında ehliyet ve menfaat, "kesin ve yürütülmesi gereken işlem"in ne olduğu, idari işlemin unsurları ve sakatlık türleri;
  - tam yargı davasında sorumluluk esasları (hizmet kusuru, kusursuz sorumluluk), fiilî yol, el atma;
  - zımni ret ile zımni kabul ayrımı, "idari merci tecavüzü"nün kapsamı, hangi başvurunun zorunlu olduğu;
  - md 10 ile md 11 başvurusunun hangi işlemde kullanılacağı, md 11'e ikinci kez başvurulup başvurulamayacağı;
  - md 12'de iptal kararı kanun yoluna götürülürse sürenin hangi tebliğden başlayacağı tartışması (yuva bu yüzden "kanun yoluna başvurulmamıştır" kaydıyla kurulur);
  - iptal kararının geriye yürümesi, kararın uygulanmamasının hizmet kusuru ya da kişisel kusur sayılması;
  - "uygulanmakla etkisi tükenecek işlem" örnekleri (27/2'de sayılanlar dışında).
- **İki okumalı ya da kanun içi çelişkili:**
  - 27/7'deki "bölge idare mahkemesi kararlarına karşı en yakın bölge idare mahkemesine" ile 52/4 ("temyiz ve istinaf incelemesi sırasında … kararlar kesindir");
  - 46/1 listesi ile 46/2: bir davanın "temyize kapalı" olduğu artık yalnız 46/1'den söylenemez;
  - 45/5'te (f) ve (g) hâllerinde bölge idare mahkemesinin iki seçeneği (gönderme ya da eksikliği giderme): "ne yapar" diye sorulursa doğru cevap seçimlidir;
  - 2575 md 23/a, 25, 38 ile 2577 md 45–50;
  - 2575 md 13/1 ile Geçici 27/13 (daire sayısı).
- **Eskimeye açık:** md 28/1 son cümle (yukarıda); 45/5 ve 46/2 (2024, 2025 ve 2026'da üst üste değişen küme); 2576 md 7/1 (dört aylık); HSK'nın iş bölümü kararlarına dayanan her şey.
- **Sağduyuyla çözülen:** md 1/2 (yazılı yargılama), 4 (dilekçenin verileceği yerler tek tek), 20/3 ikinci cümle, 21, 25, 58/1, 60; "duruşmayı kim yönetir"; "kararı kim imzalar".
- **İki seçenekli:** 14/6 (uygulanır / uygulanmaz), 17/4 (kendiliğinden duruşma), 52/2 (teminat), 2576 md 1 (genel / özel görevli).
- **Biçim:** öncüllü süre sorusu (md 53 sorusunun kopyası); "… ile ilgili hangisi yanlıştır" kalıbında beş bağımsız önerme (bankada 29 olumsuz kök var; yeni partilerde en çok bir); madde numarası veren kök; ızgara dışı tek bileşik şık.
- **Ayna:** md 49/2 "bozma sebebi değildir" (bankadaki md 53 sorusunun tersidir); 45/3-b ile 49/1-a'yı aynı partide iki ayrı soru yapmak.
- **Eski metin:** "altmış gün içinde cevap verilmezse", "altı ay", "kararın düzeltilmesi", "itiraz" (bölge idare mahkemesine eski başvuru yolu), "askerî yargı yerleri", "Askerî Yüksek İdare Mahkemesi", "Bakanlar Kurulu kararı", "tüzük tasarılarını incelemek" (2575 md 23, 42, 46'nın mülga bentleri). Çeldirici olarak da "altmış gün içinde cevap" dışında kullanılmaz.

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır. Her yuva, üretimden önce `benzer-ara` ile bankanın tamamına (maddesiz 446 soru dahil) karşı sınanır; benzeri çıkan yuva düşer, yerine yedek yazmak zorunlu değildir. Yuva satırlarında doğru cevap yazılmamıştır; üretici hükmü `mevzuat/2577.txt`'ten okur.

### `2577-p1` dava açma, idari başvuru, ilk inceleme, duruşma (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | md 12 (↔ 7/1, 13/1) | A, S [K→K]. Koşul kökte: ilgili önce iptal davası açmış, dava karara bağlanmış, karara karşı kanun yoluna başvurulmamıştır. Sorulan: tam yargı davası açma süresinin başladığı an. | orta/zor | 7/2-a (işlemin yazılı bildirimi); 13/1 (eylemin öğrenilmesi); "iptal kararının kesinleşmesi" (sezgi; partideki tek metin dışı şık); md 12'nin kendi öbür kolu (işlemin icra tarihi) | İki başlangıç anı aynı cümlede; kök "icradan doğan zarar"ı dışarıda bırakmalı, yoksa iki doğru olur. Kanun yoluna başvurulan hâl ⚑ tartışmalı; köke girmez. | yok (md 7 süre soruları yalnız sayıyı ölçer) |
| 2 | ◆ md 13/1 (ikinci açı: 13/2) | S, Ş. Tercih edilen: kısa vaka (bir idari eylemden zarar gören kişi; kolluk aracı ya da kolluk eylemi olabilir, unvanlı, adsız). Sorulan: dava açmadan önce yapılması gereken ve bunun süresi. İki süre birlikte ölçülecekse bileşik şık ızgara kuralına uyar. İkinci açı (yalnız biri yazılır): dava önce adli yargıda açılıp görev yönünden reddedilmişse idareye başvuru şartı. | orta | 7/1 (altmış gün); 10/2 (dört ay); 53/3 (on yıl, bir yıl); 26/3 (bir yıl); 9/1 (otuz gün) | Çok klasik hüküm: maddesiz bankada bulunma olasılığı en yüksek yuva. İkinci açıda 9/1'in otuz günü de doğrudur; kök "idareye başvuru şartı" diye kilitlenmeli. | md 9 vakası (görev reddi; yalnız süreyi ölçer) |
| 3 | md 7/4 ikinci cümle (↔ 7/4 ilk cümle) | A, Sn [K→K]. Koşul kökte: ilanı gereken bir düzenleyici işlemin ilanından itibaren dava açma süresi geçmiş, sonra bu işleme dayanan bir işlem ilgiliye uygulanmıştır. Sorulan: ilgilinin dava konusu yapabileceği işlem ya da işlemler. | orta/zor | "yalnız uygulama işlemi" (sezgi; 7/4 ilk cümlenin aşırı okuması); "yalnız düzenleyici işlem"; "önce düzenleyici işlemin iptali gerekir" (7/4 son cümlenin tersi); md 11 (üst makama başvuru zorunlu) | Doğru cevap seçimli ve en kapsamlı şıktır. Çözüm: kök "düzenleyici işlem aleyhine dava açılabilir mi" yönünü sabitler, şıklar bu tek konumda ayrışır. Kör çözümde "hepsi" kestirmesiyle bulunuyorsa RED. Son cümle bankada yanlış şıkta doğru hüküm olarak geçiyor; köke ve doğru şıkka girmez. | md 2 vaka sorusunun B şıkkı |
| 4 | md 7/3 (↔ 7/4, 8/1, 8/3) | S, A. Doğrudan: adresi belli olmayana ilan yoluyla bildirim yapılan hâlde dava açma süresinin işlemeye başladığı an. Tek konumlu sayı sorusu kurulursa kök "son ilan tarihini izleyen günden itibaren kaç gün sonra" der. | orta | 7/4 ve 8/1 (ilanı izleyen gün: sıfır gün kolu); 8/3 (yedi gün); 9/1 (otuz gün); 7/1 (altmış gün) | "Özel kanununda aksine hüküm bulunmadıkça" kaydı kökte durmalı. Sayı sorusu olarak kolaydır; "hangi an" biçimi tercih edilir. | md 8 sorusu (yedi gün) |
| 5 | md 15/5 (↔ 15/1-d, 6/4, 26/3) | Sn [K→K]. Koşul kökte: dilekçe 3. maddeye uygun olmadığı için reddedilmiş, yeniden verilen dilekçede aynı yanlışlık yapılmıştır. Sorulan: verilecek karar. | orta | 15/1-d (dilekçenin yeniden reddi: en güçlü); 6/4 (davanın açılmamış sayılması); 6/5 ve 26/3 (dosyanın işlemden kaldırılması); 26/2 (dilekçenin iptali) | Beş şıkkın beşi de kanunda geçen karar türüdür; uydurma şık gerekmez. Kökte "aynı yanlışlık" sözü doğru şıkkı çağrıştırmaz. | 2021 hâkimlik vakası (kimlik numarası; ilk ret) |
| 6 | md 18/3 ikinci cümle | Sn [K→K]. Koşul kökte: duruşma günü taraflardan hiçbiri gelmemiştir. Sorulan: yapılacak işlem. | orta | 26/3 (dosyanın işlemden kaldırılması: hukuk yargılaması sezgisi); 6/4 (davanın açılmamış sayılması); 17/5 (yeni duruşma günü, davetiye); 18/3'ün öbür kolu (gelen tarafın dinlenmesi) | "Duruşmasız karar" ile "evrak üzerinde inceleme" ikiz şık olur; yalnız biri yazılır. md 1/2 (yazılı yargılama) bilgisi doğruya yaklaştırır; kabul edilebilir. | İçişleri GYS md 18 sorusu (18/1, 18/2, 18/4) |

**Yedek (sırayla):**
- 9/2: görevsizlik kararının kesinleşmesinden sonra otuz gün geçmiş, ama idari dava açma süresi dolmamış. Kök iki süreyi vakayla vermek zorunda; uzar.
- 10/2 son cümle: dava açılmamış ya da süreden reddedilmiş, sonra idare cevap vermiş. Doğru değer kanunun varsayılan süresidir ✱; ancak "hangi hâllerde yeni süre doğar" açısıyla yazılabilir.
- 8/2: sürenin son gününün tatile rastlaması. 8/3 (bankada) ile ayırt etme; sağduyuya yakın.
- 17/2: kanun yolu incelemesinde duruşma neye bağlıdır (↔ 17/1).
- 26/2: yalnız öleni ilgilendiren dava; kök soyut kalır, dava türü örneklenmez.

**Dışarıda:** md 1–6, 7/1–2, 8/3, 9/1, 10/1, 10/2 ilk altı cümle, 11, 14, 15/1–4, 16, 17/1, 17/3–5, 18/1–2, 18/4–5, 19, 20, 20/B, 20/C, 21–25, 26/1, 26/3–4.

### `2577-p2` kararların uygulanması, ivedi usul, istinaf ve temyiz (tavan 6; önerilen 5–6)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ md 28/1 son cümle (YENİ; ↔ 28/1 ilk iki cümle) | İ, A [K→K]. Koşul kökte: Emniyet teşkilatında görevli bir personel, cümlede sayılan gerekçelerden biriyle meslekten çıkarılmış, açtığı davada göreve iade sonucunu doğuran karar verilmiştir. Sorulan: bu karar uyarınca tesis edilecek işlemin yerine getirilme zamanı. | orta/zor | 28/1 ilk cümle (gecikmeksizin); 28/1 ikinci cümle (tebliğden itibaren süre: bankada ölçülmüş genel kural, en güçlü çeldirici); 52/1 (kanun yoluna başvuru yürütmeyi durdurmaz); 27/7 (itirazın sonuçlanması) | §6'daki özel kayıt: **kullanıcı onayı olmadan yazılmaz.** Kök gerekçeyi kanundaki sözlerle verir; "FETÖ", "ihraç", "OHAL" gibi metin dışı ad yazılmaz. Personel grubu ve gerekçe birlikte kökte olmalı; biri eksikse genel kural da doğru olur. Açıklama genel kuralın süresini değeriyle yazmaz. | md 28 süre sorusu |
| 2 | ◆ md 28/4 (28/3 ile) | M [K→K]. Koşul kökte: mahkeme kararı süresi içinde kamu görevlisince yerine getirilmemiştir. Sorulan: tazminat davasının kime karşı açılabileceği. | orta | "idare veya kararı yerine getirmeyen görevli" (6526 öncesi düzenin kalıbı; en güçlü); "yalnız görevli"; "önce görevli, tahsil edilemezse idare"; "idare ve görevli birlikte, müteselsilen" | Anayasa md 129/5 bilgisi ve 4483 Ek 1 sorusundaki kalıp doğruya yaklaştırır: kör çözümde bu yolla bulunuyorsa RED. Davanın görüldüğü yer (28/3) ayrı konum yapılmaz; rücu ⚑ yazılmaz. | 4483 Ek 1 sorusu (başka kanun) |
| 3 | md 45/4 (↔ 45/5, 49/2) | A, Sn [K→K]. Koşul kökte: bölge idare mahkemesi, ilk derece mahkemesinin **esasa ilişkin** kararını hukuka uygun bulmamıştır; 45/5'te sayılan hâller yoktur. Sorulan: vereceği karar. | orta/zor | 45/5 (kaldırma ve dosyayı kararı veren mahkemeye gönderme); 49/2 (bozma); 49/1-b (düzelterek onama); 50/2 (kararı veren merciin yeniden karar vermesi) | Kök 45/5 hâllerini dışlamazsa iki doğru olur. "Kaldırır" sözcüğü iki şıkta geçmeli (ızgara). İçişleri GYS sorusundaki önerme (45/3-a) köke girmez. | İçişleri GYS md 45 sorusu |
| 4 | md 45/5 (YENİ; son iki cümle) | K, İ. Sorulan: bölge idare mahkemesinin dosyayı geri göndermeksizin eksikliği kendisi gidererek karar verebildiği hâl. Şıklar 45/5'in bentlerinden kurulur (aynı karar uzayı). | zor | 45/5'in öbür bentleri: görevsiz ya da yetkisiz mahkeme, reddedilmiş hâkim, yanlış hasım, talep hakkında karar verilmemesi, dilekçenin reddi gerekirken esasa girilmesi | Doğru hâl iki tanedir ((f) ve (g)); şıklarda yalnız biri yer alır. "Ne yapar" diye sorulmaz (seçimli cevap). Yeni metin: mevzuat gözcüsü bent harflerini resmî metinden doğrular. #3 ile aynı şık takımını taşımaz. | yok |
| 5 | md 49/1-a ikinci cümle (↔ 49/1-b, 49/2-b) | Sn, A [K→K]. Koşul kökte: Danıştay, temyiz edilen kararın sonucunu hukuka uygun bulmuş, gösterilen gerekçeyi doğru bulmamıştır. Sorulan: vereceği karar. | orta | 49/2-b (bozma); 49/1-b (düzelterek onama); 49/3 (kısmen onama, kısmen bozma); 45/4 türü (kaldırıp esas hakkında yeniden karar) | "Onar" üç şıkta geçecek; fark nitelemede. 45/3-b aynı kuralın istinaftaki eşidir: açıklamada anılmaz, #3'ün şıklarına da girmez. | yok |
| 6 | md 20/A fıkra 1 | K, İ. Olumsuz kök (partinin tek olumsuz kökü): ivedi yargılama usulünün uygulandığı uyuşmazlıklardan biri DEĞİLDİR. Yanlış öğe, fıkranın kendi "hariç" kayıtlarından alınır. | orta | Doğru önermeler (a)–(f) bentleri; yanlış öğe (a) ya da (e) bendinde hariç tutulan işlem | Liste ezberi; değer O. Yanlış öğe metin dışından ("kamulaştırma", "imar planı") alınırsa soru sağduyuya döner. 20/A fıkra 2'deki süreler (bankada) şıkka ve açıklamaya girmez. | İçişleri GYS 20/A soruları (fıkra 2) |

**Yedek (sırayla):**
- md 24 son cümle (7331): kararların yazılıp imzalanma süresi. Çeldiriciler 27/9, 19 ve 45/6'dan; tek birim, artan sıra. Kolay; partide süre sorusu yoksa yazılır.
- 27/7 merci: yalnız Danıştay dava dairesinin ilk derecede verdiği karar kolu. Bölge idare mahkemesi kolu iki okumalı (§6), idare mahkemesi kolu varsayılan.
- 49/4 ↔ 50/3: bozma kararına karşı ısrar edebilen merci. Bankadaki md 50 vakasıyla şık teması ortak; birlikte benzer çıkarsa düşer.
- 48/3 son iki cümle: süresinde temyiz etmeyen tarafın cevap dilekçesinde temyiz istemi. Kavram adı yazılmaz.

**Dışarıda:** md 20/A fıkra 2, 27 (merci dışında), 28/1 ilk iki cümle, 28/2, 28/5–6, 29–44, 45/1–3, 45/6–8, 46, 48/1–2, 48/4–7, 49/2–3, 49/5, 50, 51–65, Ek 1–3, Geçici 1–11.

**Parti arası temas.** p1 #5 ve #6'nın çeldiricileri (davanın açılmamış sayılması, dosyanın işlemden kaldırılması) ortaktır; iki soruda doğru şık aynı karar türü değildir, ama şık takımı birebir aynı kurulmaz. p2 #3, #4 ve #5 aynı karar ailesindendir; üçü birlikte yazılırsa bir tanesi olumsuz ya da öncüllü kök almaz, hepsi koşul → kural kalır ve şık takımları farklılaşır.

### `2575-p1` (tavan 1; önerilen 0: BOŞ PARTİ)

Sınav değeri taşıyan görev ve yapı hükümleri ölçülmüş; kalanı teşkilat, kadro, disiplin ve geçici maddedir. Görev maddelerinin üçü (md 23/a, 25, 38) 2577'nin istinaf düzeniyle lafzen çelişir. Parti boş önerilir.

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk |
|---|---|---|---|---|---|
| yedek | md 24/1-e (↔ 2577 md 32, 44) | M [K→K]. Koşul kökte: dava konusu iş birden çok idare mahkemesinin yetki alanına girmektedir. Sorulan: davanın ilk derecede görüleceği yer. | orta | 2577 md 44 (merci tayini: bölge idare mahkemesi ya da Danıştayın belirlediği mahkeme); md 32 (işlemi yapan merciin bulunduğu yer); md 36/c (davacının ikametgâhı) | md 24 görülen bankada üç kez ölçülmüş (öncüllü, maddesiz, [190]); dördüncü soru "dolu madde" kuralına takılır. Yalnız orkestratör 2575'ten soru isterse yazılır. |

### `2576-p1` (tavan 1; önerilen 1)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ md 7/1, (b)–(f) bentleri (YENİ, 7589) | K, İ. Sorulan: idare mahkemesinde tek hâkimle çözümlenen dava. Tercih edilen kök: kamu görevlileri hakkındaki işlemlerden hangisine karşı açılan dava tek hâkimle çözümlenir (şıklar aynı aileden işlemler). | orta | 2577 md 27/2 üçüncü cümledeki işlemler (atama, naklen atama, görev ve unvan değişikliği); 7/1-b ve 7/1-e'nin "hariç" kayıtları (uzaklaştırma ya da ilişik kesme sonucunu doğuran öğrenci disiplin cezası; mesleki faaliyeti engelleyen meslek kuruluşu cezası); fıkranın başındaki "düzenleyici işlemlere karşı açılanlar hariç" kaydı | Disiplin cezası kolu seçilirse "en hafif ceza" sezgisi cevabı verir; bu kol yazılmaz ya da çeldiriciler aynı ağırlıkta görünen işlemlerden seçilir. (a) bendi TL: şıkka girmez. Dört aylık metin: mevzuat gözcüsü bentleri resmî metinden doğrular. 7589'un bu madde için bir geçiş hükmü taşıyıp taşımadığı doğrulanamadı (§Şüpheli). | yok |

**Yedek:** md 3/C/4-c ve 3/C/5: bölge idare mahkemesi dairelerinin kesin kararları arasındaki aykırılığın giderilmesini kim, kimden ister ve kim karara bağlar. Değer düşük; yalnız 2576'dan ikinci soru istenirse.

**Dışarıda:** md 1, 2, 3 (banka metni kayıp), 3/A, 3/B, 3/C/1–4-a, 3/D–3/I, 4–6, 7/1-a, 7/2–3, 10–17, Ek 1, Geçici 1–21.

## §8 Kanuna özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** Her yuva için `2577-mevcut-sorular.txt`'te maddeyi ve hükmün anahtar sözcüğünü ara; ardından `benzer-ara` çıktısını oku. Maddesiz İdare Hukuku sorusu aynı kuralı ölçüyorsa yuva boş kalır.
2. **Yalnız lafız.** Dayanak `mevzuat/2577.txt`, `2576.txt` madde metnidir. Öğreti terimi (zımni ret, idari merci tecavüzü, katılma yoluyla temyiz, ıslah, menfaat ihlali, fiilî yol) kökte ve doğru şıkta kullanılmaz; kanunun kendi sözleri kullanılır ("istek reddedilmiş sayılır", "dilekçelerin görevli idare merciine tevdii").
3. **TL yok.** Vaka dava değerini, "parasal sınır"ı, tek hâkim ya da kurul ayrımının tutarını anmaz.
4. **Kök.** "2577 sayılı Kanun'a göre," ile açılır (2576-p1'de "2576 sayılı Kanun'a göre,"); madde numarası yazılmaz. Koşul → kural sorusunda koşul kökte, tek cümle; vaka en çok parti başına bir tane (p1 #2), 1–2 cümle, unvanlı.
5. **Karar türü şıkları.** p1 #5, p1 #6 ve p2 #3–#5'te şıkların hepsi kanunda adı geçen karar türü olur; uydurma karar türü ("davanın ertelenmesi", "dosyanın askıya alınması") yazılmaz.
6. **Seçimli hüküm.** 7/4 ve 45/5 gibi "… yapabileceği gibi … de yapabilir" hükümlerinde doğru şık en kapsamlı şık olmaz; kök tek ucu sabitler.
7. **Süre şıkları.** Tek birim, artan sıra; en az iki çeldirici aynı kanunda aynı birimle geçen gerçek değer (yedi, on beş, otuz, altmış gün; dört ay; bir, beş, on yıl). Bankada doğru şık olmuş değer yeni soruda doğru şık olmaz (§6).
8. **Yeni metin (28/1 son cümle, 45/5, 2576 md 7/1).** Kök "2026'da yapılan değişiklikle" demez; yürürlük tarihi sorulmaz. Eski metin çeldirici olmaz (45/5'in eski iki hâli bugünkü listede de var: iki doğru çıkar).
9. **Kolluk bağlamı.** p1 #2 ve p2 #1'de olgu kolluktan seçilebilir; ama PVSK, 3201, 7068 ya da 682 sayılı KHK'dan gelen bir kural köke ve şıklara girmez (disiplin cezasına itiraz, zor kullanmada sorumluluk, meslekten çıkarma mercii).
10. **Açıklama.** Tek hükme dayanır; bankadaki değerleri (altmış gün, otuz gün, dört ay, yedi gün) yazmaz. "Karıştırılan komşu hüküm" yalnız varlığıyla anılır. AYM kararı, içtihat ve gerekçe anılmaz.
11. **Olumsuz kök** iki 2577 partisinde toplam bir (p2 #6). "Hangisi doğrudur" kökü yok.
12. **Doğru şık harfi.** Bankada C ve B ağırlıklı; yeni sorularda A ve E'ye de düşsün.

### Gözcü kontrol listesi
1. Soru §6'daki listeye değiyor mu: TL, "yönünden" iptal edilen üç hüküm (45/2, 45/6, 48/7), bankada ölçülmüş değer doğru şıkta, öğreti terimi?
2. Kör çözüm: "altmış gün", "otuz gün", "bölge idare mahkemesi", "ancak idare aleyhine", "en hafif ceza", "en kapsamlı şık" varsayılanlarıyla bulunan soru var mı?
3. Koşul → kural sorularında kök, komşu kuralı dışlıyor mu (p1 #1: icra kolu; p1 #2: 9/1; p2 #1: personel grubu ve gerekçe; p2 #3: 45/5 hâlleri)? Dışlamıyorsa iki doğru.
4. Şık takımında uydurma karar türü, ters çift ya da iç içe merci var mı?
5. Mevzuat gözcüsü: 28/1 son cümle (7588, 11/7/2026), 45/3, 45/5, 46/2 (7589, 31/7/2026) ve 2576 md 7/1 için sorunun her unsuru güncel resmî metinde geçiyor mu; kök iptal edilmiş cümlelere yaslanıyor mu?
6. Kalite gözcüsü `-benzer.txt`'te ayrıca şunlara bakar: maddesiz İdare Hukuku soruları (dava türleri, dava açma süreleri, idareye başvuru, tam yargı), Anayasa md 125 ve 129 soruları, 4483 Ek 1, 657 md 135–136 (disiplin cezalarına karşı yargı yolu), 5393 md 26, 44–47 (Danıştay kararı).
7. p2 #3–#5 birlikte yazıldıysa: üç sorunun doğru şıkları birbirinin çeldiricisi olarak öbür sorularda kelimesi kelimesine geçiyor mu (partiyi çözen aday eleme yapar)?

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni**
1. **2576 md 3'ün gövdesi yok.** `mevzuat/2576.txt` md 3'te dört fıkranın yerinde "1 Bu maddenin 18/6/2014 tarihli ve 6545 sayılı Kanunla değiştirilmeden önceki metni aşağıdaki şekildedir. “Bölge İdare Mahkemelerinin oluşumu:" satırı duruyor (dipnot artığı). Resmî metin: (1) oluşum: başkanlık, başkanlar kurulu, daireler, adalet komisyonu, müdürlükler; (2) biri idare, biri vergi olmak üzere en az iki daire; (3) dairelerde bir başkan ile yeteri kadar üye; (4) atama. Bankadaki "atama mercii" sorusu bu yüzden madde etiketsiz kalmış. Madde metni, özeti ve kartı varsa düzeltilmeli.
2. **2576 md 17** sonuna "işlenemeyen geçici madde" metni yapışmış; **Geçici 21**'in başlığı dipnot artığı ("sosyal haklarının Danıştay bütçesinden ödenmesine devam olunur.”").
3. **2575 md 95/A** (Bilgi İşlem Merkezi Müdürlüğü) bankada yok. md 48 başlığında "(…)38", md 98 sonunda "(Ek cetvel: …)" artığı var.
4. **2577 metni resmî metinle aynı**; eksikler biçimsel (madde başlıkları, bölüm adları; md 7, 26 ve Ek 1'de satır kırılmaları).
5. **Dipnot kaybı, 2577:** md 45/2 birinci cümle ve md 48/7 (AYM 2022/93), md 45/6 birinci cümle (AYM 2025/83) "yönünden" iptal edilmiştir; banka metninde iz yok. Bu hükümleri kesin kural gibi anlatan madde özeti, konu özeti, kart ya da soru varsa yeniden bakılmalı. Bankadaki İçişleri GYS sorusu "İstinaf, temyizin şekil ve usullerine tabidir" cümlesini doğru önerme olarak taşıyor; kanun lafzına göre hâlâ doğru, işlem önerilmez.
6. **2575 md 23/a, 25 ve 38** istinaftan önceki düzeni anlatıyor (idare ve vergi mahkemesi kararlarının temyizi; idare mahkemelerinin ısrar kararları). Resmî metin de böyle; 2577 md 46 ve 50 ile çelişir. Bu maddelere dayalı özet ya da kart varsa "kanun lafzı" notuyla durmalı.
7. **Eski kurum adları resmî metinde duruyor:** "Hâkimler ve Savcılar Yüksek Kurulu" (üç kanunda; banka soruları "Hâkimler ve Savcılar Kurulu" diyor), "Bakanlar Kurulu yürütür" (yürütme maddeleri), "Gümrük ve Tekel Bakanlığı", "Maliye Bakanlığı" (2576 md 2), "Başbakanlığa bildirilir" (2575 Geçici 27/6), "Hukuk Usulü Muhakemeleri Kanunu" (2577 md 31).
8. **Resmî cetvelde 7415 yok**, oysa 2577 md 20/C/1'in son cümlesi "(Ek cümle: 30/6/2022-7415/8 md.)" şerhini taşıyor. Yürürlük tarihi cetvelden doğrulanamadı.
9. **7588 ve 7589'un kendi geçiş hükümleri** (varsa) konsolide metinde görünmüyor: 2577'nin "işlenemeyen hükümler" bölümünde yalnız 3622 ve 4001 var. 45/5, 46/2 ve 2576 md 7/1'in görülmekte olan davalara uygulanıp uygulanmadığı **doğrulanamadı**; soru bu noktaya girmez.
10. **TL tutarları** (2577 md 17/1 "yirmibeşbin", 45/1 "otuz bir bin", 46/1-b "dokuz yüz yirmi bin"; 2576 md 7 "dört yüz seksen altı bin") metindeki hâliyle duruyor; Ek 1 uyarınca her yıl artar. Güncel tutarlar metinde yazmaz.
11. **2575 md 13/1 "on daire"** der; Geçici 27/13 fazla dairelerin kapatılıncaya kadar görev yaptığını söyler. Fiilî daire sayısı metinden çıkmaz.

**Bankadaki sorular**

| Soru (ilk sözcükler) | Bulgu | Öneri |
|---|---|---|
| 2577: İçişleri GYS soruları (md 5, 7, 16, 18, 19, 20/A, 20/B, 27, 45, 52) | **10 soru dört şıklı** | beş şık kuralı gereği kullanıcıya hatırlatma; içerik doğru |
| "2575 sayılı Danıştay Kanunu'na göre Danıştay kaç daireden oluşur?" ve "… dairelerinin oluşumu ile ilgili … hangisi doğrudur?" | md 13/1 lafzına göre doğru; Geçici 27/13 nedeniyle fiilî durumla örtüşmeyebilir | işlem yok; açıklamada "md 13'e göre" kaydı |
| "I. Hâkimler ve Savcılar Kurulunun Cumhuriyet savcısı A aleyhine …" ve aynı sorunun "X / Y" harfli kopyası | mükerrer kayıt (biri md 2 etiketli, biri maddesiz) | biri arşivlenebilir |
| maddesiz: "… dava dilekçesinin mahkeme tarafından incelenmesi sırasında … hangisi ilk sırada incelenir?" (cevap "Yetki") | kanun "görev ve yetki" der; şıklarda "görev" yok, cevap savunulabilir | işlem yok; bilgi |
| 2576: "… bölge idare mahkemesi başkan ve üyeliklerine … atama yapılır?" | madde etiketi yok (banka md 3 gövdesi kayıp) | metin düzeltilince md 3'e bağlanmalı |

Maddesiz 446 sorunun tamamı görülmediği için bu tablo eksiktir.
