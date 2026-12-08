# Mülki ve mahalli idare kanunları: sınav ve kaynak analizi (5442, 5302, 5393)

Doc 39, tur 19, 24 Kas 2026. Kaynaklar:
- `19-ek-anayasa-tck-cmk-idare.md` (analist brifi), `analiz/rapor-5326-kabahatler.md` (biçim), `analiz/rapor-polis-mevzuati.md` §2–§9;
- `mevzuat/5442.txt` (77 madde başlığı), `5302.txt` (78), `5393.txt` (101) ve her birinin `-madde-kapsam.txt`, `-mevcut-sorular.txt` dosyaları (34, 34, 54 soru);
- `analiz/resmi-idare-personel.txt` (408 soru): 5442 başlıklı 28, 5302 başlıklı 13, 5393 başlıklı 24 soru ve "İdare Hukuku" genel başlığı altında bu kanunlara değen sorular;
- komşu taban: `mevzuat/2559-mevcut-sorular.txt`, `3201-mevcut-sorular.txt`; klasördeki 50 `-mevcut-sorular`, çakışma ve diğer konu dosyası yuva anahtar sözcükleriyle tarandı.

**Taranamayan taban.** İdare Hukuku dersinin maddesiz 446 sorusu bu klasörde dökülü değildir. Bu soruların resmî sınav kökenlileri `resmi-idare-personel.txt` üzerinden görüldü; kitap ve deneme kökenlileri görülmedi. Aşağıdaki "boş" hükümleri üretimden önce `benzer-ara` betiğiyle bir kez daha taratmak gerekir (§8).

Resmî metinler mevzuat.gov.tr'den 24 Kas 2026'da indirildi (scratchpad `tur19/mulki-mahalli/indirilen/5442-iframe.html`, `5302-iframe.html`, `5393-iframe.html`), düz metne çevrildi (`betik/duz.py` → `<no>-resmi.txt`) ve banka metniyle bütün gövde üzerinde sözcük sözcük karşılaştırıldı (`betik/karsilastir.py` → `<no>-fark.txt`). Kök, şık, dil ve yapay zekâ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

**İşaretler.** Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **✱** aynı değer başka yerde de geçer. **⚑ metinde yok**: metin dışı bilgi; ne doğru şık ne açıklama dayanağı olur. **[K→K]** koşul → kural sorusuna uygun. **◆** kolluk amirinin doğrudan muhatabı olduğu hüküm. **TL**: değeri para tutarına dayanan hüküm. **NÜF**: değeri nüfus eşiğine dayanan hüküm.

## 0. Özet tablo

| Kanun | Bankada | Resmî korpusta | PAEM / Misyon | Madde etiketsiz | Dürüst yuva | Beklenen KABUL |
|---|---|---|---|---|---|---|
| 5442 | 34 | 28 başlıklı + 6 genel başlıklı ([194], [195], [221], [223], [240], [248]) | PAEM 8: 2 ([221], [223]; ikisi de kanun adı anılmadan) · Misyon 1 ([175]) | 2 | 10 (iki parti) | 6–8 |
| 5302 | 34 | 13 başlıklı ([124] aslında 5018) + [235], [289], [290] | PAEM 0 · Misyon 1 ([123]) | 8 | 2 | 1 |
| 5393 | 54 | 24 başlıklı + [266], [283] | PAEM 0 · Misyon 1 ([155]) | 8 | 5 | 2–3 |

- **PAEM bu üç kanundan yalnız 5442'yi sordu, iki kez, ikisi de 8. dönemde ve kanun adı anmadan.** [221] kaymakamın yetkisi olmayan işi (genel emir çıkarmak: md 9/Ç yalnız valiye tanır), [223] valinin denetleyemeyeceği teşkilatı (md 9/D, md 4 son fıkra) sordu. İkisi de "sayılmamıştır" kalıbında, doğru önermeleri md 31–32'nin cümleleridir. 9. ve 10. dönem İdare Hukuku'nu öğretiden sordu (kamu tüzel kişiliği, idari işlem, kolluk); bu üç kanuna değmedi. Çıkarım: PAEM adayı için 5442'nin değeri **vali ↔ kaymakam yetki farkı** ve **mülki amirin kolluk üzerindeki yetkisi** açısındadır.
- **Öbür sınavlar sayı, organ ve merci sordu.** 5442'de MEB GYS ve İçişleri GYS md 1, 2, 4, 9, 13, 18, 24, 27, 31, 34, 36, 53, 57, 58, 66'yı; kaymakamlık sınavı md 11'i ([248]) sordu. 5302 ve 5393'te kaymakamlık, KPSS ve hâkimlik sınavları meclis, encümen, denetim, fesih, sınır ve bütçe hükümlerini taradı. Bu sorular bankada.
- **5442'de gerçek boşluk kolluk çekirdeğindedir.** Md 11'in (D), (H), (I), (J) fıkraları, md 23, md 32'nin (D) ve (E) fıkraları, md 59 ve Ek 1 bankada hiç ölçülmemiş. Md 11 bankada üç kez soruldu ve üçü de aynı süreyi (11/C, on beş gün) ölçüyor.
- **5302 ve 5393'te banka organ ve sayı ezberiyle dolu.** Kalan boşlukların çoğu teşkilat ayrıntısı, TL ya da nüfus eşiğidir. PAEM değeri taşıyan boşluk 5393'te beş (zabıta, terörle bağlantılı hizmet aksaması, başkanlığın boşalması, dernek ve vakıflarla ortak proje, ad verme kararının onayı), 5302'de ikidir.
- **Metin.** Üç kanunda da banka metni resmî gövdeyle sözcük sözcük aynıdır; fark başlıklar, kısım ve bölüm adları ve dipnot işaretleridir. Asıl tuzaklar dipnottadır: 5442'de mülki amirin disiplin cezası bentleri (Danıştay şerhi) ve md 5–7 (AYM, mülga hükmün iptali); 5302 md 15 ve 5393 md 23'te AYM iptalinden kalan boşluk.
- **Ters ayırt etme riski.** Bilmeyen aday şu sezgilerle doğruyu bulur: "ilde her şeyi vali belirler", "kaymakam valiye sorar", "asker kendi komutanından emir alır", "mahalli idare organını Danıştay düşürür", "konuta hâkim kararıyla girilir". Yuvalar bu sezgilerden en az birini kıran olguyla kurulur; kıramıyorsa boş kalır.

**◆ Kolluk amirine doğrudan değen hükümler (5442)**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| 11/A | vali kolluğun amiridir; emirler derhal yerine getirilir | [170] D doğru önerme; [248] kökü | sorulmaz |
| 11/B, 32/C | sınır ve kıyı emniyeti | [221] D, [248] C, banka md 34 sorusu E | sorulmaz |
| 11/C | karar ve tedbir; on beş günlük sınırlama; md 66'ya yollama | 3 soru + [172] genel emir vakası | tükendi |
| 11/Ç | il içinde yer değiştirme | [248] D doğru önerme | sorulmaz; 5442-p1 #4'ün çeldiricisi |
| **11/D** | başka il kolluğundan ve askerî birlikten yardım | boş | 5442-p1 #1, #2 |
| 11/G | suç faillerinin bulunması için emir | [248] E doğru önerme | sorulmaz |
| **11/H** | tedbirin uygulanması için kamu araç ve personeli; kolluk aracılığıyla uygulama | boş | 5442-p1 #3; yedek |
| **11/I** | (H) yetkisinin ilçede kullanımı | boş | 5442-p2 #1 |
| 11/J birinci bent | Türk Silahlı Kuvvetlerinin görevlendirilme usulü | banka 1 + [248] cevabı | sorulmaz |
| **11/J dördüncü bent** | operasyonda konuta girme emri ve onayı | boş | 5442-p2 #2 |
| 13/C, 31/I, 42/E | mülki amirin kolluk amir ve memuruna disiplin cezası | 4 soru | **şüpheli (Danıştay şerhi); yuva açılmaz** |
| 18, 34 | sicil amirliği | 2 soru (biri 2025 sınavı) | eskimiş kurum; sorulmaz |
| **md 23, 38** | emrin mevzuata aykırı bulunması | boş | 5442-p1 #6 |
| 32/A, B, Ç | kaymakam kolluğun amiridir; karar ve tedbir | [221] E doğru önerme | sorulmaz |
| **32/D** | kaymakamın yer değiştirme yetkisi | boş | 5442-p1 #4 |
| **32/E** | kaymakamın önleyemeyeceği olay | boş | 5442-p1 #5 |
| **md 59** | idare kuruluna dâhil olmayan şube başkanı | boş | 5442-p2 #3 |
| md 66 | karar ve tedbire aykırılık: iki rejim | hapis sınırı 1 soru; ilk cümle 5326 md 32 sorularıyla | yedek |
| **Ek 1** | hava meydanı, liman ve sınır kapısında mülki idare amiri | boş | 5442-p2 #4 (yalnız görevlendirme ve sorumluluk) |

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma.** Üç kanunun resmî konsolide metnine erişildi. Betik, bankadaki her sözcüğü resmî gövdeyle hizaladı:

| Kanun | Banka sözcük | Resmî sözcük (cetvel ve dipnotlar dâhil) | Gövde farkı |
|---|---|---|---|
| 5442 | 6.600 | 7.751 | 0. Fark: bölüm ve alt başlıklar; dipnot işaretleri (resmî HTML'de "ödevlidirler.16" biçiminde, bankada temiz); yürürlük ve yürütme cümlelerinin yeri. |
| 5302 | 7.198 | 8.520 | 0. Fark: madde başlıkları, kısım ve bölüm adları. |
| 5393 | 13.758 | 16.281 | **Geçici Madde 5 bankada yok** (resmî metinde "Gecici" yazımıyla, başlıksız duruyor; 2005 tarihli takas ve mahsup hükmü). Bunun dışında 0. |

Kesik, kaymış fıkra ya da gövdeye karışmış dipnot artığı yok.

### 5442: resmî cetvel ve dipnotlar

| Değiştiren | Madde | Yürürlük |
|---|---|---|
| 5219 | 10, 33 | 21/7/2004 |
| 5728 | 10, 14, 45, 66 | 8/2/2008 |
| 6496 | 11 | 31/7/2013 |
| 6529 | 2 | 13/3/2014 |
| 6638 | 11, 19, 66 | 4/4/2015 |
| 6722 | 11, Geçici 5 | 14/7/2016 |
| KHK 674 → 6758 | 11 | 1/9/2016; 24/11/2016 |
| KHK 682 → 7068 | 19 | 23/1/2017; 8/3/2018 |
| KHK 690 → 7077 | 11 | 29/4/2017; 8/3/2018 |
| KHK 703 | 2, 4, 5, 6, 7, 9, 11, 21, 22, 23, 26, 27, 29, 31, 32, 37, 38, 39, 60, 62, Ek 1 | 9/7/2018 |
| 7145 | 11 | 31/7/2018 |
| 7226 | Ek 2 | 26/3/2020 |

- **Son üç yılda 5442'yi değiştiren kanun yok.** Cetveldeki son satır 7226'dır (2020). Md 11'in son değişikliği 7145 (2018), md 66'nınki 6638'dir (2015).
- **Md 11 ve md 66 için resmî sayfada AYM iptal şerhi yok.** Md 11'deki iki AYM dipnotu ([12], [13]) 1999 tarihli karara aittir ve (D) fıkrasının harcama cümlelerine ilişkindir. 11/C'nin 7145'le gelen paragrafı ve md 66'nın 6638'le gelen ikinci cümlesi bugün metinde, şerhsiz duruyor. Bu hükümler hakkında AYM'nin ret kararı ya da bireysel başvuru kararı verip vermediği resmî sayfadan görülmez: **doğrulanamadı**. Yuvalar buna göre kuruldu: 11/C'de yuva yok (zaten tükendi); md 66 yalnız yedek.
- **Yürürlüğü bekleyen hüküm yok.**

| Hüküm | Resmî şerh | Bugünkü metin | Kullanım |
|---|---|---|---|
| **md 5/2, md 6, md 7** | [6]–[8]: KHK 703 bu hükümleri yürürlükten kaldırmıştı; **AYM 7/12/2023, E. 2018/117, K. 2023/212 "yürürlükten kaldırılmasını" iptal etti.** | Resmî metin hâlâ "(Mülga…)" yazıyor, altında dipnot var; eski metin sayfada yok. | **Şüpheli.** İptalin eski metni canlandırıp canlandırmadığı ⚑. Bu üç hükümde yuva yok; "mülga" bilgisi de soru olmaz. |
| **13/C, 31/I, 42/E** (uyarma, kınama, beş günlüğe kadar aylıktan kesme) | [15], [19], [22]: Danıştay 5. Dairesi 30/6/1977, E. 1974/5278, K. 1977/3905: bent, 657 sayılı Kanun'un değişik 237/b maddesi gereğince "30/11/1970 tarihinden itibaren uygulanma imkânını kaybetti". | Metin duruyor; resmî sınavlar da soruyor ([174], [186], [160] C). | **Şüpheli.** Yeni yuva açılmaz; mülki amirin disiplin cezası yetkisi çeldirici ya da doğru önerme de olmaz. Bankadaki dört soru için karar kullanıcıdadır ("Şüpheli metin noktaları" 1). |
| başlık dipnotu [1] | 2803 sayılı Kanun'a aykırı hükümler Jandarma Teşkilatı için uygulanmaz (2803 md 25). | — | 11/Ç ve 32/D'de jandarma personelinin yeri ⚑. Yuva kökü "jandarma" demez (§8). |
| başlık dipnotu [2], [3] | 5302 md 70 ve 5393 md 84: aykırılıkta o kanunlar uygulanır. | — | Md 35 (belediye yazışmaları kaymakamlık eliyle) 5393 md 78'le çatışır: sorulmaz. |
| 2/B | [4]: 703 "İçişleri Bakanlığının kararı ve Cumhurbaşkanının tasdiki" → "Cumhurbaşkanı onayı" | bankada işlenmiş | bankada ölçülmüş |
| md 9, 21–23, 26, 27, 31, 32, 37–39, 60, 62 | [9], [16]–[18], [20], [21], [23]: 703 ibare değişiklikleri ("tüzük, yönetmelik ve Hükümet kararları" → "Cumhurbaşkanlığı kararnamesi ve diğer mevzuat" vb.) | bankada işlenmiş | Md 42'de aynı ibareler değiştirilmemiş ("tüzük", "Hükümet kararları" duruyor); bucak hükmü, sorulmaz. |
| 11/C son paragraf | [10]: 7145 "Bu hususta" → "Bu fıkra kapsamında"; birinci cümle mülga | bankada işlenmiş | sorulmaz |
| 11/D birinci cümle | [11]: KHK 690 → 7077 "Jandarma Genel Komutanlığının veya" ibaresini çıkardı | "(…)" bankada da var | Yardım istenen askerî makam listesi ölçülmez; "Jandarma Genel Komutanlığı" çeldirici olmaz. |
| 11/D harcama cümleleri | [12], [13]: AYM 6/1/1999, E. 1996/68, K. 1999/1 (fon aktarmaları yönünden iptal; bir cümle metinden çıkarıldı); [14]: 6496 | "(...)" bankada var | harcama hükmü sorulmaz |
| Ek 1 son cümle | [24]: 703 "Bakanlar Kurulu" → "Cumhurbaşkanı" | bankada işlenmiş | "Gümrük Müsteşarlığının bağlı olduğu bakan" eski ad; yönetmelik cümlesi sorulmaz |

**Eskimiş kurum ve terimler (5442).** Bucak ve bucak müdürü (md 41–56; teşkilat fiilen yok ⚑); idare kurullarının "kazai" görevi ve iptal davası (md 60–65; idari yargı kanunları karşısında ⚑); sicil amirliği (md 18, 34); "Bayındırlık ve Sağlık ve Sosyal Yardım Bakanlıkları" (2/C); "Gümrük ve Tekel Bakanlıkları" (11/Ç); "Memurin Kanunu" (13/C, 31/I); "vali muavini"; md 57–58'deki kurul üyesi unvanları; md 70 "Bakanlar Kurulu". Bunlar ne doğru şık ne ayırt edici unsur olur.

### 5302: resmî cetvel ve dipnotlar

- **Son üç yıl:** 7446 (5/4/2023; md 51: "Hazine ve Maliye Bakanlığı", "Strateji ve Bütçe Başkanlığı" ad güncellemesi) ve **7521 (26/7/2024; md 6 beşinci fıkra ibare değişikliği, Geçici 5 eklendi)**. İkisi de mali hüküm; yuva yok.
- Cetveldeki AYM satırı: 27/12/2012, E. 2011/139, K. 2012/205 (md 28, 63; ödenek).

| Hüküm | Resmî şerh | Bugünkü metin | Kullanım |
|---|---|---|---|
| **15/2 ve 15/3** | [10]: AYM 18/1/2007, E. 2005/32, K. 2007/3: "yeniden görüşülmesi istenip de… salt çoğunluğuyla ısrar edilen kararlar" ibaresi ve üçüncü fıkra iptal. | "Yeniden görüşülmesi istenilmeyen kararlar (…) kesinleşir." Valinin iadesi üzerine meclisin ısrarı ve valinin yargıya başvurusu metinde **düzenlenmemiş**. | **Şüpheli.** İade sonrası süreç hiçbir biçimde sorulmaz; 5393 md 23'teki "ısrar" ve "on gün" değerleri 5302'ye taşınmaz. |
| 13/1 | [9]: 6360 "meclisin ilk toplantısında" ekledi | bankada işlenmiş | sorulmaz |
| md 25/1 | 6360 ile değişik (encümenin bileşimi) | bankada işlenmiş | sayı ezberi; sorulmaz |
| 28, 63 | [13], [14], [26]: KHK 666 ve AYM iptali | ödenek hükümleri | sorulmaz |
| 7/e, 55/1, 56/2 | — | "yirmibeşmilyar Türk Lirası", "üçyüz", "yüz Türk Lirası" | **TL** (md 68 yeniden değerleme); sorulmaz |
| 55/2 ↔ 56/2 | — | 55/2 "üç günden yedi güne kadar", 56/2 "üç güne kadar" kapatma | İki hüküm aynı sürenin alt ucunda çakışıyor; iki okumalı. Sorulmaz. |
| md 57–59 | 5728: md 59 kısmen mülga | tutanak, itiraz, encümen kararı | 5326 md 3 ve md 27 ile ilişkisi ⚑ (hangi başvuru yolu). Sorulmaz. |

### 5393: resmî cetvel ve dipnotlar

- **Son üç yıl:** 7433 (26/1/2023; md 49) · 7446 (5/4/2023; md 68) · **AYM 7/12/2023, E. 2018/117, K. 2023/212 (md 4, 11, 12; yürürlük 4/6/2024)** · 7537 (27/12/2024; md 49) · **7551 (1/7/2025; md 4, 11, 12)**.
- Yürürlüğü bekleyen hüküm yok.

| Hüküm | Resmî şerh | Bugünkü metin | Kullanım |
|---|---|---|---|
| **md 4** | [2]: 7551 "gönderilir" → "gönderilir ve o yerde belediye kurulabilir"; [5]: 703 "Cumhurbaşkanı kararı"; AYM 2023/212 | bankada işlenmiş | Belediye kurulma usulü 2018–2025 arasında üç kez değişti. Bankadaki sorular nüfus ve mesafe eşiğini ölçüyor (**NÜF**). **Kuruluş usulünde yuva açılmaz.** |
| **md 11** | [6]: AYM 2023/212 "veya … yayımlandığı" ibaresini iptal etti; [7]: 703; [8]: 7551 "gerçekleşmesi" → "gerçekleştiği" | bankada işlenmiş | Tüzel kişiliğin sona ermesi: aynı gerekçeyle yuva yok. |
| md 12 | [9]: 7153 bakanlık adı; 7551 | "Devlet İstatistik Enstitüsü Başkanlığı" eski ad | sorulmaz |
| 14/1-a, 14/1-b | [11]: AYM 26/6/2019 "yaptırır" ibaresi itfaiye hizmeti yönünden iptal; [12]: AYM 2007 "Okul öncesi eğitim kurumları açabilir" iptal; [13], [14]: mabet, cemevi | görev listesi | liste öğesi sorulmaz |
| 15/son fıkralar | [19]: AYM 17/6/2015 haciz cümlesinde iki ibare iptal | bankada "(…)" | haciz bankada ölçülmüş; yeni soru yok |
| **23/5** | AYM 4/2/2010, E. 2008/27, K. 2010/29: beşinci fıkra iptal (mülki idare amirinin yargıya başvurusu) | fıkra yok | Mülki amirin meclis kararına karşı yargı yolu hiçbir biçimde sorulmaz. |
| md 51/3 | [31]: AYM 17/10/2018 "meslekten çıkarılma" ibaresi iptal; [32]: 7153 yönetmelik makamı | bankada "(…)" | Yönetmelik cümlesi sorulmaz (kural 14). 51/1–2 temiz. |
| md 45/2, 57/4–5 | KHK 674 → 6758 (2016) | şerhsiz, yürürlükte | 5393-p1 #2; 45/2 yalnız yedek |
| 75/son fıkra | [50]: AYM 14/11/2019 "… 45 inci maddenin ikinci fıkrası gereğince belediye başkanı veya başkan vekili görevlendirilen belediyelerde," ibaresi iptal | — | 75/c son cümle temiz (6360 ile değişik); 5393-p1 #4 |
| **bakanlık adı** | [1], [3], [9], [16] vb.: 7153 "İçişleri" → "Çevre ve Şehircilik"; yalnız md 68'de 7446 ile "Çevre, Şehircilik ve İklim Değişikliği" | Metnin çoğu "Çevre ve Şehircilik Bakanlığı" der; bakanlığın bugünkü adı farklıdır ⚑. Resmî sınavlar bugünkü adı doğru şık yaptı ([144], [152], [157]). | **Bakanlık adı yeni soruda ölçülmez.** Onay, izin ya da rapor mercii "bakanlık" olan hüküm yuva olmaz. |

**Para tutarı ve nüfus eşiği.** 5302 md 68 ve 5393 md 83 tutarları yeniden değerlemeye bağlar; hiçbir TL tutarı doğru şık, çeldirici ya da vaka olgusu olmaz. Nüfus eşikleri (5.000, 10.000, 50.000, 100.000, 500; 5302 md 35'te 3.000.000) 2012–2025 arasında değişti ve bankada beş kez ölçüldü; yeni soruda eşik ölçülmez.

---

## §1 Resmî sorular

### 5442

| No | Sınav | Hüküm | Açı | Kök | Çeldirici türü |
|---|---|---|---|---|---|
| 221 | **PAEM 8** (5) | 9/Ç (yalnız vali) ↔ md 31–32 | A, K | "kaymakamın görev ve yetkilerinden değildir"; kanun adı yok | doğru önermeler md 31–32'nin cümleleri |
| 223 | **PAEM 8** (5) | 9/D, md 4 son | İ | "denetleyebileceği … değildir"; kanun adı yok | il müdürlükleri, mahalli idareler, özel işyerleri |
| 248 | Kaymakamlık 2020 (5) | md 11 (A, B, C, Ç, G, J) | Ş | "yanlıştır"; tam ad | usul değiştirme (J'de "resen") |
| 171, banka md 11 ×2 | MEB Müfettiş 2023 + 2 | 11/C | S | vaka ve doğrudan; "en fazla kaç gün" | dizi (yedi, on, otuz, kırk beş) |
| 172 | KPSS 2023 | 9/Ç, 11/C, 66 | K | uzun alıntı; "bu karar … hangisini teşkil eder" | düzenleyici işlem türleri |
| 184 | MEB Müfettiş | md 66 ikinci cümle | S | hüküm aynen kökte | hapis aralıkları |
| 174, 160 C | MEB 2024, 2023 | 31/I | K | öncüllü; önerme | ceza türleri |
| 186 | MEB Müfettiş | 13/C | S | "en çok kaç günlüğe" | dizi |
| 177, 176 | Adalet GYS 2025 | md 18, 34 | K | "değildir"; "yanlıştır" | derece değiştirme |
| 163, 165, 169, 180, 167 | MEB, İçişleri | md 57, 58 | K, M | doğrudan | benzer unvan |
| 161, 179, 183 | MEB, İçişleri | md 2 | M | doğrudan | işlem türü |
| 162, 164, 166, 168, 170, 181 | MEB, İçişleri | md 4, 9 | K, Ş | doğrudan; önerme | makam değiştirme |
| 173, 178, 187 | MEB, İçişleri | 31/J, 36, 27 | S, M | önerme; doğrudan | sayı (8 → 10), makam |
| 185, 182, 175 | MEB, İçişleri, Misyon | md 24, 53, 1 | S, K | doğrudan; öncüllü | dizi; eklenen öğe |
| 194, 195, 240 | MEB, Kaymakamlık | yetki genişliği, yetki tecavüzü | K | öğreti | — |

### 5302 ve 5393

| Kanun | Sorulan hükümler (no) | Açı |
|---|---|---|
| 5302 | md 3 organlar [123] · md 6 görev alanı [128], öncelik [131] · md 7/g havaalanı ruhsatı [129] · md 7 ↔ md 10 [135] · md 14 karar yeter sayısı [290] · md 18 denetim yolları [132] · md 25, 35, 39 genel sekreter [127] · md 27 encümen toplantısı [125] · md 30 vali [133], [235] · md 45 bütçe ayı [134] · md 55–56 kapatma kararı [130] | organ, liste, sayı, merci; iki vaka (ikisi de kaymakamlık 2023) |
| 5393 | md 4 kuruluş [151], [156], [266] · md 6 sınır [136], [158] · md 7 [138] · md 9 mahalle [148], [154] · md 10 [283] · md 24 [140] · md 25 [141] · md 26 [149], [150] · md 28 [159] · md 29 [146] · md 30 [147], [153] · md 33 [139] · md 34/h [143] · md 18 [145] · md 47 [137], [155] · md 56 [157] · md 74 [144], [152] | merci, sayı, liste; üç vaka |

**Çıkarım.**
- Resmî soruların, elle eşleştirildiği kadarıyla, hepsi bankadadır (5442'de 28 başlıklı soru `5442-mevcut-sorular.txt` içinde bulundu; genel başlıklı [221], [223], [248] maddesiz İdare Hukuku havuzundadır ve bu klasöre dökülmemiştir, ama ölçtükleri hüküm §2'de "dolu" sayıldı).
- 5442'de açı dağılımı: önerme ("yanlıştır", "değildir") 9, merci 8, sayı 6, liste 5, vaka 2. **Koşul → kural ve iki yakın hükmü ayırt etme sorusu yalnız PAEM'in [221]'idir.**
- 5442'de sorulmayanlar: md 8, 10, 11/D, 11/E, 11/F, 11/H, 11/I, 11/J'nin ikinci bendinden sonrası, md 12, 15–17, 20–23, 25, 26, 28, 30, 32/D–F, 35, 37–40, 59–65, Ek 1, Ek 2.
- 5302 ve 5393'te PAEM sorusu yok. Kaymakamlık sınavı bu iki kanunda vakayı merci sorusuna bağlıyor ([129], [130], [138], [148]); üretilecek az sayıdaki soru bu kalıba yaslanabilir.

## §2 Bankada ölçülenler (yeniden sorulmaz)

### 5442 (34 soru; 28'i beş şıklı, **6'sı dört şıklı**)

| Hüküm | Açı | Kaç kez | Karar |
|---|---|---|---|
| md 1 bölünme ölçütleri; bucak mahalli idare değildir | K | 2 | sorulmaz |
| md 2 (kanun; Cumhurbaşkanı onayı; İçişleri Bakanlığının tasvibi) | M | 5 (biri iki işlemli vaka) | tükendi |
| md 3 yetki genişliği | K | yanlış şıklarda 3 kez; [195], [240] | sorulmaz |
| md 4 (teşkilat; yargı ve askerî istisna) | K, İ | 2 + [223] | sorulmaz |
| md 5/1 (yazı işleri: vali muavini) | K | yanlış şıklarda 2 | sorulmaz; md 5/2 şüpheli |
| md 9 başlangıç (kimin temsilcisi) | K | 2 | sorulmaz |
| 9/B imza yetkisi; 9/Ç genel emir; 9/D denetim; 9/F, 9/H | M, K | 5 + [221], [223], [172] | tükendi |
| 10/B ceza ve tevkif evleri | K | doğru önerme | sorulmaz |
| 11/A, B, Ç, G | Ş | [248] ve [170]'te doğru önerme | sorulmaz |
| 11/C on beş gün | S | **3** | tükendi; "on beş" hiçbir şıkta doğru değer olarak durmaz |
| 11/J birinci cümle (usul) | M | 1 + [248] | sorulmaz |
| 13/C beş gün | S | 1 | şüpheli hüküm |
| md 18, 34 sicil | K | 2 | eskimiş kurum |
| md 24 yılda dört | S | 1 | sorulmaz |
| md 27, 28 | K | 1 ("yanlıştır"; beş cümle) | sorulmaz |
| 31/B, C, D, E, F, I, J, K, L | Ş, S | 5 (üç "yanlıştır", bir öncüllü) | tükendi; md 31'in harfli bentlerinden yalnız (A), (Ç), (G), (H) doğru önerme olarak basılmamış |
| 32/C | K | doğru önerme | sorulmaz |
| md 36 rapor: valiye | M | 1 | sorulmaz |
| md 53 | S | 1 | bucak |
| md 57 (başkan; vekâlet; üyeler) | M, K | **4** | tükendi |
| md 58 | K | 1 | sorulmaz |
| md 66 ikinci cümle (hapis sınırı) | S | 1; kök hükmün koşulunu aynen basar | sorulmaz |
| md 66 birinci cümle (mahallî mülkî amir; Kabahatler md 32) | M | 5326 bankasında md 32 soruları ve eşleştirme | sorulmaz |

Mükerrer çiftler: 11/C (üç kayıt); md 2 il ve ilçe kurulması (üç kayıt); md 9 temsil (iki); md 57 üyelik (iki); 31/I uyarma ve kınama (iki). Dört şıklı kayıtlar: md 1, md 2 (il ve ilçe kurulması), md 9 ("yanlıştır"), md 36, md 53, md 57 (hukuk işleri müdürü).

### 5302 (34 soru)

| Hüküm | Bankada |
|---|---|
| md 3 organlar; md 4 tüzel kişiliğin sonu | 2 |
| md 6 görev alanı, öncelik sırası; md 7 yetki ↔ md 10 meclis görevi; 7/g havaalanı | 5 |
| md 10 meclis görevleri (etiket md 26) | 3 (kamulaştırma; öncüllü; bağış) |
| md 11 başkanlık divanı; md 12 toplantı, tatil, yirmi gün | 3 |
| md 14 eşitlik; karar yeter sayısı [290] | 2 |
| 15/1 beş gün; yedi gün içinde iade | 2 |
| md 16 ihtisas komisyonları | 1 |
| md 18 denetim yolları; üçte bir | 2 |
| md 21 üyeliği sona erdiren hâller ("değildir") | 1 |
| md 22 fesih (Danıştay; erteleme talebi; vaka) | 3 |
| md 25, 35, 39 genel sekreter (öncüllü) | 1 |
| md 26 encümen görevi; md 27 toplantı; ısrar ve on gün | 4 |
| md 30 valinin görevleri ("yer almaz" ×2); [235] | 3 |
| md 40 hizmetlerde aksama (öncüllü; üç cümle doğru) | 1 |
| md 45 bütçe (ay; "yanlıştır"; "doğrudur") | 3 |
| md 55–56 kapatma kararı (vaka; kök "kural olarak") | 1 |

### 5393 (54 soru; 3'ü dört şıklı)

| Hüküm | Bankada |
|---|---|
| md 4 kuruluş (nüfus ×2; mesafe; zorunlu yer) | 4 |
| md 6, 7 sınır | 3 |
| md 9 mahalle (onay; muhtar; nüfus 500) | 3 |
| md 10 belde adı; md 11 tasfiye | 2 |
| md 14 konukevi; md 15 imtiyaz, haciz | 3 |
| md 18 meclis görevleri (↔ md 34, 38) | 4 |
| md 20 toplantı; md 22 yeter sayı; md 23 kesinleşme ve on gün | 4 |
| md 24 ihtisas; md 25 denetim komisyonu | 4 |
| md 26 denetim yolları; üçte bir; dörtte üç; Danıştay | 4 |
| md 28 yasak süreleri; md 29 üyeliğin sonu | 3 |
| md 30 fesih; md 31 boşalan meclis | 4 |
| md 33 encümen sayısı; md 34/h; md 35 toplantı | 3 |
| md 38 başkanın görevleri; md 41 stratejik plan (NÜF) | 2 |
| md 44 sıfatın sonu; md 45 on gün; md 46 görevlendirme; md 47 uzaklaştırma ×3 | 6 |
| md 56 faaliyet raporu; md 62 bütçe; md 68 borçlanma | 3 |
| md 73 kentsel dönüşüm; md 74 yurt dışı ilişkileri ×2 | 3 |

**Banka kökü sızıntıları (yeni soru bunların verdiği cevaba dayanamaz).**
- 5442 md 34 sorusu ve [221]: md 32/C ve md 32/B–Ç'nin özünü doğru önerme olarak basar.
- [248]: 11/Ç ve 11/G'yi doğru önerme olarak basar; 5442-p1 #4'ün çeldiricisi 11/Ç'den gelir ve bu aday için "bilinen doğru"dur (lehte: aday onu kaymakama taşır).
- 5393 md 46 sorusunun kökü "seçimin yapılamaması" koşulunu, md 45 sorusu "on gün"ü basar.
- 5302 md 40 öncüllü sorusu, 5393 md 57'nin ilk iki fıkrasının aynasını doğru önerme olarak basar.
- 5393 md 26 hâkimlik vakası ([149]) belediyedeki yetersizlik sürecinin sonunu verir; 5302-p1 #1 bunun il özel idaresindeki karşılığını ölçer.

## §3 Madde madde değer tablosu (yalnız adaylar)

### 5442

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| **11/D** dördüncü cümle (istenen askerî kuvvetin çapı; görevde kalış süresi) | Y | A, M | ◆ | | boş | "her şeyi vali belirler" ve "asker kendi işini belirler" sezgilerinin ikisi de yarım kalır (lehte) | **p1 #1** |
| **11/D** yedinci cümle; **11/J** ikinci bent son cümle (askerî birliğin görevi genel kollukla birlikte yapması) | Y | M | ◆ | evet | boş | "mülki amir yönetir" sezgisi yanlışa götürür (lehte); "asker askerden emir alır" sezgisi doğruya yaklaştırır | **p1 #2** |
| 11/D ikinci ve beşinci cümleler (hangi makamdan isteneceğini kim takdir eder; müstakil görevde yetkiler) | O | M, K | ◆ | | boş | "vali takdir eder" varsayılanı | p1 #1 ve #2'nin çeldirici kaynağı; ayrı yuva değil |
| 11/D sınır ötesi harekât; harcama | D | M | | | boş | eski kurum adları; AYM şerhi | yazılmaz |
| 11/E, 32/F (işyerlerinin gözetimi; kimlik bilgisi isteme) | D/O | K | ◆ kısmen | | boş | sağduyu | yazılmaz |
| 11/F, 31/K askerlik başvuruları | D | M | | | 31/K doğru önerme | — | yazılmaz |
| **11/H** birinci paragraf (kapsam; kurumlar emri yerine getirmezse) | Y | Sn, İ | ◆ | evet | boş | "disiplin soruşturması" ve "üst makama bildirir" sezgileri yanlışa götürür (lehte) | **p1 #3** |
| 11/H ikinci paragraf (kamuya açık alanlarda kurulacak sistemler; süre içinde sonuçlandırılmayan iş) | O | Sn, S | ◆ | evet | boş | "vali resen yapar" varsayılanı doğruya yakın | yedek (p1 #3 ile ayna) |
| **11/I** | Y | A | ◆ | evet | boş | "kaymakam valiye sorar" sezgisi yanlışa götürür (lehte) | **p2 #1** |
| **11/J** dördüncü bent (konuta, işyerine, kapalı alana girme) | O/Y | M, S | ◆ | evet | boş | "hâkim kararı", "savcı emri", "mülki amir emri" sezgilerinin üçü de yanlışa götürür (lehte); "yirmi dört saat" ise bilinen varsayılandır | **p2 #2** (yalnız emri veren makam) |
| 11/J ikinci bent (illerde işbirliği, koordinasyon, gözetim; birliklerin çapını belirleyen makam) | O | M | ◆ | | boş | — | p1 #2'nin çeldirici kaynağı |
| 11/J beşinci–yedinci bentler (askerî suç; soruşturma izni; tazminat; rücu) | — | M, S | | | boş | askerî yargı ve 4483 ile ilişkisi ⚑; tartışmalı | **yazılmaz** (§6) |
| md 12 konsolosluklar | D | K | | | boş | — | yazılmaz |
| 13/Ç (acele hâlde mezuniyet) ↔ 31/J | D | S | | | 31/J ölçülmüş | sayı ezberi; "mezuniyet" eski terim | yazılmaz |
| md 16 ↔ 31/D (işten el çektirme) | O | A | | evet | 31/D ölçülmüş (iki kez) | 31/D'yi bilen aday 16'yı çıkarır | yedek |
| md 17 (denetimi dışındaki dairede yolsuzluk) | D/O | Sn | | | boş | sağduyu | yazılmaz |
| md 20, 21, 22 | D | K | | | boş | — | yazılmaz |
| **md 23** (↔ md 38) | O/Y | Sn, A | ◆ | evet | boş | Anayasa md 137 ve 657 md 11 bilgisi sonucu yarı yarıya verir; bu maddeye özgü unsur ondan çıkmaz | **p1 #6** |
| md 25, 26, 36 (toplantı ve teftiş sıklığı) | D | S | | | 24 ve 36 kısmen | sayı ezberi | yazılmaz |
| md 30 tayin | D | M | | | boş | md 8'e atıf zinciri | yazılmaz |
| 31/A, 31/Ç, 31/H | D | K | | | boş | 9/C–D'nin aynası | yazılmaz |
| 31/G ↔ 9/G (uzman memurdan iş isteme) | O | A | | evet | boş | — | p2 #1'in çeldirici kaynağı |
| **32/D** (↔ 11/Ç) | Y | Ş, A | ◆ | evet | boş (11/Ç [248]'de doğru önerme) | 11/Ç'yi bilen aday kuralı kaymakama taşır: yanlışa gider (lehte) | **p1 #4** |
| **32/E** (↔ 11/D, 31/B) | Y | M, A | ◆ | evet | boş | "kaymakam valiye bildirir" yarısını verir; öbür yarısı sezilmez | **p1 #5** |
| md 35 | — | M | | | boş | 5393 md 78 ile çatışır ⚑ | yazılmaz |
| md 37, 39, 40 | D | K | | | boş | — | yazılmaz |
| md 41–56 bucak | — | — | | | md 53 bir kez | teşkilat yok | yazılmaz |
| **md 59** | O | A, Ş | ◆ kısmen | evet | boş | 5302 md 25 ve 5393 md 33'ü bilen aday yanlışa gider (lehte) | **p2 #3** |
| md 61 toplantı yeter sayısı; eşitlik | D/O | S | | | boş | "kazai" görevle aynı cümlede | yedek (zayıf) |
| md 60, 62–65 | — | — | | | boş | kazai görev ⚑ | yazılmaz |
| md 66 (iki cümlenin ayırt edilmesi) | Y | A | ◆ | evet | iki yarısı ayrı ayrı dolu | AYM durumu doğrulanamadı; "kaymakam kararı" olgusu olumsuz çıkarıma dayanır | yedek |
| **Ek 1** (görevlendirme; kuruluşların sorumluluğu; yetki devri) | O/Y | M | ◆ | | boş | "İçişleri Bakanlığı görevlendirir" varsayılanı yanlışa götürür (lehte) | **p2 #4** |
| Ek 1 arama emri | — | Ş | ◆ | | boş | Anayasa md 20–21 ve PVSK md 9 ile ilişkisi tartışmalı ⚑ | **yazılmaz** (§6) |
| Ek 2 (abone ve konum bilgisi) | O | K, Ş | | | boş | iki hâl; liste | yedek |

### 5302

| md | Değer | Açı | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|
| 13 gündem | D | M | | [235] E | — | yazılmaz |
| 15/2–3 | — | | | | AYM boşluğu | yazılmaz |
| 17 denetim komisyonu | D | S | | 5393 aynası ×3 | — | yazılmaz |
| **18 son fıkra** (yetersizlik kararının akıbeti) | O | A, M | evet | boş (çoğunluk 5393'te ölçülmüş) | 5393 md 26'yı bilen aday yanlışa gider (lehte) | **p1 #1** |
| 19, 20 | D | S | | 5393 md 28 ölçülmüş | sayı | yazılmaz |
| **21/3** (seçilme yeterliliğinin kaybı) | O | M, A | evet | boş (21/2 "değildir" sorusunda) | "meclis karar verir" (21/2) yanlışa götürür (lehte); "Danıştay" varsayılanı yarısını verir | **p1 #2** |
| 23, 24, 28 | D | | | 5393 aynası | — | yazılmaz |
| 25 encümenin bileşimi | D | S | | genel sekreter ölçülmüş | sayı | yazılmaz |
| 32, 33 | D | M | | boş | sağduyu | yazılmaz |
| 34 görevden uzaklaştırma | — | M | | boş | uzaklaştıran makam metinde yazmaz ⚑ | yazılmaz |
| 35 teşkilat | D | K | | genel sekreter | NÜF | yazılmaz |
| 38/3 (↔ 5393 md 55/3) idari işlemlerin denetimi | D/O | A | | boş | ince fark; ezber | yedek |
| 55–61 idari yaptırımlar | — | | | 1 vaka | TL; iki okuma; 5326 ilişkisi ⚑ | yazılmaz |
| 62 | D | M | | 5393 md 74 aynası ×2 | — | yazılmaz |
| 64, 69 | D | K | | boş | — | yazılmaz |
| 70 (↔ 5393 md 84) aykırılık kuralı | O | A | | boş | atıf sorusu | yedek |

### 5393

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap riski | Karar |
|---|---|---|---|---|---|---|---|
| 5, 8 sınır tespiti, birleşme | D | M | | | boş | NÜF; bakanlık adı | yazılmaz |
| 12 | D | S | | | boş | eski kurum adı | yazılmaz |
| 13 hemşehri hukuku | O | K | | | boş | "hemşehri = nüfusa kayıtlı olunan yer" sezgisi yanlışa götürür (lehte); PAEM değeri düşük | yedek |
| 14, 15 liste öğeleri | D | K | | | 3 | liste; AYM şerhleri | yazılmaz |
| 19, 21, 27, 32, 36, 37, 39 | D | | | | boş | sayı, ödenek | yazılmaz |
| 26 gensoru (imza, gündem, bekleme) | D/O | S | | | yol olarak ölçülmüş | sayı ezberi | yedek (zayıf) |
| 40 başkan vekili (izin, hastalık) | O | A | | evet | boş | — | p1 #3'ün çeldirici kaynağı |
| 42, 43 | D | M | | | boş | — | yazılmaz |
| **45/1 a–b** (boşalma nedenine göre meclisin seçeceği) | O | A | ◆ kısmen | evet | boş (on gün ölçülmüş) | "yeni başkan seçilir" varsayılanı bir hâlde yanlıştır (lehte) | **p1 #3** |
| 45/2 (terör bağlantılı hâller) | O | İ | ◆ | evet | boş | güncel tartışma konusu | yedek |
| 45/3–7 (oylama turları; geçici yürütme; on beş gün) | D | S | | | boş | sayı | yazılmaz |
| 48, 49, 50 personel | D | | | | boş | TL, NÜF; 7537 ile değişti | yazılmaz |
| **51/1–2** zabıta | Y | K, Sn | ◆ | evet | boş | "idarî para cezası" (Kabahatler) varsayılanı yanlışa götürür (lehte) | **p1 #1** |
| 51/3–4 yönetmelik, çalışma süresi | D | | | | boş | kural 14; AYM şerhi | yazılmaz |
| 52, 53 | D | K | | | boş | — | yazılmaz |
| 55/3 | D/O | A | | | boş | 5302 md 38/3 ile ayna | yedek |
| 57/1–3 | O | M | | | 5302 md 40 aynası ölçülmüş | — | yazılmaz; p1 #2'nin çeldirici kaynağı |
| **57/4** (terör veya şiddet olaylarıyla mücadeleyi etkileyen aksama) | Y/O | A, M | ◆ | evet | boş | 57/1'i bilen aday yanlışa gider (lehte) | **p1 #2** |
| 57/5 (taşınırlara el koyma; göreve iade) | Y/O | M | ◆ | evet | boş | "mülki amir" varsayılanı doğruya yakın | yedek (p1 #2 ile aynı şık takımı) |
| 59–72 mali hükümler | D | | | | 3 | TL; bakanlık adı | yazılmaz |
| 73 | D | | | | 1 | çok değişen madde | yazılmaz |
| **75/c son cümle** | O | M, İ | ◆ kısmen | evet | boş | "meclis kararı yeter" ve "bakanlık izni" sezgileri yanlışa götürür (lehte) | **p1 #4** |
| 76, 77 | D/O | K | | | boş | liste; bakanlık adı | yazılmaz |
| 79, 80 | D | K | | | boş | — | yazılmaz |
| **81 son cümle** (kararın yürürlüğe girmesi) | O | M | ◆ kısmen | | boş (ad verme yetkisi md 18 sorularında) | "meclis kararı kesindir" sezgisi yanlışa götürür (lehte) | **p1 #5** |
| 81 çoğunluklar | D | S | | | boş | sayı | yalnız #5'in kökünde koşul |
| 84 | O | A | | | boş | atıf sorusu | 5302 md 70 ile ortak yedek |
| Ek 1–3, geçiciler | D | | | | boş | — | yazılmaz |

## §4 Değer tabloları

**5442'de süre ve sayılar**

| Değer | Yer | Bankada |
|---|---|---|
| on beş gün ✱ | 11/C sınırlama · 13/Ç acele hâlde mezuniyet (rakamla) | 11/C üç kez |
| yedi gün | 11/H ikinci paragraf | boş |
| yirmi dört saat | 11/J dördüncü bent | boş (PVSK ve CMK'da aynı değer ✱) |
| bir yıl | 11/J rücu | boş; yazılmaz |
| beş gün | 13/C | 1 (şüpheli hüküm) |
| 8 gün; bir ay | 31/J | 1 |
| yılda dört; yılda bir | md 24; md 25 | md 24 bir kez |
| en az yarısı | md 36 köyler | boş |
| 91 gün | md 62 | eskimiş |
| üç aydan bir yıla | md 66 | 1 |

**Süre sorusu kurulmaz.** 5442'nin PAEM değeri taşıyan tek süresi (11/C) bankada üç kez var. Açık kalan iki süre (yedi gün, yirmi dört saat) yalnız kök olgusu ya da ikinci konum olur.

**5442'de merciler (yuva dışı hükümlerin değerleri; yuva hükümlerinin değeri burada yazılmaz)**

| Aktör | Yer · iş |
|---|---|
| vali | 9/Ç genel emir · 9/D denetim · 11/A kolluğun amiri · 11/C karar ve tedbir · 11/Ç il içinde yer değiştirme (bakanlıklara bilgi verir) · 11/D yardım isteme ve hangi makamdan isteneceğini takdir · 11/D ve 11/J işbirliği ve koordinasyon · 11/G suç faillerinin bulunması için emir · md 16 işten el çektirme · md 57 il idare kurulu başkanlığı |
| kaymakam | 31/B olağanüstü hâlde bakanlıklarla muhabere (valiye bilgi verir) · 31/D el çektirme (şube başkanı için valinin muvafakati) · 31/G uzman memurdan iş isteme (valiliğe teklif) · 32/A–Ç kolluğun amiri, karar ve tedbir · md 36 teftiş raporu valiye · md 38 emre itirazda valiye bildirim |
| İçişleri Bakanlığı / Bakanı | 2/Ç tasvip · 11/D başka il kolluğu için başvurulan makam; birden çok ilde valilerden birini görevlendirme · 11/J teklif · Ek 1 yerlerin uygun görülmesi |
| Cumhurbaşkanı | 2/B onay · 11/D birden çok ili içine alan olaylarda esaslar; sınır ötesi harekâta müsaade · 11/J karar |
| Genelkurmay Başkanlığı | 11/J birliklerin çapı, teşkilatı, konuşlanması, emir komuta ilişkileri |
| mahallî mülkî amir | md 66 birinci cümle |

**5302 ↔ 5393 ortak yapıda ayrışan değerler** (çeldirici kaynağı; yuva hükümlerinin değeri yazılmaz)

| Konu | 5302 | 5393 |
|---|---|---|
| kararın gönderilmesi ve iade | beş gün içinde valiye; vali yedi gün içinde iade (md 15) | başkan beş gün içinde iade; kesinleşen karar yedi gün içinde mülkî idare amirine (md 23) |
| ısrar | **düzenlenmemiş** (AYM iptali) | salt çoğunluk; on gün içinde idarî yargı (md 23) |
| karar yeter sayısı alt sınırı | üye tam sayısının dörtte biri (md 14) | md 22 |
| yetersizlik kararı çoğunluğu | dörtte üç (md 18) | dörtte üç (md 26) |
| yetersizlik kararının akıbeti | md 18 son fıkra (**p1 #1**) | mülkî idare amiri → Danıştay → başkanlıktan düşme (md 26) |
| devamsızlıkta üyeliğin düşmesi | meclis, üye tam sayısının salt çoğunluğu (21/2) | meclis (md 29) |
| fesih | İçişleri Bakanlığının bildirisi, Danıştay (md 22) | aynı (md 30) |
| boşalan meclisin görevi | encümenin memur üyeleri (md 23) | aynı (md 31) |
| encümene çağrılan birim amiri | oy hakkı olmaksızın (md 25) | oy hakkı olmaksızın (md 33) |
| taahhüt yasağı | üyeler iki yıl (md 20) | başkan iki, üyeler bir yıl (md 28) |

## §5 Ayırt etme malzemesi

Aşağıdaki çiftlerde bir taraf bankada ölçülmüş ya da doğru önerme olarak basılmıştır; öbür taraf yuvadır. Yuva tarafının değeri yazılmadı.

| Çift | Ölçülmüş taraf | Yuva tarafı | Not |
|---|---|---|---|
| 11/Ç ↔ 32/D | vali: il içinde, kendiliğinden; bakanlıklara bilgi | kaymakam: aranan ek koşul | 31/D'deki "muvafakat" ile 32/D'deki sözcük farklıdır; ikisi aynı şık takımında ikiz olur (§8) |
| 11/D ↔ 32/E | vali: İçişleri Bakanlığından ve gerekirse en yakın askerî birlik komutanlığından yardım ister | kaymakam: kimden ister, kime haber verir | 31/B (olağanüstü hâlde bakanlıklarla muhabere) en güçlü çeldirici |
| 11/H ↔ 31/G ↔ 9/G | vali uzman memurdan doğrudan ister; kaymakam valiliğe teklif eder | (H) yetkisinin ilçedeki kullanımı (11/I) | iki "kamu personelinden yararlanma" hükmü kaymakam için farklı usule bağlı |
| 11/D "çap" ↔ "süre" | — | aynı cümlede iki belirleyici ve iki koordinasyon yönü | 2×2 ızgara kurulabilir |
| 11/D, 11/J "işbirliği ve koordinasyon" ↔ "komuta, sevk ve idare" | ilki vali | ikincisi | iki kavram aynı fıkrada; aday karıştırır |
| 11/J konuta girme ↔ PVSK md 9, md 20; CMK md 119 | önleme aramasında mülkî amirin yazılı emri; adli aramada hâkim, savcı, kolluk amiri (bankada dolu) | bu fıkradaki emri veren makam | komşu kanun bilgisi yanlışa götürür |
| md 23 ↔ md 38 | — | vali ısrar edince işi nereye yazar; kaymakam ısrar edince kime bildirir | Anayasa md 137 bilgisi ortak sonucu verir, bu farkı vermez |
| md 59 ↔ 5302 md 25, 5393 md 33 | encümene çağrılan birim amiri oy hakkı olmaksızın görüş verir | idare kuruluna çağrılan şube başkanının konumu | iki mahalli idare kanunu aynı yönde, 5442 farklı |
| 5393 md 26 ↔ 5302 md 18 | belediyede süreç Danıştay'da biter | il özel idaresinde tutanağın gönderildiği yer | [149] ile ayna değil: organ farklı, sonuç farklı |
| 5302 21/2 ↔ 21/3 | devamsızlık: meclis | yeterliliğin kaybı | fesih usulü (md 22) üçüncü çeldirici |
| 5393 md 40 ↔ 45/1-a ↔ 45/1-b ↔ md 46 | md 46 bankada | boşalma nedenine göre meclisin seçeceği | dört hüküm tek karar uzayı |
| 5393 57/1 ↔ 57/4 | genel aksamada belirleyen ve isteyen makamlar (5302 aynası bankada) | terör ya da şiddetle mücadeleyi etkileyen aksamada belirleyen makam | iki rejim aynı maddede |

## §6 Kaçınılacaklar (BAĞLAYICI)

**Şüpheli metin (yuva açılmaz, çeldirici olmaz).**
- 5442 md 13/C, 31/I, 42/E: mülki amirin disiplin cezası (Danıştay şerhi).
- 5442 md 5/2, 6, 7: mülga hükmün iptali (AYM 2023/212).
- 5442 11/C ikinci paragraf ve md 66 ikinci cümle: AYM denetiminden geçip geçmediği doğrulanamadı; zaten bankada dolu.
- 5302 15/2–3 ve 5393 23/5: AYM iptalinden sonra düzenlenmemiş alan.
- 5393 md 4, 11, 12: 2018–2025 arasında üç kez değişti.

**Tartışmalı ya da öğretiye kayan.**
- 5442 Ek 1'deki arama emri (hâkim kararı olmaksızın arama; Anayasa md 20–21 ve PVSK md 9 karşısında durumu ⚑).
- 5442 11/J'nin yargılama hükümleri: "askerî suç sayılır", soruşturma izni mercileri, "ancak Devlet aleyhine" tazminat davası, rücu. Askerî yargının bugünkü durumu ve 4483 ile ilişki metinden çözülmez.
- 5442 md 60–65: idare kurullarının yargısal görevi.
- "Kaymakam şunu yapamaz" biçimindeki olumsuz çıkarımlar: 5442 kaymakama açıkça tanımadığı her yetkiyi yasaklamış sayılmaz (md 32/Ç genel yetki verir). PAEM [221] bunu genel emirle sınırlı tuttu; yeni soru aynı kalıbı başka bir yetkiye taşımaz. Kaymakam yuvaları yalnız kanunun kaymakam için **açıkça yazdığı** kuralı ölçer (32/D, 32/E, 11/I).
- Yetki genişliği, yetki tecavüzü, hiyerarşi ↔ vesayet nitelendirmeleri: öğreti; resmî korpusta dolu.
- İl emniyet müdürünün "il idare şube başkanı" olup olmadığı kanunda yazmaz ⚑; md 23 ve md 59 yuvalarında unvan yazılmaz.

**Eskimeye açık.**
- Bakanlık adları (5393'ün tamamı; 5442 2/C, 11/Ç, Ek 1 son cümle).
- TL tutarları (5302 md 7/e, 55, 56; 5393 md 15, 49, 51/4) ve nüfus eşikleri.
- Bucak, sicil amirliği, "Memurin Kanunu", "vali muavini", idare kurulu üyelerinin unvanları.

**Sağduyuyla ya da varsayılanla çözülen.**
- 5442 11/E, 32/F, md 17, md 20, md 39, md 40; 5393 md 52, 53, 77; 5302 md 32, 64, 69.
- "Yönetmeliği kim çıkarır", "rapor nereye gönderilir", "kim yürütür" (kural 14).
- Tek başına "yirmi dört saat içinde hâkim onayı" (11/J): bilinen varsayılan.

**İki seçenekli ya da ayna.**
- 5393 57/1–3 (5302 md 40'ın aynası; bankada), 5302 md 23 (5393 md 31'in aynası), 5302 md 62 (5393 md 74'ün aynası), 5302 md 17 (5393 md 25'in aynası).
- 5302 56/2 (bankadaki [130] vakasının aynası; ayrıca TL ve iki okuma).
- 5442 md 16: 31/D'nin tersinden çıkar.

**Bankada dolu kümeler (hiç girilmez).** 5442: md 1, 2, 4, 9, 11/C, 18, 24, 27, 31, 34, 36, 53, 57, 58, 66 ikinci cümle. 5302: md 3, 4, 6, 7, 10–12, 14, 15/1, 16, 18/1–3, 22, 26, 27, 30, 40, 45. 5393: md 4, 6, 7, 9, 10, 18, 20, 22–26, 28–31, 33–35, 38, 44, 46, 47, 56, 62, 68, 74.

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir. Yuva satırlarında cevap yazılmadı; hükmün yeri ve ölçülecek unsur yazıldı.

### `5442-p1` vali ve kaymakamın kolluk yetkileri (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 11/D dördüncü cümle | A. İki konumlu: askerî birlikten yardım istendiğinde istenen kuvvetin **çapını** ve **görevde kalış süresini** kimin belirlediği. Bileşik "X – Y" şık; 2×2 ızgara + bir dış şık kuralına uyulur. | zor | cümlenin iki aktörünün yer değiştirmiş hâli; İçişleri Bakanlığı (11/D birinci cümle); Genelkurmay Başkanlığı (11/J: birliklerin çapı); Cumhurbaşkanı (11/D: birden çok il) | Tek konumlu sorulursa ("süreyi kim belirler") "vali" varsayılanı doğruyu verir: iki konum birlikte sorulmalı. "Koordine edilerek" kaydı şıkka taşınırsa şıklar uzar; kayıt kökte tek kez verilir ("öbürüyle koordine edilerek"). 11/J'deki Genelkurmay hükmü başka bir görevlendirme türüdür: kök "valinin askerî birlikten yardım istemesi" olgusuyla kilitlenir. | yok (md 11'in üç sorusu 11/C) |
| 2 | ◆ 11/D yedinci cümle; 11/J ikinci bent son cümle | M [K→K]. Koşul kökte: yardıma gelen askerî birlik belirli bir görevi polis ya da jandarmayla **birlikte** yapmaktadır. Sorulan: komuta, sevk ve idareyi kimin üstlendiği. | orta/zor | vali (işbirliği ve koordinasyonu belirleyen: aynı fıkra); mahallin en üst kolluk amiri (sezgi; partideki tek uydurma); Genelkurmay Başkanlığı (11/J); İçişleri Bakanının görevlendirdiği vali (11/D: birden çok il) | "İşbirliği ve koordinasyon" ile "komuta, sevk ve idare" ayrımı sorunun özüdür; kök "komuta, sevk ve idare" sözünü aynen taşır, "koordinasyon" demez. Müstakil görevlendirme (beşinci cümle) köke girmez. #1 ile aynı fıkra: #1'in açıklaması bu cümleyi, #2'nin açıklaması dördüncü cümleyi değerle yazmaz. | yok |
| 3 | ◆ 11/H birinci paragraf | Sn [K→K]. Koşul kökte: vali, kamu düzenine ilişkin bir tedbirin uygulanması için bir kamu kurumunun aracını istemiş, kurum talimatı yerine getirmemiştir. Sorulan: valinin bu durumda başvuracağı yol. | orta | ikinci paragrafın sonucu (işin resen tamamlattırılması); md 16 (görevlinin işten el çektirilmesi); md 17 (ilgili makama bildirme); md 66 (idarî para cezası) | Aynı paragrafın son cümlesi (zararın sorumlulardan tazmini) de metinde geçen bir sonuçtur: şık olursa iki doğru doğar; **tazmin şıkkı yazılmaz**, açıklamada anılabilir. Kurum adli ya da askerî olmamalı (kapsam dışı); kök "belediye" ya da "il müdürlüğü" gibi kapsam içi bir kurum seçer. | yok |
| 4 | ◆ 32/D (↔ 11/Ç) | Ş, A [K→K]. Sorulan: kaymakamın ilçedeki kolluk kuvvetleri mensuplarının yerini değiştirebilmesi için aranan koşul. Doğrudan soru; şıklar "koşul" uzayından. | orta/zor | 11/Ç'nin kalıbı (kendiliğinden değiştirir, sonra bilgi verir); İçişleri Bakanlığının onayı; ilçe idare kurulunun kararı (md 58); valiliğe teklif üzerine valinin emri (31/G kalıbı) | 31/D'deki "valinin muvafakati" şık olmaz: 32/D'nin sözcüğüyle ikiz kurar. "Geçici veya sürekli" ayrımı ölçülmez (ikisi de aynı kurala bağlı). Kök "jandarma" demez (2803 dipnotu). | [248] D (11/Ç doğru önerme) |
| 5 | ◆ 32/E (↔ 11/D, 31/B) | M, A [K→K]. Koşul kökte: kaymakam, ilçede çıkabilecek olayların emrindeki kolluk kuvvetleriyle önlenemeyeceği kanısına varmıştır. Sorulan: yardımı kimden isteyeceği ve ayrıca kime haber vereceği. Tek konumlu kurulursa ikinci unsur ("ayrıca kime haber verir") tercih edilir; birinci unsur kökte verilir. | orta | İçişleri Bakanlığı (11/D: valinin başvurduğu makam; 31/B: olağanüstü hâlde muhabere); komşu ilçe kaymakamları (uydurma; en çok bir); Cumhuriyet başsavcılığı; ilçe idare kurulu | "Yardım ister" fiilinin muhatabı cümlede valiye bağlıdır; askerî makamlar için fiil "haber verir"dir. Soru "askerî birlikten yardım ister" diye kurulursa metinle çelişir. İki unsur birlikte sorulacaksa ızgara kuralı. | yok |
| 6 | ◆ md 23 (↔ md 38) | Sn, A [K→K]. Koşul kökte: bir il idare şube başkanı, valinin resen verdiği emri mevzuata aykırı bulmuş ve bunu valiye yazmış, vali emrinde ısrar etmiştir. Sorulan: valinin yazılı emir vermenin **yanında** yapacağı iş. | orta/zor | il idare kuruluna bildirir (md 38'deki "üst makama bildirme" kalıbının il düzeyindeki yanlış karşılığı); md 22 (şube başkanıyla görüşüp inceleme); emrin uygulanmasını cevap gelinceye kadar durdurur (maddenin son cümlesinin tersi); İçişleri Bakanlığına bildirir (somutlaştırılmış uydurma: "ilgili merci"nin yerine tek bakanlık) | Anayasa md 137 bilgisi "yazılı emir → uygulanır" sonucunu verir; ölçülen unsur bunun dışındadır. Son cümle ("cevap gelinceye kadar…") ayrı bir soru olarak yazılırsa 137'den çıkar: yazılmaz. "İçişleri Bakanlığı" şıkkı, işin ait olduğu merci İçişleri ise doğruya dönüşür: kök "bir il müdürlüğüne ait iş" diye genel kalır ve şık "İçişleri Bakanlığının onayını bekler" biçiminde kurulur. Konusu suç olan emir köke girmez. | yok |

**Yedek (sırayla):**
- md 66, iki cümleyi ayırt etme: kök, kararı alan makamı ve olayın niteliğini sabitler; sorulan yaptırımın türü ve mercii. Koşul: orkestratör md 66'nın AYM durumunu doğrularsa. Kararı alan makam kökte **il idare kurulu** ya da **vali (toplumsal olay yok)** olur; "kaymakam + toplumsal olay" olgusu yazılmaz (olumsuz çıkarım).
- 11/H ikinci paragraf: kamuya açık alanlarda kurulacak sistemlere ilişkin valilik talebinin süresinde sonuçlandırılmaması. #3 KABUL alırsa yazılmaz (aynı şık takımı).
- md 16: valinin denetleme sırasında işten el çektirmesi; yalnız "sonrasında ne yapar" unsuru.

### `5442-p2` ilçe, askerî görevlendirme, kurul, ek madde (tavan 5; önerilen 4)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 11/I (↔ 11/H, 31/G, 32/D) | A [K→K]. Koşul kökte: kaymakam, ilçede can ve mal emniyetine ilişkin bir tedbirin uygulanması için belediyenin iş makinesinden yararlanmak istemektedir. Sorulan: bunun hangi usulle yapılabileceği. | orta/zor | valiliğe teklif, valilikten alınacak emir (31/G); valinin tasvibi (32/D); ilçe idare kurulu kararı; belediye meclisi kararı (5393 md 75) | p1 #4 ile şık takımı kesişir (32/D'nin koşulu burada çeldirici): iki soru aynı partide olmaz, aynı adaya art arda da gelmemeli. "Kaymakam şunu yapamaz" biçimine çevrilmez (§6). Kök (H)'nin amaç unsurunu ("kamu düzeni ve güvenliği veya can ve mal emniyeti") taşır. | [221] (kaymakam ↔ vali; başka yetki) |
| 2 | ◆ 11/J dördüncü bent | M [K→K]. Koşul kökte: Cumhurbaşkanı kararıyla görevlendirilen askerî birliğin terörle mücadele operasyonunda, güvenlik kuvvetlerinin elinden kaçan kişi bir konuta girmiştir ve gecikmesinde sakınca vardır. Sorulan: konuta kimin yazılı emriyle girilebileceği. | orta/zor | vali (11/J: koordinasyon ve gözetim); Cumhuriyet savcısı (CMK); mülkî amir (PVSK md 9); kolluk amiri (CMK md 119) | "Yirmi dört saat içinde hâkim onayı" ikinci konum yapılmaz (varsayılan). Kök "hâkim kararı alınamamıştır" demez (metinde bu koşul yok; koşul "gecikmesinde sakınca"). Amaç kaydı ("can veya mal güvenliği ya da yakalama") kökte kalır. Beşinci–yedinci bentler açıklamaya girmez. | banka 11/J usul sorusu (başka bent) |
| 3 | md 59 (↔ 5302 md 25, 5393 md 33) | A, Ş [K→K]. Koşul kökte: il idare kurulunda, kurul üyesi olmayan bir idare şubesine ait idarî bir iş görüşülecektir. Sorulan: o şubenin başkanının toplantıdaki konumu. | orta | oy hakkı olmaksızın görüş bildirir (5302 md 25, 5393 md 33: gerçek komşu hüküm); yalnız yazılı görüş sunar; toplantıya vali yardımcısı aracılığıyla katılır; md 64'ün kalıbı (toplantıda bulunamaz) | Madde "idari ve istişari işler" der; kök "kazai" işi anmaz. Unvan yazılmaz ("bir il müdürü" yeter; "il emniyet müdürü" ⚑). Bankadaki md 57 soruları kurulun asıl üyelerini basar: kökteki şube, o listede olmayan bir şube olmalı ve **adı verilmemeli**. | md 57 üyelik soruları (dört) |
| 4 | ◆ Ek 1 | M. Sorulan: sivil hava meydanı, liman ve sınır kapılarında görev yapacak mülki idare amirini kimin görevlendirdiği (ya da: bu yerlerde hizmet veren kuruluşların kime karşı sorumlu olduğu). | orta | İçişleri Bakanlığı (yerleri uygun gören makam: aynı cümle); Cumhurbaşkanı (yönetmeliği yürürlüğe koyan); Ticaret Bakanlığı; ilgili kuruluşun bağlı olduğu bakanlık | Arama emri, disiplin ve yazışma cümleleri köke ve şıklara girmez (§6). "İçişleri Bakanlığının uygun göreceği yerlerde" kaydı kökte verilirse İçişleri şıkkı zayıflar; verilmezse güçlü çeldiricidir: verilmez, açıklamada yazılır. İkinci biçim (sorumluluk) seçilirse doğru şık kökü yankılar; birinci biçim tercih edilir. | yok |

**Yedek (sırayla):**
- Ek 2: Bilgi Teknolojileri ve İletişim Kurumundan abone ve konum bilgisi istenebilen hâller ve sınırı; "sayılmamıştır" yerine koşul → kural (112'ye yapılan çağrıda hangi sınırla). Kolluk soruşturması olgusu çeldirici olur; "hâkim kararı" şıkkı yazılmaz ⚑.
- md 61: idare kurulunun toplanma yeter sayısı ve eşitlik. "Kazai" sözcüğü köke girmez; değeri düşük.

**Dışarıda (5442):** md 1–10, 11/A–C, 11/Ç, 11/E–G, 11/J birinci ve beşinci–sekizinci bentler, md 12–15, 17–22, 24–31, 32/A–Ç, 32/F, 33–37, 39–58, 60–65, 67–70, geçici maddeler.

### `5302-p1` (tavan 2; önerilen 2)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | md 18 son fıkra (↔ 5393 md 26) | A, M [K→K]. Koşul kökte: il genel meclisi, valinin sunduğu faaliyet raporundaki açıklamaları gereken çoğunlukla yeterli görmemiştir. Sorulan: yetersizlik kararı ve tutanağın gereği yapılmak üzere nereye gönderildiği. | orta/zor | Danıştay (5393 md 26: belediyedeki süreç; en güçlü çeldirici); Cumhurbaşkanlığı; Sayıştay (md 38: dış denetim); il idare kurulu | Çoğunluk (dörtte üç) kökte **verilmez** ve sorulmaz (bankada iki kez). "Sonuç ne olur" diye sorulmaz: kanun sonucu yazmaz ("gereği yapılmak üzere") ⚑. Gönderen ("meclis başkanı") ölçülmez. | 5393 md 26 hâkimlik vakası [149]; 5302 md 18 iki soru (yollar; üçte bir) |
| 2 | 21/3 (↔ 21/2, md 22) | M, A [K→K]. Koşul kökte: bir il genel meclisi üyesi seçilme yeterliliğini kaybetmiştir. Sorulan: üyeliğin düşmesine hangi usulle karar verildiği. Bileşik "bildiren – karar veren" şık kurulacaksa ızgara kuralı. | orta | meclisin üye tam sayısının salt çoğunluğu (21/2); İçişleri Bakanlığının bildirisi üzerine Danıştay (md 22); kendiliğinden sona erer (21/1); il seçim kurulu (uydurma; en çok bir) | Tek konumlu ("kim karar verir") sorulursa "Danıştay" varsayılanı doğruyu verir: ölçülen unsur **bildiren makam**dır; karar mercii kökte verilir. md 22 ile fark tek sözcüktür; iki şık birbirinin yanında durur, bu istenen ayırt etmedir. | md 21 "değildir" sorusu; md 22 üç soru |

**Yedek:** 38/3 ↔ 5393 55/3 (idarî işlemleri bakanlık dışında kimin denetleyebildiği; ince fark, değer düşük) · md 70 ↔ 5393 md 84 (aykırılık hâlinde uygulanacak kanun; kök "il özel idaresinin sorumlu ve yetkili kılındığı hizmet" kaydını taşır; atıf sorusu).

**Dışarıda (5302):** kalan bütün maddeler.

### `5393-p1` (tavan 5; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 51/2 (+ 51/1) | Sn, K [K→K]. Koşul kökte: bir kişi, görevini yapan belediye zabıta memuruna karşı gelmiştir. Sorulan: Kanun'un bu kişinin cezalandırılması için koyduğu ölçü. | orta | belediye encümenince idarî para cezası (34/e); Kabahatler Kanunu'ndaki emre aykırı davranış; belediye meclisi kararlarına aykırılık yaptırımı; "Devlet memuruna karşı gelenler gibi" (yakın ama metinde olmayan ifade: en çok bir) | Ceza miktarı ve suç tipi (TCK md 265) ⚑: açıklama ve şık TCK maddesi anmaz. "Karşı gelme"nin cebir içerip içermediği köke girmez; kök Kanun'un sözünü kullanır. 51/1 ayrı soru olarak yazılırsa (zabıtanın uyguladığı emir ve yasakları hangi organ alır) varsayılanla çözülür: yazılmaz. | yok (5326 bankasındaki zabıta mercii soruları başka kural) |
| 2 | ◆ 57/4 (↔ 57/1) | A, M [K→K]. Koşul kökte: belediye hizmetlerinin aksatılmasının terör olaylarıyla mücadeleyi olumsuz etkilediği ileri sürülmektedir. Sorulan: bu durumu kimin belirlediği. | orta/zor | sulh hukuk hâkimi (57/1; en güçlü çeldirici); İçişleri Bakanı (57/1: isteyen makam); asliye hukuk mahkemesi (57/3: itiraz mercii); il idare kurulu | 57/5'teki el koyma mercii köke ve şıklara girmez (yedekle aynı takım). Hizmetin kime yaptırıldığı (kurum listesi) ölçülmez. Kök yargı kararını ima etmez. | 5302 md 40 öncüllü sorusu (57/1–2'nin aynası) |
| 3 | 45/1 a–b (↔ md 40, md 46) | A [K→K]. Koşul kökte: belediye başkanı, terörle bağlantısı olmayan bir suçtan tutuklanmıştır. Sorulan: meclisin bu durumda kimi seçeceği (ya da görevin nasıl doldurulacağı). | orta | 45/1-a'nın sonucu; md 46 (İçişleri Bakanı ya da valinin görevlendirmesi: bankada); md 40 (başkanın kendi görevlendirdiği vekil); md 44 (Danıştay kararıyla sıfatın sona ermesi) | 45/2 istisnası kök olgusuyla dışarıda bırakılmalı ("terör veya terör örgütlerine yardım ve yataklık suçları dışında"); bu kayıt yazılmazsa iki doğru doğar. Oylama turları ve "on gün" ölçülmez. Güncel olay çağrışımı yapan yer adı yazılmaz. | md 45 (on gün); md 46 (görevlendirme) |
| 4 | 75/c son cümle | M, İ [K→K]. Koşul kökte: belediye, kamu yararına çalışan dernek ya da vergi muafiyeti tanınmış vakıf **olmayan** bir dernekle ortak hizmet projesi yapmak istemektedir. Sorulan: meclis kararına ek olarak aranan izin. | orta | Çevre, Şehircilik… bakanlığı izni (md 74: bankada iki kez; ad ölçülmediği için şık "ilgili bakanlık" diye yazılır); İçişleri Bakanlığı; il genel meclisi; belediye encümeni | Şıkta bakanlık adı ayırt edici olmaz (§6). 75/son fıkradaki AYM iptali ve 5253 md 10 açıklamaya girmez. "Kamu yararına çalışan dernek" statüsünü kimin verdiği ⚑. | md 74 iki soru (başka izin) |
| 5 | 81 son cümle | M. Sorulan: cadde, sokak, meydan ve parklara ad verilmesine ilişkin meclis kararının neyle yürürlüğe girdiği. | orta | belediye başkanının onayı; encümen kararı; valinin görüşü üzerine İçişleri Bakanlığının onayı (md 10: belde adı; bankada); kesinleşmeyle kendiliğinden (md 23) | Çoğunluk oranları (salt çoğunluk; değiştirmede üçte iki) ölçülmez; kökte de verilmez. md 23'teki "mülkî idare amirine gönderilmeyen karar yürürlüğe girmez" kuralı ayrı bir kuraldır (gönderme ≠ onay): açıklama ikisini karıştırmaz, şıklarda "gönderilmesiyle" ifadesi yazılmaz. | md 18 soruları (ad verme yetkisi); md 10 sorusu |

**Yedek (sırayla):**
- 57/5: terör ve şiddet olaylarına destek amacıyla kullanılan belediye taşınırlarına kimin el koyduğu; #2 yazılmazsa onun yerine. İkisi birlikte yazılmaz.
- 45/2: terör bağlantılı hâllerde başkan vekilinin nasıl belirlendiği. Yalnız lafız; güncel tartışma konusu olduğu için yayın kararı insanındır ve gözcü ayrıca işaretler.
- 13/1 ve 13/3: hemşehrilik ölçütü. PAEM değeri düşük.
- md 26 gensoru: imza, gündeme alma, bekleme süresi. Sayı ezberi.

**Dışarıda (5393):** kalan bütün maddeler.

**Parti arası temas.**
- 5442-p1 #4 ↔ 5442-p2 #1: 32/D'nin koşulu ikincisinde çeldirici. Ayrı partide; açıklamalar birbirinin değerini yazmaz.
- 5442-p1 #1 ↔ #2: aynı fıkra, farklı cümle.
- 5442-p1 #3 ↔ yedek 11/H ikinci paragraf: aynı şık takımı.
- 5442-p2 #3 ↔ 5302 md 25, 5393 md 33: mahalli idare kanunlarının kuralı çeldirici; o iki hüküm yuva değil.
- 5302-p1 #1 ↔ 5393 md 26: bankadaki [149] çeldiriciyi verir.
- 5393-p1 #2 ↔ 5302 md 40 sorusu: çeldiriciyi verir.

**Toplam.** 17 yuva: 5442 10 (6 + 4), 5302 2, 5393 5. Beklenen KABUL 9–12.

## §8 Kanuna özgü kurallar

### Üretici kuralları

1. **Üretimden önce benzer taraması.** Her yuva için maddesiz İdare Hukuku havuzunda (`benzer-ara`) şu sözcüklerle arama yapılır: "askerî birlik", "kıdemli komutan", "iş makinesi", "tasvib", "yardım ister", "birlik komutanı", "idare kurulu" + "oya katıl", "sınır kapı", "zabıtaya karşı", "yetersizlik", "seçilme yeterli", "başkan vekili", "ortak hizmet projesi", "ad verilmesi". Eşleşen yuva boş kalır.
2. **Kök.** "5442 sayılı Kanun'a göre," (ya da "5302 sayılı…", "5393 sayılı…") ile açılır. Fıkra harfi ve madde numarası yazılmaz. Kaymakam yuvalarında kök "ilçede" sözünü taşır.
3. **Unvan.** "Vali muavini", "bucak müdürü", "sicil amiri" yazılmaz. Vali yardımcısı gerekiyorsa şık olarak yazılabilir, ama ölçülen unsur olmaz. Jandarma personeli yer değiştirme sorusunda anılmaz.
4. **Bakanlık adı.** Doğru şık bir bakanlık olamaz (5442 Ek 1'de İçişleri Bakanlığı yalnız çeldirici). Çeldirici bakanlık gerekiyorsa "İçişleri Bakanlığı" yazılır; 5393'te ad taşımayan "ilgili bakanlık" biçimi kullanılır.
5. **Vali ↔ kaymakam.** Bir soruda yalnız birinin kuralı ölçülür; öbürünün kuralı en çok bir şıkta çeldirici olur. "Kaymakam yapamaz" doğru şıkkı yazılmaz.
6. **Disiplin ve sicil.** Uyarma, kınama, aylıktan kesme, sicil amirliği hiçbir şıkta geçmez.
7. **Sayılar.** "On beş gün" hiçbir şıkta doğru değer olmaz. TL ve nüfus eşiği yazılmaz. 11/J'deki "yirmi dört saat" kök olgusu olabilir, şık dizisi olmaz.
8. **Komşu kanun.** PVSK md 9, CMK md 119, Kabahatler md 32, Anayasa md 137 çeldirici kaynağı olabilir, ama şıkta kanun adı anılmaz; açıklama yalnız 5442'nin (5302, 5393'ün) kendi cümlesine dayanır.
9. **Açıklama.** Aynı partideki başka yuvanın değerini yazmaz (özellikle 11/D'nin iki cümlesi; 32/D ↔ 11/I). AYM kararı, Danıştay şerhi, 2803 dipnotu açıklamaya girmez.
10. **Vaka.** En çok parti başına iki; yer adı ve kişi adı yok; 5393 #3 ve 5442-p2 #2'de güncel olay çağrışımı yapan ayrıntı yok.
11. **`sourceLabel`.** "Mevzuat türetimi — 5442 md 11", "… md 32", "… md 23", "… md 59", "… Ek md 1"; "Mevzuat türetimi — 5302 md 18", "… md 21"; "Mevzuat türetimi — 5393 md 51", "… md 57", "… md 45", "… md 75", "… md 81".

### Gözcü kontrol listesi

1. Doğru şık resmî metnin bugünkü cümlesinde sözcük olarak bulunuyor mu (özellikle 11/D "çap" ve "süre" cümlesi 4897 ile değişik hâliyle; 11/H ve 11/I 6638 metni; 11/J 6722 metni; 5393 57/4 ve 75/c)?
2. Şüpheli hükümlerden biri (5442 md 5–7, 13/C, 31/I, 42/E; 5302 15/2–3; 5393 md 4, 11, 12, 23/5) kökte, şıkta ya da açıklamada geçiyor mu? Geçiyorsa RED.
3. Kör çözümde "vali" ya da "kaymakam valiye sorar" varsayılanıyla bulunan soru var mı (özellikle 5442-p1 #1 tek konumlu kurulmuşsa, #5, 5442-p2 #4)?
4. 5442-p1 #2'de "koordinasyon" ile "komuta" aynı şıkta birleşmiş mi; #3'te "tazmin" şıkkı var mı; #4'te "muvafakat" ile "tasvip" ikizi var mı?
5. 5442-p2 #2'de doğru şık yalnız emri veren makamı mı ölçüyor; "hâkim onayı" ikinci konum olmuş mu?
6. 5442-p2 #3 ve md 23 yuvasında somut unvan (il emniyet müdürü) yazılmış mı?
7. 5302-p1 #1'de "sonuç" (görevden alma, düşme) uydurulmuş mu; #2'de bildiren makam mı ölçülüyor?
8. 5393-p1 #3'te 45/2 istisnası kök olgusuyla dışarıda mı; #4 ve #5'te bakanlık adı ayırt edici mi; #1'de TCK maddesi anılmış mı?
9. Parti düzeyi: bakanlık doğru şık 0; TL ve nüfus 0; "on beş" doğru değer 0; olumsuz kök en çok bir (bu raporda olumsuz köklü yuva yok); vaka ≤2.
10. Ayna denetimi: 5442-p1 #3 ile 11/H ikinci paragraf yedeği, 5393 #2 ile 57/5 yedeği birlikte yazılmış mı?

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

1. **5442 md 13/C, 31/I, 42/E: mülki amirin disiplin cezası yetkisi.** Resmî metnin [15], [19], [22] dipnotları Danıştay 5. Dairesinin 30/6/1977 tarihli kararını aktarır: bent, 657 sayılı Kanun karşısında 30/11/1970'ten beri "uygulanma imkânını kaybetmiştir". Bankada bu bentleri ölçen dört yayında soru var (md 13 "beş gün"; md 31 uyarma ve kınama öncüllüsü; iki "yanlıştır" sorusunda doğru önerme). Hepsi resmî sınav sorusu (MEB 2023–2024, Adalet GYS 2025); sınavlar hükmü yürürlükte sayarak sormuş. Banka metninde dipnot yok. Karar kullanıcıda: sorular kalabilir (resmî anahtar korunur), ama açıklamalarına şerh düşmek gerekebilir.
2. **5442 md 5/2, 6, 7.** Banka "Mülga" yazıyor. AYM 7/12/2023, E. 2018/117, K. 2023/212 bu hükümlerin yürürlükten kaldırılmasını iptal etti; resmî metin hâlâ "Mülga" gösteriyor ve yalnız dipnot düşmüş. Hükümlerin bugünkü durumu resmî sayfadan anlaşılmıyor. Bankada bu fıkralara dayanan soru yok.
3. **5442'de eskimiş kurumlar bankada soru olarak duruyor.** Sicil amirliği (md 18, 34: iki soru, biri Kasım 2025 Adalet GYS), bucak meclisi (md 53), idare kurulu üyelerinin eski unvanları (md 57, 58: beş soru). Resmî sınav kökenli; bilgi notu.
4. **5442 dört şıklı sorular.** Altı kayıt dört şıklı (md 1, md 2, md 9, md 36, md 53, md 57; İçişleri GYS ve Misyon kökenli). 5393'te üç (md 6, 28, 47), 5302'de bir (md 3). Beş şık kuralı gereği hatırlatma.
5. **5302 md 15.** AYM iptalinden sonra ikinci fıkra "(…)" ile kesik, üçüncü fıkra yok; valinin iade ettiği kararda meclisin ısrarı ve sonrası düzenlenmemiş. Bankadaki iki soru yalnız "beş gün" ve "yedi gün içinde iade"yi ölçüyor; sorun yok. 5393 md 23'ün "ısrar – on gün" kuralının 5302'ye taşındığı bir soru bankada görülmedi.
6. **5302 md 55/2 ↔ 56/2.** Kapatma süresi bir fıkrada "üç günden yedi güne kadar", ötekinde "üç güne kadar". Bankadaki vaka ([130]) beş günlük kapatmayı sorarak çakışmadan kaçınmış.
7. **5393 Geçici Madde 5 bankada yok.** Resmî metinde var (başlığı "Gecici" yazımıyla bozuk). 2005 tarihli, süresi dolmuş takas ve mahsup hükmü; soru değeri yok, ama banka metni eksik.
8. **5393'te bakanlık adı.** Metin "Çevre ve Şehircilik Bakanlığı" der (7153; yalnız md 68 güncellenmiş). Bankadaki dört soru doğru şıkta bakanlığın bugünkü adını kullanıyor (resmî sınavlar öyle sormuş). Metinle soru arasındaki ad farkı bilinçli; bilgi notu.
9. **Konu etiketi.** 5302 konusundaki "5018 sayılı Kanun'da … mahallî idare tanımı" sorusu ([124]) 5302 sorusu değildir.
10. **Doğrulanamayanlar.** (a) 5442 11/C ikinci paragraf ve md 66 ikinci cümle hakkında AYM kararı bulunup bulunmadığı (resmî sayfada şerh yok). (b) 2803 md 25 karşısında 11/Ç ve 32/D'nin jandarma personeline uygulanıp uygulanmadığı. (c) Maddesiz İdare Hukuku havuzunun (446 soru) kitap ve deneme kökenli kısmında bu raporun yuvalarına değen soru olup olmadığı.
