# Üç yönetmelik: sınav ve kaynak analizi (ÖGH Yön. · Rütbe Terfi Yön. · 5233 Yön.)

Doc 39, tur 20, grup C, 3 Ara 2026. Analist raporu; soru yazılmadı. Kaynaklar:
- `mevzuat/ogh-yon.txt` (57 başlık), `mevzuat/rutbe-yon.txt` (46), `mevzuat/5233-yon.txt` (32); `-notlar.txt` dosyaları ("konsolide metin" satırları atlandı);
- kendi konusunda soru: üçünde de 0. Başka konuda adıyla anan: ÖGH 1, Rütbe 2, 5233 Yön. 1. Çakışma: ÖGH 273 satır (≈38 soru), Rütbe 346 satır (≈49 soru, 36'sı 3201), 5233 Yön. 5 soru;
- komşu taban: `5188.txt` + `5188-mevcut-sorular.txt` + `5188-diger-konu-sorulari.txt` (23), `aday/5188-p1/p2` kararları (15 KABUL); `3201.txt` md 55, Ek 30, Ek 31 ve `3201-mevcut-sorular.txt`; `5233.txt`, `aday/5233-p1` kararları (4 KABUL), `13-ek-5233-2860-5253.md`; `arama.txt` md 21–25 ve `arama-mevcut-sorular.txt`; `atama.txt` md 23;
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt` (grep: özel güvenlik, rütbe, terfi, 5233, zarar tespit).

**Resmî metin.** Üç yönetmelik ve iki dayanak kanun mevzuat.gov.tr'den 3 Ara 2026'da indirildi:
- ÖGH Yön. `MevzuatTur=7&MevzuatNo=7190&MevzuatTertip=5` (numara sitenin arama kutusundan bulundu; İçişleri Bakanlığı yönetmeliği, RG 7/10/2004-25606);
- Rütbe Terfi Yön. `MevzuatTur=3&MevzuatNo=20157685` (BKK 2015/7685; RG 10/5/2015-29351);
- 5233 Yön. `MevzuatTur=3&MevzuatNo=20047955` (BKK 2004/7955; RG 20/10/2004-25619);
- 5188 (`Tur=1, Tertip=5`) ve 3201 (`Tur=1, Tertip=3`) dipnot ve cetvelleri için.

HTML düz metne çevrildi ve banka metniyle madde madde, sözcük sözcük betikle karşılaştırıldı. Betik, indirilenler ve fark dökümleri: `/private/tmp/claude-501/-Users-ahmetcnd--claude-spares-spare-YiBCgh/82d3989b-8875-416c-b3ad-23ccc4ccfa1e/scratchpad/analist-c/` (`betik/karsilastir.py`, `fark-ogh.txt`, `fark-rutbe.txt`, `fark-5233.txt`, `*-resmi.txt`, `indirilen/`).

**İşaretler** (5326 raporuyla aynı). Açı: **S** süre/sayı · **M** merci · **Ş** şart · **İ** istisna · **K** kavram/kapsam · **Sn** sonuç · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **◆** kolluğun sahada uyguladığı ya da kolluğa doğrudan değen hüküm. **✱** aynı değer başka fıkrada da geçer. **⚑** metin dışı bilgi. **[K→K]** koşul → kural.

---

## §0 Özet

| Metin | Kendi konusu | Komşu bankada ilgili | Resmî sınavda | PAEM'in bakışı | Dürüst yuva | Beklenen KABUL |
|---|---|---|---|---|---|---|
| ÖGH Yön. | 0 | 5188 konusunda 15 KABUL + 1 eski; GK'da 7 (5188 adıyla, resmî); AÖAY md 21/23/25'te 4; ÖGH Yön. adıyla 1 (resmî, Adalet GYS 30/11/2025, md 28/2) | yalnız GYS/GK (6 soru 5188 + 1 Yön.) | kolluğun özel güvenlikle kesiştiği hükümler: geçici izin, üst araması, suça el koyma sonrası, silah ve fişek, denetim sonucu | 11 (p1 6, p2 5) | 6–7 |
| Rütbe Terfi Yön. | 0 | 3201 md 55'te ≈20 soru (bekleme, kıdem, kurul üyeleri, ay, emeklilik), Ek 30 ve ikinci bölgede 2, md 85'te 3 | 3201 md 55: 7 resmî ([46]–[50], [58], [59]); PAEM 8 [50] bekleme süresi | polis amirinin kendi terfiini belirleyen usul: kurul kararının türleri, durdurma, sınav itirazı, mazeret, sonuçların geçerliliği | 10 (p1 4, p2 6) | 5–6 |
| 5233 Yön. | 0 | 5233 konusunda 4 KABUL (md 2/3, 10/1+7/c, 12/2–4, 4/2–4) + İçişleri GYS 3 resmî ([90] üç ay, [91] yönetmelik, [92] bilirkişi/gider/altı ay/dava süresi); 3713'te 1 Doc 39 | İçişleri GYS 3 | komisyonun usulü; tek ◆ hüküm bilirkişi yasağı | 5 (p1) | 2–3 |

- **Toplam: 26 yuva, beklenen KABUL 13–16.** Bundan fazlası ya kanunu yineler (5188, 3201 md 55, 5233 sorusu olur), ya eskimiş metne, ya da kolluğa dokunmayan kurum içi işleyişe dayanır (09 orkestratör kuralı 23 Kas/7).
- **ÖGH Yön.** Yönetmeliğin çoğu kanunun yinelemesi ya da eğitim/sınav ayrıntısıdır (md 31–42, 2024–2025'te üç kez değişti). Yönetmeliğe özgü ve kolluğa değen hükümler: md 9 (geçici ve acil izin usulü), 10 (sözleşme bildirimi), 12 (koruma planı; 2024), 14/2 (kamuya açık alanda üst araması), 16 (el koyma sonrası), 22/1 (üniforma onayı), 24–30 (silah, fişek, devir), 45/3 (iptal mercileri).
- **Rütbe Terfi Yön.** Kanundaki terfi kuralı (bekleme süreleri, kıdem, mart/mayıs/haziran, kurul üyeleri, beş yıl ve altı yıl kuralları) bankada dolu ve yönetmelik onu kelimesi kelimesine yineliyor; yuva yalnız kurul kararlarının türünde, durdurmada, sınav usulünde açılır.
- **5233 Yön.** 32 maddenin ≈24'ü Kanunun aynısıdır (Kanun md 2, 4–17'nin karşılığı). Yönetmeliğe özgü kalan: bilirkişi istisnası (10/1), karar usulü (13/1), sekreterya istisnası (14/3), süre başlangıcı (8/4), toplanma (9), keşif (11). Kolluk bağı zayıf; boş kalması dürüst sonuçtur.
- **Metin.** Üç banka metni de resmî gövdeyle aynı (fark yalnız başlık ve dipnot işaretleri); ama: Rütbe metninde **yedi dipnot artığı gövdeye karışmış**; Rütbe 10/1 ve 11/ğ'nin kanun karşılığı AYM'ce kısmen iptal; 5233 Yön. 8/1 ve 7/a'daki "mirasçılar" ibaresinin kanun karşılığı (Kanun 6/1) AYM'ce iptal; 5233 Yön. 22/1–2 mülga bir yönetmeliğe atıf yapıyor; ÖGH 13/1 mülga 5149'a atıf yapıyor. Ayrıntı aşağıda.
- **Danıştay iptalleri:** üç yönetmelik için web araması sonuç vermedi; Danıştay karar arama sistemine erişilmedi. **Doğrulanamadı.** mevzuat.gov.tr metinlerinde iptal şerhi yok.

---

## Metnin durumu (BAĞLAYICI)

### M1. Erişim ve karşılaştırma

| Metin | Banka ↔ resmî | Resmî metnin son değişikliği | Son üç yılda (Ara 2023 →) |
|---|---|---|---|
| ÖGH Yön. | 50 madde + Ek 1–2 + Geçici 1–5 + 48–50: gövde sözcük sözcük aynı; banka "(Değişik: RG-…)" şerhlerini taşıyor. md 18–19 bankada ters sırada (biçim). | RG 17/7/2025-32958 | **5/7/2024** (md 12 değişik; md 33 ibare ve ek fıkralar) · **22/10/2024** (md 43'e ek fıkra) · **4/7/2025** (md 33, 34, 35, 37/2, 39, 41 değişik; Ek 2 eklendi) · **17/7/2025** (md 39'a üç ek fıkra; Ek 1 ibareleri). 2026'da değişiklik bulunamadı (web araması). |
| Rütbe Terfi Yön. | 43 madde + Ek 1 + Geçici 1–2: gövde aynı; **bankada 7 yerde resmî dipnot metni gövdeye karışmış** (Şüpheli 1). | RG 28/5/2020-31138 (CK 2581) | Yönetmelikte yok. Dayanak 3201 md 55'te: **AYM 9/5/2024, E.2023/127, K.2024/105** (RG 5/7/2024) ve **7587 (24/6/2026)**: oran tablosu değişik, Geçici 30 mülga, Geçici 32 eklendi. |
| 5233 Yön. | 31 madde + 22/A: gövde aynı. | BKK 4/6/2018-2018/11862 | Yönetmelikte yok. Dayanak Kanunda: **AYM 10/7/2025, E.2024/116, K.2025/151** (md 6/1 "veya mirasçılarının"; yürürlük 10/9/2026; `5233-yon-notlar.txt` md 8). |

### M2. Dayanak kanundaki değişikliğin yönetmeliğe etkisi (yuva AÇILMAZ)

| Yönetmelik hükmü | Kanundaki karşılık ve değişiklik | Sonuç |
|---|---|---|
| Rütbe 10/1 ikinci cümle (üç yıl sınırı) ve 11/ğ | 3201 md 55'teki karşılık cümle, "yurt dışı misyon koruma" ibaresi yönünden AYM'ce iptal (dipnot [23]). Yönetmelik değiştirilmedi. Banka 3201 metninde iptalin izi yok (yalnız "23" işareti). | 10/1 ve 11/ğ hiçbir soruda, şıkta, açıklamada yok. "Yurt dışı misyon koruma" süresi terfi sorusuna girmez. |
| Rütbe 10/2 ikinci cümle (ilk derece amirlik eğitimi sınavına başvuru şartı) | 3201 md 55 (7196, 2019): "meslekte fiilen iki yılını dolduran lisans mezunu polis memurları"; yönetmelik başka şart ("rütbede fiilen" + performans) sayıyor. | gerilimli (09 kural 23 Kas/3); yuva yok. |
| Rütbe md 7 (komiser yardımcılığını kazanma) | 2019 sonrası usul kanunda ve ayrı düzenlemede; yönetmelik eski kurum adlarıyla (Polis Amirleri Eğitimi Merkezi; EGM adına diğer yükseköğretim) | eskimeye açık; yuva yok. |
| Rütbe 12/1-d ve 12/2 (ikinci bölge şartı; Atama Yön. md 23/7 atfı) | Atama Yön. md 23 2022 ve 2023'te başlığıyla değişti (`atama.txt` 369 vd.); atfın bugün aynı içeriği gösterdiği **doğrulanamadı**. 3201 Ek 30 ve ikinci bölge bankada 2 soru. | yuva yok. |
| Rütbe 13 (kıdem: "puanlarının ortalaması") | 3201 md 55: "performans değerlendirme puanı yüksek olanlar" | lafız farkı; zaten kanun sorusu, bankada dolu. Yuva yok. |
| 5233 Yön. 7/a, 8/1 ("mirasçılar") | Kanun 6/1'de "veya mirasçılarının" iptal (10/9/2026'dan beri). Kanun 5/a'da "mirasçıları" duruyor. | mirasçının başvurusu, süresi, veraset ilamı: soru, şık, açıklamada yok. |
| 5233 Yön. 8/4 ikinci cümle (süre uzatma: "komisyon kararı ve vali onayı") | Kanun 6/3: "vali tarafından" | uzatma mercii sorulmaz (iki doğru). Süre değeri bankada ([92] C). |
| 5233 Yön. 10/2 ("ailesinin") | Kanun 6/5: "eşlerinin" | lafız farkı; yuva yok (Şüpheli 7). |
| 5233 Yön. 6/1–2 (avukat üyeyi baro yönetim kurulu bildirir) | Kanun 4/2'ye 7249 (2020) ile eklenen cümleler: birden fazla baro olan illerde eşit ve dönüşümlü temsil, usul TBB yönetmeliğinde. Yönetmelik güncellenmedi. | avukat üyenin bildirimi ve süresi sorulmaz. |
| 5233 Yön. 21/4, 31 ("Bakanlar Kurulu") | Kanun 9/4: "Cumhurbaşkanı" | eski organ; sorulmaz. |
| ÖGH 17/son, 21/2 (şartın kaybı → kimlik ve izin iptali) | 5188 md 11'deki "…bu şartlardan herhangi birini sonradan kaybettiği…" ibaresi AYM 24/9/2024, E.2024/65, K.2024/163 ile 10/1-d-3 yönünden iptal (resmî dipnot [6]). 5188 md 10, 7533 (30/11/2024) ile değişti (HAGB). Banka 5188 metni 7533'ü işlemiş. | şartın kaybı ve iptal sonucu sorulmaz. |
| ÖGH 43/2 (2024: Bakanlık adına denetimi JGK ve EGM merkez birimleri yapar) | 3201 Ek 31: 5188 denetimlerini Bakanlık adına **polis müfettiş ve başmüfettişleri** yapmaya yetkilidir (yürürlükte) | iki doğru riski; yuva yok (Şüpheli 4). |

### M3. Yönetmelik metnindeki eski ya da kaynağı kalmamış atıflar

| Hüküm | Atıf | Bugün | Kullanım |
|---|---|---|---|
| ÖGH 13/1 son cümle | 5149 sayılı Spor Müsabakalarında Şiddet ve Düzensizliğin Önlenmesine Dair Kanun | 6222 ile yürürlükten kalktı (2011) ⚑ | spor güvenlik kurulu yetkisi sorulmaz |
| ÖGH 25/1, 30/2 | Makine Kimya Endüstrisi Kurumu | şirketleşti ⚑ (doğrulanmadı) | doğru şık olmaz |
| ÖGH 30/3 | Bölge Kriminal Polis Laboratuvarları | ad güncelliği doğrulanmadı | doğru şık olmaz |
| ÖGH 46/2–3 | mal müdürlüğü, defterdarlık, Maliye Bakanlığı, 6183 | 5326 md 17 tahsil rejimiyle uyumu doğrulanmadı ⚑ | 46/2–3 sorulmaz |
| ÖGH 43/3 | 97/9707 sayılı BKK yönetmeliği | güncelliği doğrulanmadı | sorulmaz |
| 5233 Yön. 20/1 | Çevre ve Şehircilik; Gıda, Tarım ve Hayvancılık; Gümrük ve Ticaret müdürlükleri (2014 adları) | bakanlıklar 2018'de yeniden adlandı ⚑ | hasar raporu mercii sorulmaz |
| 5233 Yön. 22/1–2 | 30/3/2013 tarihli Özürlülük Ölçütü… Yönetmeliği | 2019'da Erişkinler İçin Engellilik Değerlendirmesi Hakkında Yönetmelik ile yürürlükten kalktığı biliniyor ⚑ (bu turda resmî kaynakla doğrulanmadı) | 22/1–2 sorulmaz |
| 5233 Yön. 26/2, Kanun 13/2 | "ellibin Yeni Türk Lirası" | TL eşiği | yasak (para tutarı) |
| Rütbe 18/1 | "Özel Güvenlik Denetleme Başkanı" | 3201 md 55 YDK fıkrası da aynı adı taşıyor; md 40'ta 2020'de "Başkan" oldu | YDK üyeliği zaten kanun sorusu; sorulmaz |

### M4. Ad kuralı (kök)
- ÖGH: resmî ad "Özel Güvenlik Hizmetlerine Dair Kanunun Uygulanmasına İlişkin Yönetmelik". Resmî GYS sorusu bu adla açılmış. Kısa ad önerisi yok; kök tam adla açılır.
- Rütbe: resmî ad "Emniyet Hizmetleri Sınıfı Personeli Rütbe Terfileri ve Değerlendirme Kurullarının Çalışma Usul ve Esaslarına İlişkin Yönetmelik". Bankadaki konu adı ("Emniyet Rütbe Terfileri ve Değerlendirme Kurulları Yönetmeliği") resmî ad değildir. Kök: "Rütbe Terfileri ve Değerlendirme Kurullarının Çalışma Usul ve Esaslarına İlişkin Yönetmelik'e göre," (ad kısaltmasının kararı orkestratörde; Şüpheli 2).
- 5233 Yön.: "Terör ve Terörle Mücadeleden Doğan Zararların Karşılanması Hakkında Yönetmelik'e göre,". Kanun adıyla ("5233 sayılı Kanun'a göre") açılan soru kanun sorusudur; yönetmeliğe özgü hüküm Kanun adıyla sorulursa cevap Kanunda yoktur.

---

## §1 Resmî sorular (kısa)

| No | Sınav | Hüküm | Açı | Not |
|---|---|---|---|---|
| idare [17] | Adalet GYS 30/11/2025 | ÖGH Yön. 28/2 (2022 ek fıkra): belgenin rengi, şekli… | M | Yönetmeliğin sorulmuş tek hükmü; cevap varsayılan (İçişleri). Bankada GK konusunda. |
| idare [9]–[16] | Adalet/MEB GYS | 5188 md 4, 8, 10, 11/2, 20/e | M, Ş, S, TL | bankada |
| polis [46]–[50], [58], [59] | Misyon 2020/2023, **PAEM 8** ([50]) | 3201 md 55 | S, M, K | bekleme tablosu iki kez; kurullar ve ay; kıdem. Yönetmeliğe özgü usul hiç sorulmamış. |
| polis [90]–[92] | İçişleri GYS | 5233 md 13/1, 4 son, 6 | S, işlem türü, önerme | [92] "başvurunun süresi…" önerme sorusu dört kanun cümlesi. |

**Çıkarım.** PAEM bu üç yönetmeliği hiç sormadı; Rütbe'nin kanun karşılığını PAEM 8'de bir kez (bekleme süresi) sordu. GYS'ler yönetmeliklerden merci ve kanun cümlesi soruyor. Yuva değeri, kolluğa ya da polis amirinin kendi statüsüne dokunan usuldedir.

---

## §2 Komşu bankada ölçülenler (yeni soru bunları yinelemez, cevabıyla çözülmez)

### ÖGH ↔ 5188 (+ GK, AÖAY)
| Hüküm | Bankadaki açı | Yönetmelikteki karşılığı |
|---|---|---|
| 5188 md 3/1 (geçici/acil izin, komisyon kararı aranmaz) | para nakli izni usulü (5188-p1-01) | ÖGH 9/1 — yineleme; 9/2–5 kanunda yok |
| md 4 komisyon (oy çokluğu, eşitlik, çekimser, temsilci üye) | önerme (5188-p1-02); başkan (GK); üye olmayan (GK) | ÖGH 5/1–2 — yineleme; yalnız toplantı yeter sayısı kanunda yok |
| md 5 öğrenim | 5188-p1-04 | — |
| md 7 yetkiler; md 7/g emanet şartı | öncüllü (p1-05); 7/g (p2-05); GK "terminalde kimlik sorma"; AÖAY md 21 iki soru | ÖGH 14/1 (önleyici arama) — yineleme |
| md 8 silah: teçhizatı kim temin eder; silahlı çalıştırılamayan yerler | p1-06; GK; komisyonun silah azamisini belirlemesi (eski) | ÖGH 24–30'un kanunda olmayan kısmı açık |
| md 9 görev alanı | p1-07 | ÖGH 27/son — yineleme |
| md 10 şartlar | p1-08; GK | ÖGH 17 — yineleme |
| md 11 güvenlik soruşturması, çalışma izni | p2-03 | ÖGH 17/2–3, 21/2 |
| md 12 kimlik kartı | p2-02 | ÖGH 21/1 — yineleme |
| md 13 kıyafet, md 14 eğitim muafiyeti | p1-09; p2-01 | ÖGH 17/5–6, 22 |
| md 19–20 suç ve İPC | p1-10, p1-11; GK (TL) | ÖGH 45/2, 46 |
| md 22 denetim | p1-12 | ÖGH 43/1 — yineleme |
| 12/3 bildirim süresi (on beş gün) | GK | ÖGH 8/6, 20 ✱ |
| AÖAY md 21, 23, 25 | özel güvenlik yetkileri; spor alanı araması (mülki amir izni); rıza yoksa giremez; cinsiyet kuralı (2 soru) | ÖGH 14/2–3 |
| ÖGH 28/2 | Adalet GYS (GK konusunda) | — |

### Rütbe ↔ 3201 md 55
Bankada (çakışma dosyası satır 47–194; ≈20 soru): rütbe sırası ve bekleme tablosu (4), kıdem ölçütleri (2), kıdemin duyurulduğu ay, kurullar ve terfi ayları, oy çokluğu ([58]), MDK ve YDK başkan ve üyeleri (4), YDK'nın personel sayısını tespiti, kıdem–liyakat boşluğu ([46]), terfiin fiili çalışma süresine dayanması, ceza süresince geri bıraktıranlar, kadrosuzluktan terfi edemeyenin hakları, İkinci Sınıf → Birinci Sınıf atanma, beş yıl kuralı, altı yıl ve iki yılda bir karar. Ek 30 ve ikinci bölge 2; md 85 performans 3. **Yönetmeliğe özgü usulden (karar türleri, durdurma, sınav itirazı, mazeret, saklama, geçerlilik, BDK) hiçbiri ölçülmemiş** (grep: "Performans Puanına Göre", "durdurul", "maddi hata", "mazeret", "birim değerlendirme", "sözlü sınav": yönetmelik açısıyla sonuç yok).

### 5233 Yön. ↔ 5233 Kanunu
| Hüküm | Bankada |
|---|---|
| Kanun 2/3 (kovuşturma sürerken işlem yapılmaz) | 5233-p1-01 (= Yön. 2/3) |
| Kanun 4 (başkan vali yardımcısı, baro, ocak ayı, salt çoğunluk, birden fazla komisyon) | 5233-p1-06 (= Yön. 5, 6, 13/1 ilk cümle) |
| Kanun 6 (altı ay; bilirkişi; gider; dava süresi) | [92] (= Yön. 8/4, 10/3, 12/1, 8/6) |
| Kanun 7/c + 10/1 (mal varlığına ulaşamama, aynî/nakdî) | 5233-p1-03 (= Yön. 15/c, 19) |
| Kanun 12/2–4 (uyuşmazlık tutanağı) | 5233-p1-04 (= Yön. 25) |
| Kanun 13/1 (üç ay) | [90] (= Yön. 26/1) |
| Kanun 4 son (yönetmelikle belirlenir) | [91] |
| 3713 yardımlar | Doc 39 sorusu (3713 konusunda) |

---

## §3 Değer tablosu (yalnız aday maddeler)

### ÖGH Yön.
| Hüküm | Kanunda var mı | Kolluk bağı | Değer | Not |
|---|---|---|---|---|
| 5/2 toplantı yeter sayısı, çağrı | hayır | — | D | kurum içi; 5233'teki "salt çoğunluk"la ikiz şık riski |
| 8/2 yedek personel oranı | hayır | — | O | yedek |
| 8/4 izin başvurusunun sonuçlanma süresi | hayır | — | O | yedek |
| ◆ 9/2 geçici/acil izni kim alır; başvuru ve sonuç süreleri; acil hâl | hayır | etkinlik güvenliği | Y | p1 #1 |
| 9/5 bankaların kendi birimiyle para nakli | hayır | — | O | yedek; istisna |
| ◆ 10 (sözleşme sureti bildirimi; il emniyet/jandarmaya bizzat) | hayır | bildirim kolluğa | O/Y | p1 #2 |
| 10 son fıkra (adreste faaliyete son → sona erdirme) | hayır | — | O | yedek |
| 12 koruma ve güvenlik planı (2024) | hayır | denetim | Y | p1 #3; yeni değişiklik |
| ◆ 14/2 kamuya açık alanda üst araması; teslim | hayır (AÖAY'da kısmen) | doğrudan | Y | p1 #4 |
| ◆ 16 ikinci cümle (genel kolluk el koyduktan sonra) | hayır (5188 9/son kısmen) | doğrudan | Y | p1 #5 |
| 22/1 üniforma ve teçhizatın onayı (birim / şirket) | hayır | — | O | p1 #6; A |
| 22/2 yansıtıcı yelek hâlleri | hayır | — | O | yedek; liste ezberi |
| 23 yeterlilik belgesini veren; ihbarın gideceği yer | hayır | ihbar kolluğa | O | yeterlilik mercii p2 #5'te çeldirici/ızgara |
| ◆ 24/1 kimyasal kullanımı; izin verilen silah türleri | hayır | silah | Y | p2 #1 |
| ◆ 25/2 emekli kolluk/MİT personelinin kendi ruhsatlı silahı | hayır | doğrudan (emekli polis) | Y | p2 #2 |
| 26 uzun namlulu silah | hayır | silah | O | yedek |
| ◆ 29/1–2 fişek miktarı, artırım, atış eğitimi fişeği | hayır | genel kolluk izni | Y | p2 #3 |
| ◆ 30/1 devredilemeyen silahın akıbeti | hayır | müsadere, adli makam | Y | p2 #4 |
| 45/2 eksiklik giderme süresi; 46/1 savunma süresi, onay mercii | hayır (5188 20 son: "mahalli mülki amir") | — | O | yedek; ✱ iki "yedi gün" |
| 45/3 iptal mercileri (şirket ve eğitim kurumu / alarm merkezi) | kısmen (5188 22/3 mercisiz) | — | O | p2 #5; A |
| 31–42 eğitim, sınav, sertifika | hayır | — | D | 2024–2025'te üç kez değişti; dışarıda |

### Rütbe Terfi Yön.
| Hüküm | Kanunda var mı | Değer | Not |
|---|---|---|---|
| 18/2–6 YDK'ya seçilecek başmüfettiş ve il emniyet müdürlerinin seçimi | yalnız sayı (1 + 2) kanunda | O | yedek; kurum içi |
| 20/1-c, ç (adli ceza / disiplin cezası; af ve erteleme kaydı) | hayır | Y | p1 #1; A, ince fark |
| 20/3–5 karar türleri; son performans puanı doldurulmamış liyakatli personel | hayır | Y | p1 #2; [K→K] |
| 20/4 mağdur etme amaçlı ihbar | hayır | O | yedek; iki okumalı ikinci cümle |
| 20/6 ve Ek 1/5 kendisiyle ilgili görüşme | hayır | O | yedek; ayna |
| 21/2–3 onay makamları, toplantı yeter sayısı, eşitlik | yalnız ay ve oy çokluğu | O | yedek; iki seçenekli (09 kural 23 Kas/1) |
| 22/1–2 terfi işlemlerinin durdurulması | hayır | Y | p1 #3 |
| Ek 1/6 BDK üyesinin görüş bildiremeyeceği personel | hayır | O | p1 #4 |
| 26/3, 28/2 sınav komisyonu yapısı; sözlü komisyon üyelerinin rütbesi | hayır | O | p2 #1 |
| 28/3 sözlü sınav ölçütleri ve puan ağırlığı | hayır | O | yedek |
| 31 yazılı sınav sonucuna itiraz | hayır | Y | p2 #2 |
| 32 sınav belgelerinin saklanması | hayır | O | p2 #3 |
| 33 mazeret nedeniyle sınava girememe | hayır | Y | p2 #4 |
| 35 hizmetiçi eğitim takvimi ve yeri | hayır | O | p2 #6 |
| 38 sınav sonuçlarının geçerliliği | hayır | Y | p2 #5 |
| 27/2 yazılı sınav konu oranları | hayır | D | en büyük pay sağduyuyla bulunur |
| 28/1, 28/4, 37 eşik puanları | hayır | D | üçü aynı değer; tahmin edilir |
| 23/2 sınava katılma sayısı | **evet** (3201 md 55 c bendi son cümle) | — | 3201 sorusu; yuva yok |

### 5233 Yön.
| Hüküm | Kanunda var mı | Değer | Not |
|---|---|---|---|
| ◆ 10/1 bilirkişi olarak görevlendirilemeyecek kamu görevlileri | hayır (Kanun 6/4 genel izin) | O/Y | #1 |
| 8/4 başka mercie yapılan başvuruda sürenin başlangıcı | hayır | O | #2 |
| 13/1 ikinci ve üçüncü cümle (çekimser; karşı oy) | hayır | O | #3 |
| 14/3 il özel idaresi bulunmayan illerde sekretarya | hayır | O | #4 |
| 11/3, 11/son keşifte bulunacaklar; başvuru sahibi gelmezse | hayır | O | #5 |
| 9 toplanma yeri ve zamanı; gündem | hayır | D/O | yedek |
| 6/3 üyenin görevine son verilmesi ve yerine üye | hayır | D | yedek |
| 27/2 ödeme sırası | hayır | D | yedek |

---

## §6 Kaçınılacaklar (BAĞLAYICI)

**Ortak**
- **Para tutarı:** 5233 Yön. 9/2, 12/2, 21, 22/A, 26/2 (gösterge, kat, "ellibin YTL"); ÖGH'de harç, ücret, Ek 1–2. Gösterge ve kat oranı da tutar sayılır.
- **Kanunu yineleyen hüküm** yönetmelik adıyla sorulmaz (§2 tabloları); kanun adıyla da sorulmaz (bankada dolu).
- **Gerilimli ya da karşılığı iptal edilmiş hüküm** (M2): Rütbe 7, 10, 11/ğ, 12/1-d, 12/2, 13; 5233 Yön. 6/1–2 (avukat), 7/a ve 8/1 (mirasçı), 8/4 uzatma mercii, 10/2; ÖGH 17/son, 21/2 son, 43/2.
- **Eski atıf** (M3): ÖGH 13/1 son cümle, 25/1 MKE, 30/2–3, 43/3, 46/2–3; 5233 Yön. 20/1, 22/1–2, 21/4, 31.
- **Geçici maddeler, yürürlük, yürütme, yürürlükten kaldırılan mevzuat, "Ek-…" formları ve defter adları** (Silah Bulundurma Kayıt Defteri vb.).
- **Danıştay:** doğrulanamadı; ama yönetmelik metninde şerh olmadığı için yuva açılabilir. Gözcü yeni bilgi bulursa soru çekilir.

**ÖGH**
- Eğitim ve sınav (md 31–42): 2024–2025'te üç kez değişti, PAEM değeri düşük; hiçbir yuva yok.
- md 5 (kanunun aynısı), md 6 görev listesi (kanun md 3'ün açılımı; liste ezberi), md 7, 11, 15 (sağduyu), 13/2 (sağduyu: genel kolluğa bildirir), 13/3 (kanun md 6/2 ile örtüşür), 17, 18, 20, 21/1 (kanun 12), 27/son (kanun 9).
- **28/2** bankada resmî soru.
- **"on beş gün" ✱** (8/6, 10, 20; kanun 11/2, 12/3) doğru şık olmaz; çeldirici olarak durur.
- AÖAY md 21, 23, 25'in cevapları (mülki amir yazılı izni, rıza, cinsiyet) yeni soruya cevap olmaz.

**Rütbe**
- md 5, 6, 8, 9, 14, 15, 16, 17, 18/1, 19, 23/2, 39, 40, Geçici 1: kanunun aynısı; 3201'de dolu.
- md 5 tablosu (görev unvanları): ad değişikliği ve 2020 dipnotları; yok.
- md 27/2 konu oranları; md 28/1, 28/4, 37 eşikleri (tek değer, tahmin edilir).
- "Kurullar … ayında toplanır", "terfiler … ayında", "kıdem … ayında duyurulur": bankada; doğru şık olmaz.
- 20/4: ikinci cümle ("Ancak … kararı verilebilir") birinci cümleyle iki okumalı; ancak birinci cümlenin sonucu ölçülür ve ikinci cümlenin kararı şık olmaz.

**5233 Yön.**
- md 2, 4, 5, 7, 12, 15–17, 19, 25, 26, 28, 29: Kanunun aynısı.
- [92]'nin dört önermesi (bilirkişi yasağı üyeler için, gider bütçesi, altı ay, dava süresinin durması) ve [90] (üç ay) doğru şık olmaz.
- "Salt çoğunluk" ile "üye tam sayısının yarısının bir fazlası" (ÖGH 5/2) aynı takımda iç içe şık olur; ikisi birlikte yazılmaz.
- Komisyon üye listesi (eski bakanlık adları): yok.

---

## §7 Parti önerisi

Sayılar TAVANDIR. Yuva kestirmesiz kurulamıyorsa boş kalır. Yuva satırlarında cevap yazılmamıştır; üretici değeri metinden alır.

### `ogh-yon-p1` izin, bildirim ve kolluk ilişkisi (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|
| 1 | ◆ 9/2 birinci cümle (↔ 9/1, kanun 3/1) | M [K→K]. Koşul kökte: bir konser için geçici özel güvenlik hizmeti bir özel güvenlik şirketince verilecektir. Sorulan: geçici özel güvenlik iznini kimin alacağı. | Sezgiye aykırı doğru; kolluğun etkinlik güvenliğinde muhatabı. | etkinliği düzenleyen kişi veya kuruluş (sezgi); özel güvenlik komisyonu (9/1 ve kanun 3/1: komisyon kararı aranmaz); il emniyet müdürlüğü; mülki amir | "Valilik izni verir" bilgisi bu soruda cevap değildir; şıklara "valilik" konmaz (izni veren ile alan karışır). Kanun 3/1 sorusu bankada (5188-p1-01); kök onun cevabını yazmaz. |
| 2 | ◆ 10 (hizmet sözleşmesi suretinin bildirimi) ↔ 10 aynı fıkra son cümle, 8/6 | A, S. Doğrudan: özel güvenlik şirketinin, kişi ve kuruluşlarla yaptığı hizmet sözleşmesinin suretini valiliğe verme süresi. | Yönetmeliğe özgü; bildirimin il emniyet/jandarmaya yapılabilmesi kolluğa değer. | aynı fıkradaki personel listesi ve sigorta süresi ✱; 9/2'deki saatler; 8/4 (iş günü) | Doğru şık süre biçiminde değil "gün + saat" biçimindedir; şıklar aynı biçimde kurulur (ör. "hizmetin başladığı günü izleyen …"). Tatil günü cümlesi köke girmez. |
| 3 | 12 (2024 değişik) | Ş, S [K→K]. Önerme ya da doğrudan: koruma ve güvenlik planının hazırlanma süresi ve planla ilgili yükümlülüğün niteliği (valiliğe verilir mi, hazır mı bulundurulur). | 2024 değişikliği; PAEM yeni değişikliği soruyor (5326 [142] davranışı). | eski "valiliğe sunma" sezgisi; kanun 11/2 ve 12/3 süresi ✱; 8/4 | 2024 öncesi lafız resmî sayfada yok: **eski metin çeldirici yapılmaz**, yalnız metinden üretilen yanlış önerme. Kök "valiliğin onayına sunulur" türü uydurma değil, metindeki iki yükümlülükten birini değiştirir. |
| 4 | ◆ 14/2 (↔ AÖAY 23, 25; 14/3) | Ş, M [K→K]. Koşul kökte: kamuya açık bir alanda özel güvenlik görevlisi üst araması yapacaktır. Sorulan: aramanın yapılış koşulu ya da yakalanan kişi ve el konulan eşyanın akıbeti (tek unsur). | Kolluğun gözetim görevini doğrudan kuran tek yönetmelik cümlesi. | mülki amirin yazılı izni (AÖAY 23: spor alanı); hâkim kararı; Cumhuriyet savcısına teslim; işverenin talimatı | Cinsiyet kuralı (14/3) bankada iki kez; kullanılmaz. "Rıza" (AÖAY 25) kamuya açık alan dışındaki özel işletme içindir; çeldirici olur ama kökte "özel işletme" yazılmaz. |
| 5 | ◆ 16 ikinci cümle (↔ 16 ilk cümle, kanun 7/j, 9/son) | Ş, Sn [K→K]. Koşul kökte: genel kolluk olaya el koymuştur. Sorulan: özel güvenlik görevlisinin araştırma ve delil toplamadaki konumu. | Olay yerinde iki kolluk ilişkisinin sınırı. | delilleri toplayıp savcılığa bildirir; genel kolluk el koyduktan sonra hiçbir işlem yapamaz; genel kollukla birlikte bağımsız soruşturma yürütür; mülki amirin izniyle | "Yardımcı olur" sezgiyle bulunabilir; ayırt edici unsur **koşul** (talep) olmalı: şıklarda "her durumda yardımcı olur" ile metindeki koşullu biçim yan yana durur. Kör çözümde salt şıkla bulunuyorsa RED. |
| 6 | 22/1 (↔ kanun 13, 6/1) | A, M. Doğrudan: özel güvenlik **birimlerince** belirlenen üniforma ve teçhizat ile **şirketlerce** kullanılacak üniforma ve teçhizatın onay mercileri. Bileşik "X – Y" şık; 2×2 ızgara kuralı. | İki merciyi ayırt ettirir; kanunda yok. | valilik, il emniyet müdürlüğü, mülki amir; aynı ızgarada iki merci yer değiştirmiş | Izgara dışı tek şık bırakılmaz (09 kural). "Komisyon izin verebilir" (kanun 13: sivil kıyafet) köke girmez. |

**Yedek (sırayla):** 9/2 süreler (başvuru ve sonuç saatleri; acil hâl istisnası) — #1 ile aynı fıkra, birlikte yazılmaz · 9/5 bankaların kendi biriminin para nakli istisnası (olumsuz kök) · 8/4 izin başvurusunun sonuçlanma süresi · 10 son fıkra (faaliyete son verilen adres) · 8/2 yedek personel oranı.

**Dışarıda:** 1–8/1, 8/3, 8/5–7, 11, 13, 14/1, 14/3, 15, 17–21, 22/2, 31–42, 43, 44, 47–50, Ek, Geçici.

### `ogh-yon-p2` silah, fişek ve denetim sonucu (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı | Bilinen risk |
|---|---|---|---|---|---|
| 1 | ◆ 24/1 (↔ kanun 8/1, ÖGH 26) | K, M. Olumsuz kök ya da doğrudan: Komisyonun izin verebileceği araç ve silahlar (kimyasalın niteliği; ruhsatlandırılabilen silah türleri). | Kolluğun denetimde sorduğu ilk soru: hangi silah. | uzun namlulu silah (md 26: başka merci şartı); tam otomatik tabanca (30/2'de geçer); 6136'ya göre ruhsatlanamayan silah; "kalıcı etkisi olan" kimyasal | Uzun namlulu silah ayrı merciyle izinlidir: "izin verilemez" önermesinde yanlış şık olarak kullanılırsa **ikinci doğru** doğar. Olumsuz kök kurulursa uzun namlulu şıkta yer almaz. |
| 2 | ◆ 25/2 | M, İ [K→K]. Koşul kökte: genel kolluktan emekli bir özel güvenlik görevlisi kendi adına taşıma ruhsatlı tabancasını görevde kullanmak istemektedir. Sorulan: izin için kimin başvuracağı **ya da** görev alanı kuralının bu silaha uygulanıp uygulanmadığı (tek unsur). | Emekli polisleri doğrudan ilgilendirir; sezgiye aykırı iki unsur. | görevlinin kendisi valiliğe (sezgi); il emniyet müdürlüğü; özel güvenlik şirketi (kanun 8: silah alamaz); silahın görev alanı dışına çıkarılamayacağı (md 27/son) | İki unsur tek soruda sorulursa bileşik şık doğar; biri seçilir. "Beş yıl" şartı (kanun 14 ile aynı) köke değerle girmez. |
| 3 | ◆ 29/1–2 | S, M. Doğrudan (miktar) ya da [K→K] (programlı eğitim dışında atış eğitimi yaptırmak isteyen kuruluşun fişek alması için izin mercii). Tek unsur. | Kolluk izni; sayı yönetmeliğe özgü. | Sayı seçilirse: aynı yönetmelikte geçen gerçek sayılar (38/1 atış fişeği ✱, 8/2 oranı) ve eşit aralıklı dizi. Merci seçilirse: valilik, komisyon (artırım mercii), mülki amir, il jandarma | Merci seçilirse artırım mercii (komisyon + vali) ile eğitim fişeği mercii aynı takımda iki doğru gibi okunmasın: kök "programlı eğitimleri dışında" kaydını taşır. |
| 4 | ◆ 30/1 | S, Sn [K→K]. Koşul kökte: izni iptal edilen kuruluşun silahları süresinde devredilmemiş ve ardından ruhsat başvurusu da yapılmamıştır. Sorulan: silahların akıbeti. | Müsadere yolu kolluğun işi. | genel kolluğa bağışlanır (30/2: yalnız tüfek ve tam otomatik); imha edilmek üzere kuruma verilir (30/2); valilikçe satılır; ilgilisine iade edilir | 30/2'nin kurum adı (MKE) doğru şık olmaz; çeldiricide de "Makine Kimya" yazılmaz, "imha edilmek üzere ilgili kuruma verilir" yazılır. Süre sorulacaksa (devir ve başvuru) iki değer bileşik şık olur; ızgara kuralı. |
| 5 | 45/3 (↔ 23/1, 10/1, kanun 22/3) | A, M. Doğrudan: amacı dışında faaliyet gösterdiği tespit edilen alarm izleme merkezinin yeterlilik belgesini iptal eden merci (ya da şirket ve eğitim kurumu için faaliyet izni mercii). Bileşik şık kurulacaksa 2×2. | İki iptal merciini ayırt ettirir. | Bakanlık / valilik çaprazı; özel güvenlik komisyonu; mülki amir | Kanun 22/3 merci söylemez; kanun sorusu olarak cevap yoktur, kök yönetmelik adıyla açılır. Yeterlilik belgesini veren merci (23/1) ile iptal eden merci aynıdır: kök "iptal" der, "verilir" demez; veren merci şıkta "doğru" ikizi doğurmaz. |

**Yedek:** 26 uzun namlulu silah mercii (#1 ile birlikte yazılmaz) · 46/1 savunma süresi ve onay mercii (ilçe/il; kanun "mahalli mülki amir" ile gerilim yok, ama 45/2 ile ✱) · 28/1 kişi koruma ve para naklinde ayrıca bulundurulacak belge.

**Dışarıda:** 24/2, 25/1, 27, 28/2, 29/3, 30/2–3, 43–44, 45/1–2, 46/2–3.

**Parti arası temas.** p1 #1'in çeldiricisi (komisyon) ile p2 #5'in çeldiricisi aynı merci; cevap olarak çakışmaz. p1 #2 ve p1 #3'ün açıklaması süre değerini birbirine yazmaz.

### `rutbe-yon-p1` kurul kararı ve durdurma (tavan 6; önerilen 4)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı | Bilinen risk |
|---|---|---|---|---|---|
| 1 | 20/1-c ve ç (↔ kanun 55 "ceza süresi kadar geri bıraktırır") | A. Önerme ya da doğrudan: kurulların liyakat değerlendirmesinde dikkate aldığı adli ve disiplin cezalarında hangi hâlin kayda engel olmadığı. Kök iki ceza türünü ayrı ayrı sorar; tek unsur. | İnce fark (af / erteleme); komisyon testi sorusu. | iki bendin kaydı çaprazlanmış; "kesinleşmiş olmak şartıyla"; "taksirli suçlar hariç" (kanun 55 ve md 11/c'den: başka hüküm) | Kanun 55'teki "taksirli suçlar hariç … geri bıraktırır" kuralı başka bir hükümdür (süre); şıkta "taksirli hariç" yazılırsa iki okuma doğabilir: yalnız çeldirici olarak ve 20/1 bağlamında yanlışlığı metinle gösterilebiliyorsa. |
| 2 | 20/5 (↔ 20/3, 20/4 ikinci cümle) | Sn [K→K]. Koşul kökte: personel liyakatli bulunmuş, ancak son performans puanı kurul tarihi itibarıyla doldurulmamıştır. Sorulan: kurulun vereceği karar. Şıklar 20/3'ün beş karar türünden. | Karar uzayı metnin kendisi; [93]/[338] tipi muhakeme. | 20/3'ün öbür dört kararı | Kök "performans" sözcüğünü yankılarsa doğru şık tahmin edilir. Koşul olgu diliyle yazılır ("puanı henüz kesinleşmemiş"); kör çözüm salt yankıyla buluyorsa RED. |
| 3 | 22/1–2 | M, Sn [K→K]. Koşul kökte: hakkında kurulca terfi kararı verilmiş bir polis amiri hakkında meslekten çıkarmayı gerektiren bir suçtan soruşturma açılmıştır. Sorulan: terfi işleminin durdurulmasına karar verecek makam **ya da** soruşturma sonunda rütbe kıdemine etki eden ceza almamışsa terfi tarihi (tek unsur). | Terfi kararından sonra bile durdurma; polis amirinin statüsü. | Genel Müdür (21/3: MDK kararlarını onaylar); Yüksek Değerlendirme Kurulu; Merkez Değerlendirme Kurulu; Personel Dairesi Başkanı | "Durdurulur" değil "durdurulabilir": takdir. Şıklarda "zorunlu olarak durdurulur" türü önerme kurulmaz (iki okuma). 22/2 seçilirse p2 #4 (33/1) ile "emsalleri gibi" ayna olur: ikisi birlikte yazılmaz; p2 #4 başka unsuru ölçer. |
| 4 | Ek 1/6 (↔ Ek 1/5, 20/6) | Ş, K. Doğrudan ya da olumsuz kök: Birim Değerlendirme Komisyonu üyelerinin görüş bildiremeyeceği personel. | Değerlendirme hiyerarşisinin sınırı. | Ek 1/5 (kendisi hakkındaki görüşme; ayrı hüküm); "yalnız üst rütbedekiler"; "yalnız aynı birimdekiler"; "yakınları" (5233 10/2'den: başka metin) | Kurum içi işleyiş (09 kural 23 Kas/7): sınav değeri 3'ün altında bulunursa yuva boş kalır. Danıştay iptali doğrulanamadı (Ek 1 2020'de eklendi). |

**Yedek:** 18/4 YDK'ya seçilecek üyelerin seçiminde kullanılabilecek oy sayısı (başmüfettiş / il emniyet müdürü; 2×2) · 20/4 birinci cümle (mağdur etme kanaati) · 21/2 eşitlik hâlinde karar ve toplantı yeter sayısı (iki seçenekli; zayıf).

**Dışarıda:** 5–17, 18/1, 19, 20/2, 21/1, 21/3–4, 23/2, 39–41, Geçici.

### `rutbe-yon-p2` terfi sınavı ve hizmetiçi eğitim (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı | Bilinen risk |
|---|---|---|---|---|---|
| 1 | 28/2 (↔ 26/1, 26/3) | Ş, K. Doğrudan ya da önerme: sözlü sınav komisyonu üyelerinde aranan rütbe şartı (ya da sınav komisyonunun yapısı ve onay makamı; tek unsur). | Sınavı yapanın niteliği. | 26/3 (başkanın rütbesi); "en az iki üst rütbe"; "aynı rütbe yeterli"; Polis Akademisi öğretim üyeleri (26/3: görevlendirilebilir) | 26/3 ile 28/2 aynı soruda iki "rütbe şartı" taşır; kök hangi komisyonu sorduğunu açıkça yazar. |
| 2 | 31/1–2 | S, M, Ş. Doğrudan: yazılı sınav sonucuna itirazın süresi **ya da** itirazın konusu (maddi hata) **ya da** komisyonun sonucu duyurma süresi; tek unsur. | Adayın hak arama yolu; yönetmeliğe özgü. | Süre seçilirse aynı birimle metinde geçen sayılar ("bir gün", 33, 35 ay ✱) ve eşit aralık; konu seçilirse "soruların içeriği", "puanlama ölçütü", "sözlü sınav sonucu" | Süre "yirmi dört saat" ve "bir gün" aynı uzunluktadır: ikisi aynı takımda yer alırsa iki doğru. Saat ile gün aynı şık dizisinde karışmaz (tek birim kuralı). |
| 3 | 32 | S, İ. Doğrudan ya da [K→K]: sınav evrakının saklanma süresi; dava konusu olan evrakın istisnası. | Kural–istisna. | ÖGH 39 son fıkra (başka yönetmelik: saklama süresi) — **kullanılmaz** (metin dışı karışıklık); 31'in süreleri; "süresiz" | Kural ve istisna birlikte sorulursa bileşik şık doğar; [K→K] tercih: kök davayı verir, sorulan saklama sınırı. |
| 4 | 33/1–2 | Sn [K→K]. Koşul kökte: sınava çağrılan polis amiri yurt dışı görevi nedeniyle giremez; sonra açılan sınavda başarılı olup terfiine karar verilir. Sorulan: terfi tarihi ve mali hakkın durumu (tek önerme; doğru şık iki unsuru metindeki gibi taşıyabilir). | Sezgiye aykırı ikinci unsur (mali hak). | geriye dönük mali hak doğar; terfi tarihi sınav yılından başlar; mazeret kabul edilmez (33/2'nin aşırı okuması); yeni bir bekleme süresi başlar | 22/2 ile "emsalleri" aynası: p1 #3 22/2'yi ölçerse bu yuva yalnız mali hak unsurunu ölçer. 33/1'deki "yurt dışı misyon koruma" ibaresi AYM iptaliyle (M2) ilgisizdir; yine de kök "yurt dışı kurs" ya da "sağlık" mazeretiyle kurulur, "misyon koruma" yazılmaz. |
| 5 | 38 (↔ 33/1, 23/2) | Sn [K→K]. Koşul kökte: personel yazılı ve sözlü sınavı geçmiş, o yıl terfi edememiştir. Sorulan: sınav sonucunun ertesi yıla etkisi. | Adayın en çok yanıldığı hüküm. | "beş yıl geçerlidir"; "bir sonraki kurul için de geçerlidir"; "terfi edinceye kadar"; "yeniden yalnız sözlü sınava girer" | Kanunun "beş defa" sınırı (3201 sorusu) çeldiricide geçerse açıklama onu değeriyle yazmaz. 2020'de değişti; eski lafız sayfada yok: eski metin çeldirici yapılmaz. |
| 6 | 35, 34, 37 (↔ 21/2 ay, 15/1 ay) | S, Ş. Doğrudan: yöneticilikle ilgili hizmetiçi eğitimin tamamlanması gereken zaman ya da düzenlenebileceği biçimler (tek unsur). | Yönetmeliğe özgü takvim. | yönetmelikteki öbür aylar (kıdem duyurusu, kurul toplantısı, terfi) ✱ — gerçek değer çeldiricisi | Ay sorusu bankadaki ay sorularıyla karışır: doğru şık bankadaki hiçbir sorunun cevabı olan aydan farklıdır (öyle); çeldiriciler bankadaki ayları taşır, açıklama onları "başka hüküm" diye anar, değeriyle yazmaz. 37'nin eşik puanı sorulmaz. |

**Yedek:** 28/3 sözlü sınav ölçütlerinden ağırlığı farklı olanı (olumsuz kök değil; doğrudan) · 30 sınavı geçersiz sayılanlar hakkındaki ek sonuç.

**Dışarıda:** 23, 24, 25, 26/2, 26/4, 27, 28/1, 28/4, 29, 36, 37 eşik.

**Parti arası temas.** p1 #3 (22/2) ↔ p2 #4 (33/1) ayna; aynı turda yalnız birinin "emsal" unsuru ölçülür. p1'deki onay makamları p2 açıklamasında değeriyle yazılmaz.

### `5233-yon-p1` komisyon usulü (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı | Bilinen risk |
|---|---|---|---|---|---|
| 1 | ◆ 10/1 birinci cümle (↔ 10/3, Kanun 6/4) | İ [K→K]. Olumsuz kök ya da vaka: komisyonun bilirkişi olarak görevlendiremeyeceği kamu görevlisi. | Kolluk personelini doğrudan ilgilendiren tek hüküm. | kamu görevlisi olan öbür meslekler (öğretmen, mühendis, veteriner hekim gibi metne aykırı olmayan); komisyon üyeleri — **kullanılmaz** ([92] cevabı ve 10/3: ikinci doğru) | Kanun 6/4 "kamu kurum ve kuruluşlarında çalışanlar" der; yönetmelik daraltır. Gözcü "kanunla gerilim" (09 kural 23 Kas/3) itirazı yapabilir: kök yönetmelik adıyla açılır, açıklama daraltmayı yönetmeliğe bağlar. Gerilim itirazı kabul edilirse RED. |
| 2 | 8/4 birinci cümle (↔ 8/2, Kanun 6/2–3) | Ş [K→K]. Koşul kökte: zarar gören başvurusunu kaymakamlığa (ya da dış temsilciliğe) yapmıştır. Sorulan: komisyonun çalışmayı tamamlama süresinin başladığı an. | Yönetmeliğe özgü; Kanunda yok. | başvurunun kaymakamlığa yapıldığı tarih (sezgi); olayın öğrenildiği tarih (8/1); olayın meydana geldiği tarih (8/1); komisyonun kurulduğu tarih (md 5) | Süre değeri ([92] C) köke yazılmaz: "Kanunda öngörülen süre" denir. Uzatma mercii sorulmaz (M2). |
| 3 | 13/1 ikinci ve üçüncü cümle (↔ 13/1 ilk cümle, Kanun 4 son) | K, Ş. Önerme ya da doğrudan: komisyon kararlarında üyenin oy kullanma biçimi ve karara katılmayan üyenin yükümlülüğü (tek unsur). | Karar usulü (GYS [92] tipi), yönetmeliğe özgü. | "çekimser kalınabilir"; "karşı oy yazısı başkana verilir"; ÖGH 5/2 ve 5188 md 4 karışımı (eşitlikte başkanın tarafı: **bu metinde yok**, yanlışlığı metinle gösterilemez; kullanılmaz) | İlk cümle (salt çoğunluk) bankada (5233-p1-06 E); doğru şık olmaz. 5188 md 4'te de çekimser yasağı var: sezgisi olan aday bulabilir; ayırt edici unsur gerekçeli imza. |
| 4 | 14/3 (↔ 14/1, Kanun 6 "il özel idareleri") | İ, M [K→K]. Koşul kökte: il özel idaresi bulunmayan bir il. Sorulan: sekretarya hizmetini yürüten birim. | Kural–istisna; yönetmeliğe özgü (2014). | il özel idaresi (kural; koşulda geçersiz); büyükşehir belediyesi (sezgi); defterdarlık; il emniyet müdürlüğü | "Hangi iller" ⚑ (büyükşehir) köke yazılmaz; kök koşulu soyut verir. |
| 5 | 11/3 ve 11 son fıkra (↔ 11/2) | Ş, Sn. Doğrudan: keşifte hazır bulunması temin edilecek kişiler **ya da** başvuru sahibi hazır bulunmazsa yapılacak işlem (tek unsur). | Yönetmeliğe özgü usul. | "keşif ertelenir"; "başvurudan vazgeçmiş sayılır" (Kanun 12/2 ve 5233-p1-04'ün çağrışımı: uyuşmazlık tutanağı); "kolluk görevlisi hazır bulunur"; "bilirkişi zorunlu" | Kanun 12/2'nin "kabul etmemiş sayılır" sonucu çeldiricide geçerse açıklama onu 5233-p1-04'ün cevabı olarak yazmaz. |

**Yedek:** md 9 (toplanma yeri ve zamanını belirleyen; gündemi belirleyen; iki seçenekli değil ama varsayılan "vali" cevabı riski) · 6/3 üyenin görevine son verilmesi ve yenisinin belirlenme süresi.

**Dışarıda:** 1–8/3, 8/4 ikinci cümle, 8/5–7, 10/2–3, 12, 15–31.

---

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce kanun bankasına bak.** Her yuva için §2'deki komşu soruyu oku; kökü ya da şıkkı yuvanın cevabını yazıyorsa yuva boş kalır.
2. **Kök yönetmelik adıyla açılır** (M4). Madde numarası yazılmaz. Yönetmeliğe özgü hüküm "… sayılı Kanun'a göre" diye sorulmaz.
3. **Kanunla gerilim yok** (09 kural 23 Kas/3): M2'deki hiçbir hüküm doğru ya da yanlış önerme olmaz. Özellikle 5233 Yön. 8/4 uzatma mercii, 10/2 "ailesi"; Rütbe 10/1, 11/ğ; ÖGH 43/2 (polis müfettişleri).
4. **Eski ad ve atıf** (M3) doğru şık olmaz; çeldirici de olmaz.
5. **Para tutarı, gösterge, kat oranı** hiçbir yerde.
6. **Rütbe partileri:** "polis amiri" ya da rütbe adıyla kurulur; ad, sicil, yıl yazılmaz. "Yurt dışı misyon koruma" hiçbir kökte, şıkta, açıklamada geçmez.
7. **ÖGH:** "kolluk" yerine metnin terimi kullanılır ("genel kolluk", "genel kolluk amiri"). "Valilik" ile "vali" ayrımı metindeki gibi; aynı takımda iç içe merci (vali / mülki amir; valilik / il emniyet müdürlüğü) yalnız metin ikisini ayırıyorsa.
8. **Sayı şıkları** artan sırada, tek birim; doğru değer uçlara da düşsün. Aynı yönetmelikteki gerçek değerler çeldirici olur; ✱ değerlerin yerini açıklama değeriyle yazmaz.
9. **Olumsuz kök** her partide en çok bir; "doğrudur" kökü en çok bir.
10. **Vaka** 1–2 cümle, unvanlı; parti başına en çok bir.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (TL, gerilimli hüküm, eski ad, kanun yinelemesi, eğitim/sınav maddeleri)?
2. Mevzuat gözcüsü: resmî metin indirmesiyle karşılaştır (adresler başta); ÖGH 12 ve 9 lafzı 2024 sonrası; Rütbe 20, 22, 33, 38 lafzı 2020 sonrası; 5233 Yön. 10/1 ile Kanun 6/4 ilişkisi; 14/3 (2014 ek fıkra).
3. İki doğru taraması: ÖGH p2 #1 (uzun namlulu silah), p2 #5 (veren ve iptal eden merci), p1 #4 (AÖAY 23); Rütbe p2 #2 (saat/gün); 5233 #1 (komisyon üyeleri), #3 (5188 md 4 karışımı).
4. Kör çözüm: "valilik", "Bakanlık", "genel kolluk", "Bakan onayı" varsayılanlarıyla ya da kök yankısıyla bulunan soru var mı (özellikle Rütbe p1 #2, ÖGH p1 #5)?
5. Sınav değeri: kolluğa ya da polis amirinin statüsüne değmeyen kurum içi usul (Rütbe p1 #4, 5233 #3–#5) < 3 ise RED (09 kural 23 Kas/7).
6. `-benzer.txt`'te 5188-p1/p2, 3201 md 55, 5233-p1, AÖAY md 21–25 sorularına ayrıca bakılır.

---

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

1. **`mevzuat/rutbe-yon.txt` dipnot artıkları.** Yedi yerde resmî dipnot metni ("___ (1) 28/5/2020 tarihli ve 31138 sayılı Resmî Gazete'de yayımlanan 2581 sayılı Cumhurbaşkanı Kararının … maddesiyle …") madde gövdesine karışmış: md 5 (tablo sonu), 9 (tablo; ayrıca "2(1)"), 17, 20 (fıkra 1'in ortasında), 22, 27, 40 (satır 117, 158, 238, 283, 331, 373, 462). md 20'deki artık (1) fıkrasının b ve c bentleri arasında durduğu için madde özeti, bilgi kartı ya da açıklama bu metinden alıntı yaparsa bozuk çıkar. Temizlik `mevzuat-dipnot-temizle` hattıyla yapılmalı.
2. **Rütbe Yön. adı.** Bankadaki ad ("Emniyet Rütbe Terfileri ve Değerlendirme Kurulları Yönetmeliği") resmî ad değil; resmî ad "Emniyet Hizmetleri Sınıfı Personeli Rütbe Terfileri ve Değerlendirme Kurullarının Çalışma Usul ve Esaslarına İlişkin Yönetmelik". Konu adının düzeltilmesi kullanıcı kararı.
3. **Rütbe 10/1, 11/ğ ↔ AYM 2024/105.** Kanundaki üç yıl sınırı yurt dışı misyon koruma yönünden iptal (RG 5/7/2024); yönetmelik değiştirilmedi. Banka 3201 metninde iptalin izi yok (md 55'te yalnız "23" işareti; ayrıca "Müdürü22", "değerlendirilir.23", "ödenir.24" gibi dipnot numaraları gövdede). `rutbe-yon-notlar.txt`'teki not doğru.
4. **ÖGH 43/2 (2024) ↔ 3201 Ek 31.** Yönetmelik Bakanlık adına denetimi JGK ve EGM merkez birimlerine verir; 3201 Ek 31 aynı denetimi polis müfettiş ve başmüfettişlerine verir. İkisi birlikte okunabilir, ama "Bakanlık adına denetimi kim yapar" sorusu iki doğru taşır.
5. **ÖGH 13/1** mülga 5149'a atıf yapıyor (6222, 2011). Resmî metinde de böyle.
6. **ÖGH 17/son ve 21/2'nin dayanağı** 5188 md 11'deki ibare AYM 24/9/2024, E.2024/65, K.2024/163 ile kısmen iptal; banka 5188 metninde iptal şerhi var mı kontrol edilmedi (5188 md 11 tam metni okunmadı; resmî dipnot [6]).
7. **5233 Yön. 10/2 "ailesinin" ↔ Kanun 6/5 "eşlerinin".** Resmî yönetmelik metni de "ailesinin" diyor; yönetmelik kanundan geniş/farklı. Soru konusu olmaz.
8. **5233 Yön. 7/a, 8/1 "mirasçılar".** Kanun 6/1'deki karşılık AYM 2025/151 ile iptal (10/9/2026). Yönetmelik değiştirilmedi. Bu hükme dayanan bilgi kartı, madde özeti ya da konu özeti varsa gözden geçirilmeli.
9. **5233 Yön. 22/1–2** 2013 tarihli mülga yönetmeliğe atıf yapıyor (⚑; 2019'da yürürlükten kalktığı biliniyor, bu turda doğrulanmadı); 20/1 eski bakanlık adları; 21/4 ve 31 "Bakanlar Kurulu".
10. **5233 Yön. 6/1–2 ↔ Kanun 4/2 (7249, 2020).** Birden fazla baro olan illerde avukat üye görevlendirmesi TBB yönetmeliğine bağlandı; yönetmelik güncellenmedi.
11. **Rütbe 12/2 → Atama Yön. md 23/7 atfı.** Atama Yön. md 23 2022'de başlığıyla ve 2023'te değişti; atfın bugün aynı fıkrayı gösterdiği doğrulanamadı.
12. **5233 mevcut-sorular dosyası boş.** `mevzuat/5233-mevcut-sorular.txt` 0 soru gösteriyor; 13-ek'e göre 4 KABUL 22 Kas'tan beri yayında, İçişleri GYS'nin üç resmî sorusu 3713 konusunda duruyor. `5188-mevcut-sorular.txt` da 18 Kas tarihli ve 12 soru gösteriyor (KABUL 15). Dosyalar `doc39-mevcut-sorular-cikar.ts` ile yenilenmeli; bu rapor §2'de karar dosyalarını esas aldı.
13. **Danıştay iptalleri** üç yönetmelik için doğrulanamadı (web araması sonuç vermedi; karararama.danistay.gov.tr kullanılmadı).
14. **Tur 20 ekinin notu.** Ek, Rütbe Yön. md 10/1 ve 11/ğ notunu `-notlar.txt`'te gösteriyor; not dosyada var ama "konsolide metin" satırına bitişik yazıldığı için `grep -v "konsolide metin"` onu da siliyor. Notlar ayrı satırdan okunmalı (5233 Yön. md 8 notu için de aynı durum).
