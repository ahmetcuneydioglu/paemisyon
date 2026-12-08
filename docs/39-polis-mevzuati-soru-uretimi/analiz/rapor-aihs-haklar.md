# Avrupa İnsan Hakları Sözleşmesi md 1–18 (haklar ve genel sınırlama hükümleri): sınav ve kaynak analizi

Doc 39, tur 23, grup G, 3 Ara 2026. Analist raporu; soru yazılmadı, yuva önerildi. Kaynaklar:
- `mevzuat/aihs.txt` md 1–18 (satır 1–235);
- `aihs-mevcut-sorular.txt` (73 soru, hepsi `[md ?]`; md 1–18 içeriğine değen yalnız katalog soruları);
- **asıl komşu banka** `ih-ders-sorulari.txt` (591 soru; blok ayrıştırıcıyla anahtar sözcük araması, betik scratchpad
  `analist-t23-g/bin/ara.py`);
- ayna bankalar: `anayasa-mevcut-sorular.txt` (md 10, 15, 16, 17, 19, 20, 26, 33, 34, 38, 40), `5271-mevcut-sorular.txt`
  (md 90, 91, 141, 150, 182, 185), tur 21 adayları (`aday/mshus-p*.json`, `iheb-p1.json`) ve gözcü/kör kayıtları
  (`denetim/tur21-d-gozcu.json`, `kor-tur21-d.json`);
- resmî korpus (`analiz/resmi-polis-mevzuati.txt`, `resmi-idare-personel.txt`, `stil-cikmis.txt`): "Avrupa İnsan",
  "AİHS", "İnsan Hakları Sözleşme" **0 isabet**.

Özgün metin: echr.coe.int `convention_ENG` (11, 14 ve 15. Protokollerle değişik, 1 Ağustos 2021 sürümü) curl ile
indirildi, `pdftotext` ile metne çevrildi; md 1–18 banka metniyle cümle cümle, gözle karşılaştırıldı. Ayrıca
`convention_TUR` indirildi; banka md 1–18'in resmî Türkçe çeviriyle aynı olduğu 5'li sözcük kümeleriyle betikle
doğrulandı (1.411 kümenin 88'i eksik; eksiklerin tamamı PDF'nin iki sütunlu dizgisinden doğan madde/sayfa sınırı
kırılmaları). İndirilenler `analist-t23-g/dl*/`, betikler `analist-t23-g/bin/` altında. **Erişim sorunu yok.**

## §0 Özet

| Ölçü | Değer |
|---|---|
| Resmî korpusta AİHS sorusu | 0 |
| `aihs-mevcut-sorular` (73) içinde md 1–18 içeriği | katalog 4 ([5] mülkiyet ana metinde yok, [28] "siyasi faaliyet hakkı", [29] "vergi hizmeti hakkı" yok; ih-ders [548] ek protokol hakkı); geri kalan ~69 soru Mahkeme, başvuru, tarih (grup M) |
| `ih-ders` içinde md 1–18'i lafzen ölçen | 6: [118] (15/2), [525] (4/3 b–c), [533] (6/3 a, b, c, e), [545] (5/1), [27] (md 1), [503] (adil yargılanma unsurları; öğreti) |
| Ayna yoğunluğu | Anayasa md 15 (8 soru), 17 (4), 19 (5), 26 (4), 33–34 (6), 38 (5); CMK 90–91 (24), 141 (3), 150 (3), 182/185 (≈5); MSHUS md 4 türetimi `2a4dfb54` in_review |

- **PAEM bu kümeyi nasıl soruyor (kestirim).** Resmî korpusta AİHS yok; bankadaki kalıp "hangi hak Sözleşme'de var/yok"
  (katalog), "olağanüstü hâlde hangisi askıya alınamaz" ([118]), "bu istisnalar hangi hak kapsamında" ([525]) ve
  "aşağıdakilerden hangisi yanlıştır" önerme dizisi ([533], [545]). Sorular kısa, çoğunlukla dört şıklı (eski kaynak).
  Kolluk adayı bu hakları **Anayasa ve CMK üzerinden** bilir; AİHS sorusunun değeri ancak Sözleşme lafzının iç hukuktan
  ayrıldığı noktada doğar. Grup notu doğru: en çok aynalanan küme budur.
- **Bankada boş kalan ve AİHS'e özgü olan** (Anayasa/CMK/MSHUS bilgisi cevabı vermiyor, tersine yanlış şıkka
  götürüyor): md 2/2'nin bentleri (Anayasa 17/4 farkı), md 5'teki güvencelerin kişi kapsamı (5/3 yalnız 1.c; 5/4
  herkes), md 6/1'de duruşmanın kapatılma nedenleri (CMK 182 / Anayasa 141 farkı), md 6/3-c'de ücretsiz avukatın iki
  birikimli koşulu (CMK 150 farkı), md 8/2'ye özgü müdahale amacı, md 14'ün sayımı (Anayasa 10 / 6701 farkı),
  md 16'nın andığı maddeler.
- **Kapalı olan:** md 15'in tamamı ([118] + `2a4dfb54` açıklaması AİHS listesinin içeriğini yazıyor + 15/1 Anayasa 15
  aynası + 15/3 "Genel Sekreter" varsayılanı); md 1, 3, 4, 5/1, 7, 9, 10, 11, 12, 13 (§6).
- **Dürüst sayım: 7 yuva** (`aihs-h-p1` 4, `aihs-h-p2` 3) + 2 yedek. `aihs-h-p3` açılmadı: kalan maddelerde kestirmesiz,
  aynasız ve içtihatsız kurulabilecek yuva bulunamadı. **Beklenen KABUL 3–4.** Tur 21'de D grubunun 11 adayından 4'ü
  geçti; buradaki yuvalar daha dar seçildi ama ayna aynı ölçüde güçlü.
- **Metin.** md 1–18 1953'ten beri değişmedi (11. Protokol yalnız başlık ekledi; 15. Protokol Başlangıç'ı ve md 35'i
  değiştirdi, Başlangıç bankada yok). Banka resmî Türkçe çeviriyle aynı. Çeviri farkları küçük ve yuvaların dışında
  (Metnin durumu).

## Metnin durumu (BAĞLAYICI)

mevzuat.gov.tr bu belge için kaynak değildir (23-ek). Karşılaştırma echr.coe.int İngilizce özgünle yapıldı.

**Yürürlük.** md 1–18'de değişiklik, iptal ya da yürürlüğü bekleyen hüküm yok. "Son üç yılda değişen hüküm" listesi
**boştur**. md 2/1'deki ölüm cezası cümlesi 6 ve 13 No.lu Protokollerle aşılmıştır (grup P); bu cümle G grubunda soru,
şık ya da açıklama dayanağı olmaz.

**Madde madde (yuva maddeleri satır satır; diğerleri gözle):**

| Yer | Banka (resmî çeviri) | İngilizce özgün | Etki |
|---|---|---|---|
| 2/2 | "mutlak zorunlu olanı aşmayacak bir güç"; a) yasa dışı şiddete karşı korunma; b) usulüne uygun yakalama / tutulu kişinin kaçmasını önleme; c) ayaklanma veya isyanın yasaya uygun bastırılması | "no more than absolutely necessary"; (a) "in defence of any person from unlawful violence"; (b) "lawful arrest … escape of a person lawfully detained"; (c) "quelling a riot or insurrection" | örtüşüyor; **yuva açılabilir** |
| 5/2 | "en kısa sürede ve anladığı bir dilde" | "promptly, in a language which he understands" | örtüşüyor |
| 5/3 | "1.c fıkrasında öngörülen koşullar uyarınca … **derhal** … yargıç veya … sair bir kamu görevlisinin önüne"; teminat | "paragraph 1 (c) … brought **promptly** before a judge or other officer" | örtüşüyor; aynı "promptly" 5/2 ve 6/3-a'da "en kısa sürede", 5/3'te "derhal" diye çevrilmiş (anlam farkı yok, şıkta iki sözcük karşılaştırılmaz) |
| 5/4 | "kısa bir süre içinde karar verilmesi … bir mahkemeye başvurma" | "decided speedily by a court" | örtüşüyor; **yuva açılabilir** |
| 5/5 | "tazminat hakkına sahiptir" | "an **enforceable** right to compensation" | "enforceable" düşmüş; 5/5 yuva olmaz (zaten CMK 141 aynası) |
| 6/1 1. cümle | "… adil ve kamuya açık olarak ve makul bir süre içinde" | örtüşüyor | — |
| 6/1 son cümle | ahlak, kamu düzeni, ulusal güvenlik; küçüklerin çıkarları; taraflarının özel hayatının gizliliği; "aleniyetin **adil yargılamaya** zarar verebileceği kimi özel durumlarda ve mahkemece bunun kaçınılmaz olarak değerlendirildiği ölçüde" | "… or to the extent **strictly necessary** in the opinion of the court in special circumstances where publicity would prejudice **the interests of justice**" | ilk beş neden birebir; son neden serbest çevrilmiş ("adaletin yararı" → "adil yargılama"). Yuvada **son neden önerme olarak kullanılmaz** |
| 6/3-c | "maddî olanaklardan yoksun ise **ve** adaletin yerine gelmesi için gerekli görüldüğünde, **resen atanacak** bir avukatın yardımından ücretsiz" | "if he has not sufficient means … to be given it free **when** the interests of justice so require" | iki koşul birikimli, örtüşüyor; "resen atanacak" çeviride eklenmiş (özgünde yok). Şık "resen atanma"ya kurulmaz |
| 8/2 | "ulusal güvenlik, kamu güvenliği, ülkenin ekonomik refahı, düzenin korunması, suç işlenmesinin önlenmesi, sağlığın veya ahlakın veya başkalarının hak ve özgürlüklerinin korunması" | "national security, public safety or the economic well-being of the country, for the prevention of disorder or crime, …" | örtüşüyor; **yuva açılabilir** |
| 10/2, 11/2 | "kamu düzeninin sağlanması **ve** suç işlenmesinin önlenmesi" | "prevention of disorder **or** crime" | bağlaç farkı; 8/2'de aynı ifade "düzenin korunması" diye çevrilmiş. Çeldirici olarak kullanılan 10/2 değerleri bu ibare DIŞINDAN seçilir |
| 11/2 son cümle | "**meşru** sınırlamalar"; "yukarda anılan **haklarını** kullanılmasına" | "**lawful** restrictions" | "lawful" → "meşru" kayması + dizgi hatası (resmî çeviride de var). 11/2 zaten kapalı (§6) |
| md 14 | "… ulusal bir azınlığa aidiyet, servet, doğum başta olmak üzere herhangi başka bir duruma dayalı" | "… association with a national minority, property, birth or other status" | örtüşüyor; sayım açık uçlu ("other status") |
| md 16 | "10, 11 ve 14. maddelerin hiçbir hükmü … yabancıların siyasal etkinliklerine kısıtlama getirmelerini yasakladığı anlamında değerlendirilemez" | "Nothing in Articles 10, 11 and 14 …" | örtüşüyor |
| md 17, 18 | — | örtüşüyor | — |
| 4/1, 5/1-f, 6/3 | satır kırılmaları, 4/1'de nokta eksik | — | dizgi; soru konusu olmaz |
| 5/1-e | "kiş**l**erin" | — | resmî çeviride de aynı yazım hatası |

- Banka metnindeki yazım hataları ("kişlerin", "haklarını kullanılmasına", "Asağıdaki") resmî `convention_TUR`
  PDF'sinde de var; aktarım hatası değil.
- **Bankada AİHS Başlangıç'ı yok** (aihs.txt md 1 ile başlıyor). 15. Protokol'ün eklediği ikincillik / takdir payı
  paragrafı da dolayısıyla yok; zaten içtihat kavramıdır, soru konusu olmaz.

## §1 Resmî sorular

PAEM, Misyon, İçişleri ve GYS korpusunda AİHS adıyla soru yok. Kalite ölçütü `rapor-polis-mevzuati.md` §2–§9 ve
`rapor-anayasa.md`'deki Anayasa temel haklar soruları (aynı dersin ayna kümesi).

## §2 Bankada ölçülenler (grep kanıtıyla; yeniden sorulmaz)

Arama `ara.py` ile blok düzeyinde yapıldı; sayılar eşleşen soru sayısıdır.

| Madde | Arama (ih-ders) | Bankada ölçülen açı | Ayna bankada | Bu turda etkisi |
|---|---|---|---|---|
| Katalog | "Sözleşme(si)nde yer alan haklar" | [5] mülkiyet ana metinde yok; [28] "siyasi faaliyette bulunma hakkı" yok; [29] "vergi hizmeti hakkı" yok; [548] ek protokolle gelen hak (serbest seçim; 4 şık) | — | **katalog sorusu yazılmaz** |
| md 1 | "yabancı" 6 | [27] Sözleşme yetki alanındaki herkese uygulanır, karşılıklılık şartı yok (doğru cevap C) | Anayasa 16 (2 soru) | tükendi |
| md 2 | "yaşam hakk" 1 ([28] katalog); "güç kullan\|ayaklanma\|isyan" 2 (Locke; ilgisiz) | **0** | Anayasa 17: 17/4 listesi öncüllü ("isyan, meşru müdafaa, kaçmayı önleme" hepsi) ve "açıkça belirtilmeyen: zorunluluk hâli" | 2/2 boş; Anayasa listesi bankada ölçülü → yuva yalnız **fark** üzerinden |
| md 3 | "işkence" 25 | AİHS 3 içeriği 0 (isabetler İşkence Söz., CPT, katalog) | — | tek cümle, sağduyu: yuva yok |
| md 4 | "kölelik\|zorla çalış" 12 | [525] 4/3-b ve c'nin hangi madde olduğu; [118] zorla çalıştırma askıya alınabilir | Anayasa 18; MSHUS 8/3 | 4/3 listesi [525]'in kökünde iki bent olarak yazılı → yuva yok |
| md 5 | "yakalan\|gözalt\|tutukl\|özgürlüğünden yoksun" 5; "hâkim önüne\|yargıç önüne\|derhal" **0**; "tazminat" 3 (AİHM; ilgisiz) | [545] 5/1 sayımı ("şüphe ve delil yokken yakalama" yanlış; 4 şık) | Anayasa 19 (5: 48 saat, OHAL'de uzatma, tazminat, bildirim öncüllü); CMK 90–91 (24), 141 (3) | 5/1 ve 5/5 dolu; **5/3'ün kişi kapsamı ve 5/4 boş** |
| md 6 | "tercüman\|müdafi\|avukat" 6; "masum" 1; "aleni\|kapalı duruşma" 1 | [533] 6/3 a, b, c, e ("tercüman ücretli" yanlış; 4 şık); [503] unsurlar (silahların eşitliği; öğreti) | CMK 150 (3; biri "maddi olanaktan yoksunluk zorunlu müdafilik hâli **değildir**"); CMK 182/185 ("genel ahlak veya kamu güvenliği"; çocuk sanıkta kapalı); Anayasa 38 (5) | **6/1 kapatma nedenleri ve 6/3-c'nin koşulları boş**; 6/2, 6/3 diğer bentler dolu ya da ayna |
| md 7 | "kanunsuz ceza\|geriye" 3 | [118] askıya alınamaz; [5] katalog | Anayasa 38 (5) | ayna + İHEB/MSHUS ortak lafız; yuva yok |
| md 8 | "özel hayat\|konut\|yazışma" 15 | AİHS 8 içeriği 0 (statü/kuşak, [5] katalog); 8/2'ye özgü amacın anahtar sözcüğü **0** (üç bankada) | Anayasa 20 (5; kişisel veri) | **8/2 amaçları boş** |
| md 9 | "din \|vicdan" 13 | AİHS 9 içeriği 0 | Anayasa 24 | 9/2 "ulusal güvenlik yok" ekseni tur 21'de İHEB 29/2 (`cef75d6b`) ve ESKHUS 8 ile işlendi → yuva yok |
| md 10 | "ifade özgürlüğü\|radyo\|televizyon" 5 | AİHS 10 içeriği 0 | Anayasa 26 (4: radyo-TV-sinema izin sistemi, sınırlama sebepleri) | 10/1 son cümle ayna dolu; 10/2 yalnız çeldirici kaynağı |
| md 11 | "toplantı\|dernek\|sendika" 34 | AİHS 11 içeriği 0 (TİHEK, statü hakları, AİHM başvurucuları) | Anayasa 33 (2), 34 (4); tur 21 MSHUS 22/2 **RED** (gözcü: Anayasa 33 cümlesi bankada şık metni, satır 3111) | 11/2 son cümle aynı gerekçeyle kapalı |
| md 12, 13 | "evlen" 9, "etkili başvuru" 1 | yalnız katalog [29] | Anayasa 40 (1) | sağduyu; yuva yok |
| md 14 | "ayrımcılık\|eşitlik" 54; "azınlık" 4 | AİHS 14 sayımı 0 (isabetler 6701/TİHEK, kuşak, azınlık dilleri komitesi) | Anayasa 10 (4) | **boş** |
| md 15 | "olağanüstü\|askıya\|savaş" 12 | [118] (işkence + kanunsuz ceza askıya alınamaz; zorla çalıştırma alınabilir) | Anayasa 15 (8); **MSHUS md 4 `2a4dfb54`** in_review: açıklaması AİHS listesinde "borç nedeniyle hapsedilmeme, kişi olarak tanınma ve düşünce-vicdan-din özgürlüğü" bulunmadığını yazar | **15/2 kapalı** (her yön [118] ya da `2a4dfb54` ile cevap verir/alır); 15/1 Anayasa 15 aynası; 15/3 bkz. §6 |
| md 16 | "siyasal etkinlik\|siyasi faaliyet" 4 | [28] katalog; [257], [387], [390] statü hakları (ilgisiz) | Anayasa 16 (2: yabancılara milletlerarası hukuka uygun kanunla sınırlama) | **boş**; Anayasa 16 genel kural, ayırt etmez |
| md 17, 18 | "kötüye kullan" 2; "amaç dışında\|sınırlama\|kısıtlama" 3 | 0 (AYM bireysel başvuru, Anayasa 13) | Anayasa 13–14 | boş ama yuva zayıf (§3) |

## §3 Değer tablosu (yalnız aday maddeler)

Değer: Y yüksek (kolluk işlemi: güç kullanımı, yakalama/tutma, arama-iletişim müdahalesi, yabancı), O orta, D düşük
(yuva yok). ◆ = Sözleşme'ye özgü, aynadan ayrılan unsur.

| Madde | Hüküm | Değer | Bankada | Not |
|---|---|---|---|---|
| ◆ 2/2 | ölümün ihlal sayılmadığı güç kullanımı hâlleri | Y | 0 (Anayasa 17/4 dolu) | Anayasa 17/4'te olup 2/2'de olmayan hâl ve TCK 25'in kişi dışı kapsamı ayırt eder |
| ◆ 5/3 ↔ 5/4 | güvencelerin kişi kapsamı (5/3 yalnız 1.c; 5/4 yakalanan/tutulan herkes) | Y | 0 | kolluk: idari gözaltı (6458), akıl hastası/bağımlı tutma; Anayasa 19 herkesi hâkim önüne çıkardığı için ayna yanlış şıkka götürür |
| ◆ 6/1 son cümle | duruşmanın basına ve dinleyicilere kapatılma nedenleri | O–Y | 0 (CMK 182/185 dolu) | CMK 182 ve Anayasa 141'in iki nedeninden biri 6/1'de yok |
| ◆ 6/3-c | ücretsiz avukatın iki birikimli koşulu | Y | [533] başka bentler | CMK 150 bilgisi (yoksunluk zorunlu müdafilik nedeni değildir) yanlış şıkka götürür |
| ◆ 8/2 | özel hayata müdahalenin meşru amaçları | Y | 0 | 9–11/2'de bulunmayan tek amaç; arama, iletişimin denetlenmesi, konut |
| ◆ md 14 | ayrımcılık nedenlerinin açık sayımı | O | 0 | Anayasa 10 ve 6701'de olmayan neden; P12-1 ile aynı sayım (grup P) |
| ◆ md 16 | yabancıların siyasal etkinliklerinin kısıtlanması: hangi maddeler | O–Y | 0 | sezgiye aykırı öğe (ayrımcılık yasağı); kolluk: yabancıların toplantı/örgüt faaliyetleri |
| md 17 | hakları kötüye kullanma yasağının muhatapları | D–O | 0 | "en kapsamlı şık" kestirmesi; yedek |
| md 13 | etkili başvurunun mercii | D–O | katalog | "ulusal merci" ↔ mahkeme iki okumalı; yedek değil, §6 |
| 15/3 | aykırı tedbirlerin bildirildiği makam | O | 0 | Genel Sekreter varsayılanı (bankada onay ve fesih soruları da Genel Sekreter'i öğretiyor; tur 21 MSHUS 4/3 %40) → §6 |
| 1, 3, 4, 5/1, 5/2, 5/5, 6/2, 7, 9, 10, 11, 12, 15/1–2 | — | — | — | §6 |

## §6 Kaçınılacaklar (BAĞLAYICI)

- **İçtihat yasağı (EN SERT).** Doğru şık, çeldirici ya da açıklama dayanağı olmayacaklar: pozitif yükümlülük, etkili
  soruşturma yükümlülüğü, "kesinlikle orantılı" güç ölçütü, ölçülülük, "demokratik toplumda gereklilik" testi, "kanunla
  öngörülme" nitelikleri (erişilebilirlik, öngörülebilirlik), Engel kriterleri, "medeni hak"/"suç isnadı" özerk
  kavramları, makul süre ölçütleri, silahların eşitliği, susma hakkı ve kendini suçlamama (lafızda yok, içtihatla
  6/1'e okunur), lehe kanun ilkesi (lafızda yok, içtihatla md 7'ye okunur), "yargıç veya adli görev yapan kamu
  görevlisi" kapsamına savcının girip girmediği, md 13'ün mahkeme gerektirip gerektirmediği, md 14'ün "bağımlı"
  niteliği, md 17'nin hangi örgüt/söylemlere uygulandığı, md 18 ihlali örnekleri.
  - Sonuç: **6/3'e "susma hakkı / kendi aleyhine tanıklığa zorlanmama", md 7'ye "lehe kanun" yuvası AÇILMAZ** (lafza
    göre "Sözleşme'de yok" doğru görünür, ama içtihat bunları Sözleşme'ye okur: tartışmasız tek cevap kurulamaz).
- **Onay durumu, çekince, tarih.** Türkiye'nin hangi protokole taraf olduğu, çekince ve yorum beyanları, imza/yürürlük
  yılları; Başlangıç (bankada yok).
- **Tükenmiş (§2):** katalog ("hangi hak Sözleşme'de yer alır/almaz"); md 1 karşılıklılık [27]; 4/3 listesi [525];
  5/1 sayımı [545]; 6/3 a, b, c (kendini savunma ya da müdafi seçme), e (tercüman) [533]; md 15/2 listesi [118].
- **md 15 bütünüyle kapalı.** 15/2'nin her açısı [118] ya da `2a4dfb54` (MSHUS md 4; açıklaması AİHS listesini yazar)
  ile cevap verir veya alır. 15/1'in şartları ("kesinlikle gerektirdiği ölçüde", "uluslararası hukuktan doğan
  yükümlülükler") Anayasa 15/1'in neredeyse aynı lafzıdır ve bankada çok kez ölçüldü. 15/3: "Avrupa Konseyi Genel
  Sekreteri" bankada onay belgeleri ve fesih ihbarı sorularıyla AİHS'in varsayılan muhatabı olarak öğretiliyor; Avrupa
  belgesinde Avrupa organı sağduyusu da eklenince kör çözücü b-modu %40'ı kolayca geçer (tur 21 MSHUS 4/3 dersi).
  Ayrıca hiçbir yuvada "olağanüstü hâlde de askıya alınamaz" ya da "savaş fiilleri sonucu ölüm" önerme olarak yazılmaz.
- **Ayna (Anayasa / CMK cevabı veriyor):** 5/1 (Anayasa 19 + [545]); 5/2 bildirim (Anayasa 19/4, [533]-B "en kısa
  sürede"); 5/5 tazminat (Anayasa 19/son, CMK 141); 6/2 masumiyet (Anayasa 38/4); md 7 (Anayasa 38/1; İHEB 11/2 ve
  MSHUS 15/1 aynı lafız); 10/1 son cümle radyo-TV-sinema izin rejimi (Anayasa 26/1 sorusu bankada); 10/2 sınırlama
  sebepleri (Anayasa 26/2 soruları); 11/2 son cümle silahlı kuvvetler-kolluk-devlet idaresi kaydı (Anayasa 33; tur 21
  MSHUS 22/2 bu gerekçeyle RED, kör b-modu %40); 11/2 sınırlama sebepleri (Anayasa 34 iki soru); 15/1 (Anayasa 15).
- **"Sınırlama sebeplerinde hangisi yok" ekseni doydu.** Tur 21'de İHEB 29/2 (`cef75d6b`, ulusal güvenlik yok) ve
  ESKHUS 8 (`2239794f`) bu biçimde yayına hazır. 9/2 ("ulusal güvenlik yok") aynı cevabı tekrarlar: **yuva yok**. 8/2
  yuvası bu yüzden olumlu kökle kurulur (§7).
- **Sağduyu / tek cümle:** md 3, 12, 13 (merci: "ulusal merci" ↔ "mahkeme" iki okumalı; ihlalin resmî görevlilerce
  yapılması kaydı sağduyu), md 9/1 (din değiştirme özgürlüğü), 4/1–2.
- **Çeviri sorunlu ibareler** (Metnin durumu): 6/1'in son kapatma nedeni ("adil yargılamaya zarar"), 6/3-c'deki
  "resen atanacak", 5/5 (enforceable), 11/2 "meşru sınırlama". Bunlar doğru şık, önerme ya da ayırt edici unsur olmaz.
- **Kolluk bağı yok / düşük:** md 12 evlenme çağı, 4/3-b vicdani ret (ülke uygulaması öğreti/onay bilgisine kayar),
  5/1-e "serseri" terimi.
- **Belge adı ve kök:** "Avrupa İnsan Hakları Sözleşmesi'ne göre,". Madde numarası, "Türkiye bakımından", "AİHM'e göre",
  "Sözleşme ve içtihada göre" yazılmaz. Protokol hakkı (P1-3 seçim, P4-2 seyahat, P7) bu grupta şık olmaz (grup P).

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yedekten doldurmak zorunlu değildir. ◆ = Sözleşme'ye
özgü fark. Yuva satırlarında cevap yazılmadı; hükmün yeri ve açı verildi.

### `aihs-h-p1` güç kullanımı, özgürlükten yoksunluk, yargılama güvenceleri (tavan 6; önerilen 4)

| # | Hüküm | Açı / kök tipi | Bankada neden boş | Önerilen çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|
| 1 | ◆ 2/2 (a, b, c) ↔ Anayasa 17/4 | Olumsuz kök: ölümün yaşam hakkının ihlali sayılmadığı, mutlak zorunlu olanı aşmayan güç kullanımı hâlleri arasında **sayılmayan**. Doğru önermeler 2/2'nin üç bendi (b iki önermeye bölünebilir), lafza yakın kısa ad öbekleriyle. Yanlış önerme TEK: Anayasa 17/4'te olup 2/2'de olmayan hâl (öncelikli) **ya da** TCK 25'teki meşru savunmanın kişi dışındaki hak/mal unsuru — ikisinden yalnız biri. | AİHS 2 bankada yalnız katalogda; Anayasa 17/4 listesi iki soruda ölçüldü ama AİHS sayımıyla farkı hiç ölçülmedi | Anayasa 17/4 (bankada iki soru, kolluk adayının ezberi), TCK 25/1, PVSK 16 dili | Yanlış önerme tek "farklı kategori" (emir/mal) gibi durursa b-modu ≥%40. Doğru önermeler Anayasa 17/4 sözcükleriyle yazılırsa ayna bilgisi beş önermeyi birden "doğru" gösterir (lehte); "meşru müdafaa" sözcüğü önermede kullanılmaz, 2/2-a'nın lafzı ("bir kimsenin yasa dışı şiddete karşı korunması") kullanılır. "Savaş fiilleri" önermesi YASAK (15/2). md 2/1 cümlesi kullanılmaz (P6/P13). |
| 2 | ◆ 5/4 ↔ 5/3 (kişi kapsamı) | Koşul → kural, kısa vaka (≤250 krkt, unvanlı, adsız): kökte 5/1-f kapsamında (sınır dışı ya da iade işlemi derdest olduğu için) yasaya uygun tutulan bir kişi; sorulan, Sözleşme'ye göre bu kişi bakımından md 5'te açıkça tanınan güvence. Alternatif (vaka istemezse): "md 5'teki güvencelerden hangisi yalnız suç şüphesiyle yakalanan ya da tutulanlar için öngörülmüştür". **Vaka biçimi önerilir.** | 5/3–5/4 bankada 0 ("hâkim önüne\|yargıç önüne\|derhal" 0); [545] yalnız 5/1 sayımı | 5/3'ün iki unsuru (derhal yargıç önüne çıkarılma; makul sürede yargılanma ya da serbest bırakılma) ve 6/3'ün suç isnadına bağlı güvenceleri ([533]'te ölçülmeyen biçimde: ücretsiz avukat koşulu, masumiyet). Doğru güvenceyle aynı kapsamda olan 5/2 ve 5/5 **şıkka girmez** (ikinci doğru). | Anayasa 19/5 ("yakalanan veya tutuklanan kişi … hâkim önüne çıkarılır") herkes için olduğundan ayna yanlış şıkka götürür (lehte). Risk: "mahkemeye başvurma her tutulan için genel hak" sağduyusu; kör b-modu ≥%40 ise RED. Vakada "suç", "şüpheli" sözcüğü geçmez. **Grup P teması:** P7-1 (yabancının sınır dışı edilmesinde usul güvenceleri) ve P4-4 şıkka ve açıklamaya girmez. |
| 3 | ◆ 6/3-c ↔ CMK 150 | Doğrudan: suç ile itham edilen kişinin bir avukatın yardımından ücretsiz yararlanabilmesinin Sözleşme'deki koşulu. Doğru şık lafızdaki iki birikimli koşulu birlikte taşır; her çeldirici de iki unsurlu ("X ve Y") kurulur (ızgara: her unsur ≥2 şıkta). | [533] 6/3-c'nin yalnız "kendini savunma / müdafi seçme" yarısını ölçtü; ücretsizlik koşulu boş | CMK 150/1 (beyan + istem), 150/2 (çocuk, malul, sağır-dilsiz), 150/3 (alt sınırı beş yıldan fazla hapis); bankadaki CMK 150 sorusu adaya "maddi yoksunluk zorunlu müdafilik nedeni değildir" öğretiyor (lehte: ayna yanlış şıkka götürür) | Doğru şık tek "uluslararası/adalet" sözcüklü şık olarak göze batarsa kestirme; çeldiricilerden en az biri doğru şıkkın iki unsurundan birini taşımalı. "Resen atanma" ve "talep" unsuru doğru şıkta yer almaz (çeviri eki / lafızda yok). Şık uzunlukları ≤8 sözcük. |
| 4 | ◆ md 14 ↔ Anayasa 10, 6701 md 3 | Doğrudan: Sözleşme'de ayrımcılık yasağı bakımından **açıkça sayılan** nedenlerden biri ("açıkça sayılan" kilidi şart: sayım "herhangi başka bir durum" ile açık uçlu). | AİHS 14 sayımı bankada 0 | 6701 md 3'te olup md 14'te ad olarak geçmeyen ve md 14'teki hiçbir adla örtüşmeyen nedenler (engellilik, yaş, medeni hâl, sağlık durumu). | **YASAK çeldiriciler (iki okuma):** etnik köken (↔ ulusal/toplumsal köken), felsefi inanç (↔ "diğer kanaatler"), mezhep (⊂ din), siyasi görüş. Sağduyu "1950 metninde modern neden olmaz" ile doğruya yönelebilir; kör b-modu ≥%40 ise RED. **Grup P teması:** P12-1 aynı sayımı taşır; orkestratör ikisinden birini seçer. |

**p1 dağılımı:** olumsuz kök 1 (#1), koşul→kural 1 (#2), doğrudan 2. Vaka 1.

### `aihs-h-p2` sınırlama ve genel hükümler (tavan 6; önerilen 3)

| # | Hüküm | Açı / kök tipi | Bankada neden boş | Önerilen çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|
| 1 | ◆ 6/1 son cümle ↔ CMK 182, Anayasa 141 | Olumsuz kök (tırnaklı başlık önerilir: "duruşmanın basına ve dinleyicilere kapatılması" ile ilgili): Sözleşme'ye göre kapatma nedenleri arasında **yer almayan**. Doğru önermeler 6/1'in ilk beş nedeninden dördü (bugünkü kısa terimle). Yanlış önerme TEK: CMK 182/2 ve Anayasa 141/1'de olup 6/1'de sayılmayan neden. | CMK 182/185 ve Anayasa 141 kapatmayı bankada ölçtü; 6/1'in sayımı 0 | CMK 182/2 (bankada şık metni olarak geçiyor) | **İki okuma riski:** yanlış önerme "kamu düzeni" ya da "ulusal güvenlik"in alt türü sayılabilir mi? Gözcü, Sözleşme'nin kendi 8/2–11/2 sayımlarında bu üç kavramı AYRI saydığını lafızdan doğrulamalı; doğrulanamıyorsa yanlış önerme 8/2–11/2'nin başka bir değeriyle (ör. sağlığın korunması) değiştirilir. 6/1'in altıncı nedeni (çeviri kayması) önerme olmaz. "Karar alenî olarak verilir" önermesi kullanılabilir. |
| 2 | ◆ 8/2 ↔ 9/2, 10/2, 11/2 | **Olumlu kök** (doymuş "hangisi yok" ekseninden kaçmak için): Sözleşme'ye göre özel ve aile hayatına, konuta ve yazışmaya saygı hakkına kamu makamının müdahalesini haklı kılabilecek amaçlardan biri. Doğru şık 8/2'nin sayımında olup 9–11/2'de bulunmayan amaç. | 8/2'ye özgü amacın anahtar sözcüğü üç bankada 0 isabet; 8/2 hiç ölçülmedi | Komşu maddelerin gerçek değerleri: 10/2'ye özgü amaçlar (toprak bütünlüğü, gizli bilgilerin yayılmasının önlenmesi, yargı erkinin yetki ve tarafsızlığı, başkalarının şöhreti), 6/1'deki küçüklerin çıkarları. 8/2'de de geçen amaçlar (ulusal güvenlik, kamu güvenliği, suç önleme, sağlık, ahlak, başkalarının hakları) **şıkka girmez** (ikinci doğru). | Doğru şık sezgiye aykırı (lehte). Risk: 10/2 değerlerinden "yargı erki" ve "şöhret" özel hayatla ilgisiz görünüp sağduyuyla düşerse soru iki şıka iner; gözcü en az üç çeldiricinin özel hayatla ilişkili göründüğünü denetler ("gizli bilgiler", "küçüklerin çıkarları" güçlü). 6/1 ile aynı denemede çıkmaz (ikisi de sayım). **Grup P teması:** P4-2/3 sınırlama sebepleri; grup P bu eksende yuva açarsa orkestratör çapraz elemeyi denetler. |
| 3 | ◆ md 16 | Öncüllü (3–4 öncül, "hangileri"): Sözleşme'ye göre hükümlerinden hiçbirinin Taraflar'ın yabancıların siyasal etkinliklerine kısıtlama getirmesini yasakladığı anlamında değerlendirilemeyeceği belirtilen haklar/yasaklar. Öncüller md 16'nın andığı maddelerin hak adları + en az bir md 16 dışı hak. | 0; Anayasa 16 genel kuralı ayırt etmez | md 16 dışı ama "siyasal" görünen Sözleşme hakkı (din ve inancını açıklama özgürlüğü 9; özel hayat 8; etkili başvuru 13). Protokol hakları (P1-3 seçim) öncül olmaz. | Sezgiye aykırı öğe (md 16'nın andığı üç maddeden biri "siyasal hak" gibi görünmüyor) lehte. Risk: md 16 dışı öncülün sağduyuyla düşmesi (din özgürlüğü "siyasal değil") — öncül seçiminde en az biri siyasal görünmeli. Öncüllü soru partinin ≤1/5'i kuralı: p1+p2'de tek öncüllü budur. Kökte "md 16", "10, 11 ve 14" yazılmaz. |

**p2 dağılımı:** olumsuz kök 1 (#1), olumlu doğrudan 1 (#2), öncüllü 1 (#3).

### `aihs-h-p3` — AÇILMADI

Yeterli yuva yok: kalan maddeler ya bankada/aynada dolu ya da içtihatsız tek cevap kurulamıyor (§6).

### Yedek (yalnız p1/p2'de bir yuva kestirmesiz kurulamazsa; birlikte değil)
- **md 17 (muhataplar):** Sözleşme'deki hiçbir hükmün hakların yok edilmesini amaçlayan etkinliğe girişme hakkı
  verdiği biçiminde yorumlanamayacağı kuralının kimler bakımından öngörüldüğü. Risk: doğru şık "en kapsamlı küme"
  kestirmesine açık; ızgarada üç unsur (devlet / topluluk / kişi) en az ikişer şıkta ve tam küme tek şıkta olmayacak
  biçimde kurulamıyorsa yazılmaz. Sınav değeri 3'ün altında kalırsa yazılmaz.
- **md 18 ↔ md 17 ayrımı:** yazılmaz (başlık eşleştirme; kök–şık yankısı kaçınılmaz).

**Diğer gruplarla temas özeti:** p1 #2 ↔ P (P7-1, P4-4); p1 #4 ↔ P (P12-1, aynı sayım: biri seçilir); p2 #2 ↔ P
(P4-2/3 sınırlama sebepleri); p1 #1 ↔ P (yalnız md 2/1 dışlanarak). Grup M ile temas yok (md 15/3 Genel Sekreter
ekseni kapalı tutuldu).

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** `ih-ders-sorulari.txt`, `aihs-mevcut-sorular.txt`, `anayasa-mevcut-sorular.txt` ve
   `5271-mevcut-sorular.txt`'te hükmün anahtar sözcükleriyle ara (ör. "ayaklanma", "isyan", "meşru müdafaa", "derhal",
   "hâkim önüne", "kapalı", "kamu güvenliği", "müdafi", "maddi olanak", "ekonomik", "azınlık", "yabancı", "siyasi").
   Bir sorunun kökü ya da şıkkı yuvanın cevabını yazıyorsa yuva boş kalır. `2a4dfb54` (MSHUS md 4) açıklamasını oku:
   orada adı geçen AİHS hakkı hiçbir şıkta "askıya alınabilir/alınamaz" bağlamında kullanılmaz.
2. **Kök:** "Avrupa İnsan Hakları Sözleşmesi'ne göre," ile açılır; madde numarası, "Türkiye bakımından", "AİHM
   içtihadına göre" yok. Ayırt edici unsur kökte kilitli (ör. "açıkça sayılan", vakadaki tutulma nedeni).
3. **Dayanak yalnız lafız.** Açıklama yalnız md 1–18 lafzına ve aynanın (Anayasa/CMK) lafzına dayanır; AİHM kararı,
   kavramı ya da ölçütü anılmaz (§6 listesi). "Sözleşme'de yer almaz" diyen açıklama, "içtihatla tanınır" gibi bir
   cümle KURMAZ; yalnız sayımda bulunmadığını söyler.
4. **Ayna kuralı.** Her soruda en az bir çeldirici, aynı hakkı düzenleyen Anayasa/CMK hükmünün Sözleşme'den farklı
   değeridir; Anayasa/CMK bilgisi tek başına doğruya götürüyorsa soru değersizdir.
5. **Çeviri sorunlu ibareler** (Metnin durumu) şıkta ve açıklamada kullanılmaz. Banka yazım hataları ("kişlerin",
   "haklarını kullanılmasına") düzeltilmiş biçimde yazılır.
6. **Bugünkü kısa terim.** Şıklar lafzın kısaltılmışıdır, medyan ≤5 sözcük; uzun lafız cümlesi şıkka taşınmaz.
   "Yalnızca", "her durumda", "kesinlikle" gibi mutlak sözcük şıkta yalnız lafızda varsa.
7. **Dağılım (en çok 7 soru):** olumsuz kök en çok 2 (p1 #1, p2 #1); öncüllü 1 (p2 #3); vaka 1 (p1 #2); "hangisi
   doğrudur" 0. Doğru şık harfi dağıtılır.
8. **"Kestirmesiz kuramadım" kararı geçerlidir** (özellikle p1 #2, p1 #4, p2 #1). Bırakılan yuva
   `aday/tur23-g-birakilan.md`'ye gerekçesiyle yazılır.

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu: içtihat kavramı (ölçülülük, pozitif yükümlülük, susma hakkı, lehe kanun, savcının yargıç
   sayılıp sayılmadığı), onay/çekince, tükenmiş küme ([5], [27], [28], [29], [118], [525], [533], [545], [548]), md 15,
   çeviri sorunlu ibare, protokol hakkı?
2. **`2a4dfb54` testi:** hiçbir şık ve açıklama AİHS'in askıya alınamayan haklarını saymıyor ya da o sorunun
   açıklamasındaki AİHS bilgisini kullanmıyor mu?
3. p1 #1: yanlış önerme tek mi; doğru önermeler 2/2'nin a, b, c bentleriyle birebir mi; "savaş fiilleri" ya da md 2/1
   (ölüm cezası infazı) önermesi var mı? Yanlış önerme TCK 25 ise "kişi" ↔ "hak/mal" farkı lafızla doğrulandı mı?
4. p1 #2: doğru şıkkın 5/1-f kapsamındaki kişiye de uygulandığı lafızla ("yakalama veya tutulma yoluyla özgürlüğünden
   yoksun kılınan herkes") doğrulandı mı; çeldiricilerin her biri yalnız 1.c ya da yalnız suç isnadı için mi; 5/2 ve
   5/5 şıkta var mı (ikinci doğru)? P7-1 açıklamada anılıyor mu?
5. p1 #3: doğru şık iki koşulu birlikte mi taşıyor; çeldiricilerden biri iki koşulun yalnız birini taşıyıp "eksik
   doğru" olarak tartışılabilir mi (soru "hangi koşula bağlanmıştır" ise tek unsurlu şık yanlıştır; gözcü kök
   ifadesinin tam küme istediğini denetler)? "Resen" unsuru şıkta mı?
6. p1 #4: kökte "açıkça sayılan" kilidi var mı; çeldiricilerden biri md 14'teki bir adla (köken, kanaat, din)
   örtüşüyor mu?
7. p2 #1: yanlış önerme gerçekten 6/1'de yok ve öteki dört önerme gerçekten 6/1'de var mı; yanlış önerme "kamu düzeni /
   ulusal güvenlik"in alt türü diye okunabilir mi (iki okuma → rötuş)?
8. p2 #2: 8/2'de de geçen bir amaç şıkta var mı (ikinci doğru); en az üç çeldirici özel hayatla ilişkili görünüyor mu?
9. p2 #3: öncül sayısı ve kombinasyon şıkları ızgaralı mı; md 16 dışı öncül sağduyuyla düşüyor mu?
10. Kör çözüm: "Anayasa 17/4 tek farklı kategori" (p1 #1), "mahkemeye başvuru genel hak" (p1 #2), "adalet sözcüklü
    şık" (p1 #3), "eski metin modern neden saymaz" (p1 #4), "CMK kapatma nedeni" (p2 #1), "tuhaf amaç doğrudur"
    (p2 #2) kestirmeleri doğruya ≥%40 götürüyor mu? Götürüyorsa RED.
11. Partiler arası: p2 #1 ve p2 #2 aynı denemede çıkmamalı (ikisi de sayım); p1 #4 ile grup P'nin P12-1 yuvası, p2 #2 ile
    P4-2/3 yuvası birlikte yazıldıysa orkestratöre bildirilir. Tur 21'in iheb-p1-02 ve eskhus-p1-01 sorularıyla
    "sınırlama sayımı" ekseninde aynı denemede çıkmama notu p2 #1–#2 için de geçerlidir.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni (`aihs.txt`, md 1–18)** — resmî `convention_TUR` ile aynı; kusurlar çeviriden:
1. **5/5:** "enforceable right to compensation" → "tazminat hakkı"; "enforceable" (icra edilebilir) karşılıksız.
2. **6/3-c:** "resen atanacak" ibaresi özgünde yok ("to be given it free").
3. **6/1 son nedeni:** "the interests of justice" → "adil yargılama"; "strictly necessary" → "kaçınılmaz".
4. **11/2 son cümle:** "lawful restrictions" → "meşru sınırlamalar"; ayrıca "haklarını kullanılmasına" dizgi hatası.
5. **"prevention of disorder or crime":** 8/2'de "düzenin korunması, suç işlenmesinin önlenmesi", 10/2 ve 11/2'de
   "kamu düzeninin sağlanması **ve** suç işlenmesinin önlenmesi" (bağlaç ve terim tutarsız).
6. **"promptly":** 5/2 ve 6/3-a'da "en kısa sürede", 5/3'te "derhal" (aynı özgün sözcük iki karşılık).
7. **Dizgi:** 5/1-e "kişlerin"; 4/1 nokta eksik ve kırık satır; 5/1-f ve 6/3'te kırık satır. Başlangıç bankada yok.

**Bankadaki sorular (`ih-ders-sorulari.txt`)**

| Soru | Bulgu | Öneri |
|---|---|---|
| [533] (6/3), [545] (5/1), [548] (ek protokol hakkı) | **DÖRT ŞIKLI** (Beş Şık Kuralı). `ih-ders`'te toplam 64 dört şıklı soru var ([74]–[83], [531]–[589] arası); bu üçü AİHS md 1–18'e değiyor. | Bilgi olarak bildirilir; düzeltme kullanıcı kararı. |
| [545] A | "Bir küçüğün gözetim altında **ıslahı**" — 5/1-d lafzı "gözetim altında **eğitimi**" ("educational supervision"). | Doğru önerme olarak kullanılmış; terim eski çeviriden. Not. |
| [545] B | "mahkûm edilmesi üzerine yasaya uygun olarak **yakalanması veya** tutulması" — 5/1-a yalnız "tutulması". | Önerme doğru olarak kullanılmış; lafızdan geniş. Not. |
| [545] D | "Toplum için tehlike teşkil eden bir akıl hastası …" — "tehlike" şartı 5/1-e lafzında yok (içtihat ölçütü). | Önerme doğru olarak kullanılmış; lafız dışı nitelik. Not. |
| [503] | "Silahların eşitliği ilkesi" adil yargılanmanın unsuru olarak (doğru öğe) — AİHS lafzında yok, içtihat/öğreti. | Öğreti sorusu; bu turda dayanak olmaz. Not. |
| [28] | "Siyasi faaliyette bulunma hakkı" Sözleşme'de yer almaz (anahtar E). md 11 (dernek; siyasi parti) ve md 16 (yabancıların siyasal etkinlikleri) karşısında tartışmaya açık bir ifade. | Anahtar savunulabilir (adlandırılmış hak yok); not. |
