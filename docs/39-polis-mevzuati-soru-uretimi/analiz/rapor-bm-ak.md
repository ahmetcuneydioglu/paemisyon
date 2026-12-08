# BM Andlaşması ve Avrupa Konseyi Statüsü: sınav ve kaynak analizi (tur 21, grup F)

Doc 39, 3 Ara 2026. Analist raporu; soru YAZMAZ, yuva önerir. Brif: `21-ek-insan-haklari-belgeleri.md` (özellikle tuzak 2: İLK HÂL) + `20-ek` "Analist brifi".

Kaynaklar:
- `mevzuat/bm-andlasmasi.txt` (Başlangıç + md 1–111; RG 24/8/1945, 1945 ilk hâli), `bm-andlasmasi-notlar.txt` (112 satır, hepsi aynı künye notu; maddeye özgü not yok), `-mevcut-sorular.txt` (boş), `-diger-konu-sorulari.txt` (29; hepsi İnsan Hakları konusunda, `ih-ders`'te de var), `-cakisma-sorulari.txt` (111; 94'ü İnsan Hakları, kalanı Genel Kültür/Anayasa md 166 ESK/İdare: ilgisiz ya da GK tekrarı).
- `mevzuat/ak-statusu.txt` (Başlangıç + md 1–42; RG 17/12/1949, 1949 ilk hâli), `ak-statusu-notlar.txt` (43 satır, aynı künye notu), `-mevcut-sorular.txt` (boş), `-diger-konu-sorulari.txt` (16; hepsi `ih-ders`'te), `-cakisma-sorulari.txt` (101; 91'i İnsan Hakları/AİHS, kalanı GK ve İnkılap).
- **Asıl komşu banka:** `mevzuat/ih-ders-sorulari.txt` (591 soru). Hedefli süzgeçle BM kümesinde ≈85, AK/Bakanlar Komitesi kümesinde ≈72 eşleşme (ikincisinin ≈30'u AİHM–Bakanlar Komitesi ilişkisi; Statü'yü ölçmez). Süzgeç betiği: scratchpad `analist-f/betik/bloklar.py`; döküm `analist-f/bm-banka.txt`.
- Resmî sınav korpusu (`analiz/resmi-*.txt`, `stil-cikmis.txt`): BM/AK sorusu **yok** (grep boş). PAEM'in bu belgelere bakışı yalnız bankadaki İnsan Hakları dersi sorularından okunur.
- Yan bilgi: Doc 56 bilgi kartları bu iki belgeyi kartladı (`docs/56-bilgi-kartlari/08-uluslararasi-belgeler.md` §8; `denetim/ih-avrupa-konseyi.md`). Oradaki K4/K9 bulguları bu raporla karşılaştırıldı; aşağıda kaynak olarak anılır.

**Bugünkü metinle karşılaştırma (BAĞLAYICI adım).**
- **BM:** un.org resmî İngilizce tam metin indirildi (`analist-f/indirilen/un-charter.html` → `un-charter.txt`, 3 Ara 2026). Sayfadaki "Note on Amendments to Articles 23, 27, 61, 109" notu, Şart'ta bu dört madde dışında değişiklik olmadığını belirtir. Banka metniyle madde/fıkra yapısı betikle eşlendi (`betik/bm-yapi.py`): fark yalnız liste biçiminde (md 1, 2, 13, 55, 73, 76, 77, 86, 87) ve md 61'de (bugün 4 fıkra). Değişmemiş maddeler fıkra fıkra okunarak karşılaştırıldı (Türkçe–İngilizce; sözcük sözcük betik karşılaştırması dil farkı yüzünden yapılamaz).
- **AK:** coe.int ve rm.coe.int (ETS 001 konsolide PDF, `rm.coe.int/1680306052`) bu ortamdan **Cloudflare 403** ile erişilemedi (curl ve WebFetch; `indirilen/coe-*.bin` hata sayfaları). Yerine coe.int konsolide PDF'inin birebir kopyası kullanıldı: `lagen.nu/coe/001` (kaynak alanı "www.coe.int", sayfa altlıkları "ETS 1 – Statute of the Council of Europe, 5.V.1949", md 26 dipnotu Nisan 2022'ye kadar) ve çapraz kontrol için Minnesota Üniv. arşivi `hrlibrary.umn.edu/euro/ets1.html` (2023 arşivi; dipnot eşlemesi açık). İki kopya md 1–42'de aynı. **Bulguların coe.int'te bir insan tarafından bir kez gözle teyidi önerilir** (yalnız aşağıdaki değişiklik listesi için).

**İşaretler.** Açı: **M** merci · **Ş** şart · **Sn** sonuç · **S** süre/sayı · **K** kapsam · **A** iki yakın hükmü ayırt etme · **V** vaka. Değer **Y/O/D**. **[İH]** ilk hâl tuzağı olan madde (yuva açılmaz). **[UF]** metin değişmedi ama bugün farklı uygulanıyor/işlevsiz (yuva açılmaz). **[T]** çeviri kusuru. **dolu** bankada ölçülmüş.

## 0. Özet tablo

| Belge | Resmî sınav sorusu | Bankada ilgili soru (yaklaşık) | Bankada dolu kümeler | Boş ve değerli kümeler | Yuva (ana / yedek) | Beklenen KABUL |
|---|---|---|---|---|---|---|
| BM Andlaşması | 0 | ≈55 (Andlaşma, organlar, GK, GA, ESK, UAD, Genel Sekreter) | ana organlar listesi; GK üye sayısı/daimî üyeler/geçici üye süresi/oy sayısı; ESK üye sayısı ve süresi; üyeliğe kabul (GK tavsiyesi + GA); Genel Sekreter atanması ve "en yüksek memur"; GA temsilci sayısı, önemli kararlarda 2/3, olağanüstü toplantı; md 25 bağlayıcılık; UAD'nin başlıca yargı organı oluşu; imza yeri/yılı | VII. bölüm (md 39–42, 50, 51); md 2/7; md 5–6 askıya alma/ihraç; bölgesel düzenlemeler (md 52–54); UAD kararına uymama ve istişari görüş (md 94/2, 96); md 35/2; md 102 | 11 / 6 | 4–6 |
| AK Statüsü | 0 | ≈20 (organlar, merkez, dil, Genel Sekreter, amaç, Bakanlar Komitesi/Parlamenter Meclis bileşimi) | organlar (md 10; bankada Statü dışı organ sayımıyla çatışmalı); merkez Strazburg (md 11); resmî diller (md 12); Bakanlar Komitesi = Dışişleri Bakanları ve "karar organı" (md 13–14); Parlamenter Meclis danışma organı ve milletvekillerinden oluşur (md 22, 25); Genel Sekreter'in atanması ve Bakanlar Komitesine sorumluluğu (md 36–37); amaçlar (md 1) | üyelik şartı ve ağır ihlal yaptırımı (md 3, 8); üyeliğe kabul (md 4 + 20/c); çekilme (md 7); Meclis temsilcilerinin dokunulmazlığı (md 40); toplantı gizliliği/aleniyeti (md 21, 35) | 6 / 4 | 2–4 |

- **Banka boş değil, ama yalnız "organ kartviziti"ni ölçüyor.** BM kümesindeki ≈55 sorunun hemen hepsi organ adı, üye sayısı, süre, merkez, kabul ve atama mercii sorusudur; Andlaşma'nın işleyiş hükümleri (zorlama tedbirleri, meşru müdafaa, iç işlere karışmama, askıya alma/ihraç, Divan'ın istişari görüşü) bankada **hiç** ölçülmemiş. AK'da da durum aynı: üyelik mekanizması (giriş, çekilme, ağır ihlal) boş.
- **İlk hâl tuzağı sayı sorularını neredeyse bütünüyle kapatıyor.** Bankanın en sık sorduğu sayılar (GK 15/5/10, oy 9, ESK 54, md 26 temsilci sayıları) banka metninde 1945/1949 değerleriyle durur. Bu sayılar ne doğru şık ne çeldirici ne açıklama olur. Bankada zaten dolu oldukları için kayıp yoktur.
- **PAEM'in bakışı.** İnsan Hakları bloğu 10 soru; bu belgeler AİHS ve kuşak hakları yanında kenarda kalır. Kolluk bağı zayıftır; değer, "örgüt nasıl işler" sorusundadır: kim karar verir, hangi şartla, hangi sırayla. Yuvalar yalnız örgüt yapısı, organların yetkisi, üyelik/askıya alma/çıkarma, VII. bölüm ve bölgesel düzenlemelerle sınırlı tutuldu; bütçe, aidat, imza/onay/yürürlük, vesayet ve geçiş hükümlerinde yuva yok.
- **Dürüst sayım.** BM'de kestirmesiz, değişmemiş ve bankada ölçülmemiş 11 yuva; AK'da 6. Varsayılan merci kestirmesi ("barış ve güvenlik → Güvenlik Konseyi") bu belgede güçlüdür; tur 20 dersine göre yuvaların yaklaşık yarısı kör çözücüden döner. Beklenen KABUL toplam 6–10.

## Metnin durumu (BAĞLAYICI)

### A. BM Andlaşması — banka metni 1945 ilk hâli

**A1. Resmen değiştirilen hükümler [İH] — yuva AÇILMAZ, değer ne şık ne açıklama olur**

| Madde | Banka metni (1945) | Bugün (un.org) | Değişiklik |
|---|---|---|---|
| 23/1 | GK "onbir" üye; diğer "altı" üye GA'ca seçilir; daimî üyeler: Çin Cumhuriyeti, SSCB, Fransa, Birleşik Krallık, ABD | on beş üye; on daimî olmayan üye | GA 17/12/1963, yürürlük 31/8/1965 |
| 23/2 | ilk seçimde "üçü bir yıl için" | artıştan sonraki ilk seçimde ek dört üyeden ikisi bir yıl | aynı |
| 27/2 | usul kararları "yedi" üyenin olumlu oyu | dokuz | aynı |
| 27/3 | diğer kararlar daimî üyelerin hepsinin oyu dahil "yedi" üye | dokuz | aynı |
| 61/1–3 | ESK "18" üye; her yıl "altı" üye üç yıllığına; 61/3 ilk seçim geçiş hükmü (bir/iki yıl) | 54 üye; her yıl 18 üye; 61/3 27→54 geçiş hükmü; temsilci cümlesi ayrı fıkra (61/4) | GA 1963 (18→27, yürürlük 31/8/1965) ve 20/12/1971 (27→54, yürürlük 24/9/1973) |
| 109/1 | gözden geçirme konferansı: GA 2/3 + GK'nın "herhangi yedi" üyesi | herhangi dokuz üye | GA 20/12/1965, yürürlük 12/6/1968 |

Dikkat: **109/3'teki "yedi" DEĞİŞMEDİ** (un.org notu açıkça belirtir; tek seferlik onuncu yıl hükmü). Yine de 109'un tamamı dışarıda (tükenmiş hüküm).

**A2. Metin değişmedi, bugün farklı uygulanıyor ya da işlevsiz [UF] — yuva AÇILMAZ**

| Madde | Durum |
|---|---|
| 23/1, 110/3 devlet adları | Çin'in sandalyesi 1971'den beri Çin Halk Cumhuriyeti'nde (GA 2758 (XXVI)); SSCB'nin yerinde 1991'den beri Rusya Federasyonu. Metin değişmedi. Devlet adı şıkkı yazılmaz. |
| 27/3 | Daimî üyenin çekimser kalması uygulamada veto sayılmaz (yerleşik uygulama); uyuşmazlığa taraf üyenin çekimser kalma zorunluluğu da uygulamada tutarsız işletilir. Madde zaten [İH]. |
| 12/1 | GK bir konuyla meşgulken GA'nın tavsiye yasağı uygulamada gevşedi (Barış İçin Birleşme 377 (V), 1950; UAD 2004 Duvar istişari görüşü). Kural sorusu tartışmalı; dışarıda. |
| 16, 18/2'nin vesayet kısmı, 75–91 (XII–XIII. bölümler), 86 | Vesayet Konseyi 1 Kasım 1994'ten beri faaliyetini askıya aldı; vesayet altında ülke kalmadı. Dışarıda. |
| 26, 43–47 | Md 43 özel anlaşmaları hiç yapılmadı; hava birlikleri (45) ve Askerî Kurmay Komitesi (47) işlevsiz. Dışarıda. |
| 53/1 ikinci cümlenin "düşman devlet" kısmı, 53/2, 77/1-b, 107 | "Düşman devlet" hükümleri işlevsiz; GA 2005 Dünya Zirvesi Sonuç Belgesi (60/1 §177) silinmelerine karar verdi, metinde duruyor. 53/1'in yalnız ilk iki cümlesi (izin şartı) kullanılabilir. |
| 106 | Geçiş dönemi güvenlik düzenlemesi; tükendi. |
| 41–42 uygulaması | GK md 42'ye geçmek için md 41'i önce denemek zorunda değil (metin: "uygun olmayacaklarına **veya** uygun olmadıklarının sabit olduğuna"). "Önce 41 denenir" önermesi doğru şık olarak yazılmaz. Silah ambargosu uygulamada md 41 tedbiridir ama listede adı geçmez: ne doğru ne yanlış şık. |

**A3. Çeviri ve terim farkları [T] (soru konusu olmaz; kök/şık bugünkü terimle yazılır)**

| Yer | Banka metni | Özgün / bugünkü terim |
|---|---|---|
| bütün metin | Güvenlik Meclisi · Ekonomik ve Sosyal Meclis · Vesayet Meclisi · Milletlerarası Adalet Divanı · Sekreterlik · ihtisas müesseseleri · uzuv | Güvenlik Konseyi · Ekonomik ve Sosyal Konsey · Vesayet Konseyi · Uluslararası Adalet Divanı · Sekretarya · uzman kuruluşlar · organ |
| 18/2, 23/1–2 | "süresiz üyeler" | non-permanent (daimî olmayan / geçici) |
| 23/1, 27/3, 47/2, 108, 109/2 | "süreli üyeler" / "süreli olarak temsil edilmeyen" | permanent (daimî) |
| 28/1 | "süreli olarak yerine getirebilecek" | continuously (sürekli) |
| 101/2 | "süreli olarak mahsus memurlar" | permanently assigned |
| 43/1 | "Kurulun emrine" | at the disposal of the **Security Council** (çeviri kayması: "Kurul" GA'yı çağrıştırır) |
| 12/2 ikinci yarı | "Sekreterlik … haberdar eder" | Secretary-General shall similarly notify |
| 61/3 | temsilci cümlesi 61/3'e bitişik | 1945 özgününde de ayrı fıkra (61/4) |
| 105/1 | son sözcük okunamıyor | "shall enjoy … such privileges and immunities as are necessary" — tamamlama yapılmaz, md 105 dışarıda |

### B. Avrupa Konseyi Statüsü — banka metni 1949 ilk hâli

**B1. Resmen değiştirilen hükümler [İH] — yuva AÇILMAZ** (konsolide metnin dipnotları)

| Madde | Banka metni (1949) | Bugün | Değişiklik |
|---|---|---|---|
| 23 | Meclis yalnız Bakanlar Komitesinin havale ettiği ya da gündemine alınmasını Komitenin onayladığı meseleleri görüşür; 23/b'de gündem belirlenirken diğer örgütleri "Komite" gözetir | Meclis Konsey'in amaç ve kapsamındaki **her** meseleyi görüşür, gündemini **kendisi** belirler; Komitenin havale ettiğini de görüşür | Mayıs 1951 |
| 25 | Temsilciler "Hükümetlerce kabul edilmiş usule uygun olarak" tayin edilir; 25/b–c görevden alma yasağı ve vekil | Temsilciler ulusal parlamentolarınca üyeleri arasından seçilir/atanır; görev süresi ve yeniden atama alt paragrafları eklendi (25/b–c); görevden alma ve vekil 25/d–e oldu | Mayıs 1951 (ilk cümle), Mayıs 1953 (iki alt paragraf), Ekim 1970 |
| 26 | On kurucu devletin temsilci sayıları (Fransa/İtalya/İngiltere 18 …) | 46 devletin listesi (Türkiye 18) | Aralık 1951'den Nisan 2022'ye 32 değişiklik |
| 27 | Komite üyelerinin Mecliste söz alması | "veya yedekleri" eklendi | Mayıs 1951 |
| 34 | Olağanüstü oturuma Bakanlar Komitesi, Meclis Başkanının muvafakatiyle çağırır | Komitenin **ya da** Meclis Başkanının girişimiyle, aralarında anlaşarak (tarih ve yer de anlaşmayla) | Mayıs 1951 |
| 38 | (a)–(d) | (e) eklendi: Genel Sekreter tavsiyelerin mali tahminini sunar; ek harcama isteyen karar, tahmin onaylanmadan kabul edilmiş sayılmaz | Mayıs 1951 |
| 10 ve bütün metin: organ adı | "İstişari Assamble" | Statü metninde hâlâ "Consultative Assembly"; Bakanlar Komitesi Şubat 1994'te bütün belgelerde "Parlamenter Meclis" adının kullanılmasına karar verdi | Statü değişikliği değil, ad kararı |

Statü dışı ama statü niteliğinde metin: Bakanlar Komitesinin Mayıs 1951 kararı (ETS 6 grubundaki "statü niteliğindeki metinler"): Komite, bir devleti üyeliğe (md 4, 5) davet etmeden ya da bir üyeyi çekilmeye (md 8) davet etmeden önce **Meclise danışır**. Bu metin bankada yok; aşağıda çeldirici yasağı olarak işlenir (§6).

**B2. Metin değişmedi, bugün farklı uygulanıyor ya da işlevsiz [UF] — yuva AÇILMAZ**

| Madde | Durum |
|---|---|
| 5 | Ortak üyelik işlevsiz (son örnekler 1950'ler). Ayrıca çeviri kusuru (B3). |
| 20/a | Tavsiyelerde (15/b) oy birliği kuralı uygulamada işlemiyor (Doc 56 denetçisi PLAUSIBLE; burada coe.int'e erişilemediği için **doğrulanamadı**). 20/a'nın oy birliği listesi dışarıda. |
| 21/c | Komitenin Meclis oturumundan önce zorunlu toplanması uygulamada işlemiyor (Doc 56 PLAUSIBLE; doğrulanamadı). |
| 29 (ii), 31 | 1949'daki "gündem için Komiteye teklif" usulünün artığı; md 23 değişince anlamı kalmadı. |
| 32 | "Yılda bir olağan oturum, en çok bir ay": uygulamada olağan oturum dört bölüm hâlinde toplanır; bankadaki [198] E "yılda 4 kez toplanır" der. Çatışmalı. |
| 38/b | Katkı payının yalnız nüfusa göre belirlenmesi (Doc 56 PLAUSIBLE); zaten mali, dışarıda. |
| 14 | Metin "Dışişleri Bakanları" der; Komite uygulamada çoğunlukla Bakan Yardımcıları (daimî temsilciler) düzeyinde toplanır. Bankada dolu ([490]); dışarıda. |
| 10 | Statü iki organ sayar (Bakanlar Komitesi, Meclis; ikisine Sekretarya hizmet eder). Bankadaki [486] ve [527] Yerel ve Bölgesel Yönetimler Kongresi'ni ve Genel Sekreter'i "organ" sayar. Yeni soru md 10'u ölçerse bankayla çelişir; dışarıda. |

**B3. Çeviri ve terim farkları [T]**

| Yer | Banka metni | Özgün / bugünkü terim |
|---|---|---|
| bütün metin | İstişari Assamble · Umumi Kâtip / Genel Kâtip · Sekretarya · temsilci · ihbar | Parlamenter Meclis (Danışma Meclisi) · Genel Sekreter · Sekretarya · temsilci · bildirim |
| 1/a | "siyasi, iktisadi ilerlemelerini sağlamak" | "economic and social progress" (1949 özgünü de böyle; "siyasi" yanlış, "sosyal" eksik). Doc 56'da da bulundu. |
| 5/a ikinci cümle | "üye sıfatını iktisap eder" (md 4'ün cümlesi tekrarlanmış) | "shall become an associate member" |
| 36/e | "teklifi kabil olmıyan" | telifi (bağdaşmayan) |
| 30, 32 | "Assabmle'nın", "Assemble" | dizgi hatası |
| 20/a (5) | "Madde 1) d" | Article 1.d |

**Değişmemiş olduğu doğrulanan ve yuvaya uygun hükümler.** BM: md 2/4, 2/7, 5, 6, 35, 39, 40, 41, 42, 50, 51, 52/2, 53/1 (ilk iki cümle), 54, 94, 96, 99, 102, 103. AK: md 1/d, 3, 4, 7, 8, 9, 15/b, 20/c, 21/a–b, 35, 36/d, 40/a. Hepsi un.org metni / coe.int konsolide kopyasıyla fıkra fıkra aynı (dil farkı dışında).

## §1 Resmî sorular

Resmî PAEM/kurum sınavı korpusunda (`analiz/resmi-polis-mevzuati.txt`, `resmi-idare-personel.txt`, `stil-cikmis.txt`) BM Andlaşması ya da AK Statüsü sorusu yok. PAEM'in bu belgeleri nasıl sorduğu yalnız bankadaki İnsan Hakları dersi sorularından (kaynağı karışık: kitap, deneme) çıkarılır: **bilgi düzeyi, tek merci ya da tek sayı, "aşağıdakilerden hangisi yanlıştır" önerme kümeleri.** Yeni sorular bu düzeyin bir basamak üstünde (şart, sıra, iki yakın hükmün ayırt edilmesi) kurulmalı; ama madde numarası ezberi ve uzun öncül istenmez.

## §2 Bankada ölçülenler (yeniden sorulmaz)

`ih-ders-sorulari.txt` numaralarıyla. Bu değerler yeni sorunun doğru şıkkı olmaz; kökü ya da şıkkı bunlardan cevap alan soru yazılmaz.

**BM Andlaşması**

| Hüküm | Bankadaki ölçüm |
|---|---|
| md 7 ana organlar | [93], [330], [331], [563], [581] ("hangisi organ değildir"); [99] ESK'nın insan hakları organı oluşu |
| md 4/2 üyeliğe kabul | [332] tavsiye GK, [465] kabul GA, [177] E |
| md 9 GA bileşimi, temsilci sayısı | [187] A–B, [466] A–B |
| md 18/2 önemli kararlar | [466] C ("üye tamsayısının 2/3'ü" yanlış önermesi) |
| md 20 olağan/olağanüstü toplantı | [466] D–E |
| md 23–24 GK bileşimi ve sorumluluğu | [94], [354], [468], [469], [470], [471], [472], [546], [583], [353] A–B–D (Genel Kültür'de ayrıca 4 soru) |
| md 25 GK kararlarına uyma | [353] C |
| md 27 oy sayısı | [473], [353] E |
| md 61 ESK | [474], [475], [481] (A, C, E: yeniden seçilebilme) |
| md 92 UAD başlıca yargı organı | [103], [355], [476], [188] A; Divan Statüsü değerleri (15 yargıç, 9 yıl, Lahey, seçim) [188], [190]–[192], [356]–[358], [568] — bankada Divan Statüsü metni yok |
| md 97 Genel Sekreter | [333] en yüksek memur, [478] atama |
| imza yeri/yılı, Türkiye'nin onayı | [176], [177], [223], [246], [328], [329] (tarihçe; zaten yasak) |

**Ölçülmemiş (grep boş):** iç işlere karışmama (2/7), kuvvet yasağı (2/4), askıya alma (5), ihraç (6), barışçı çözüm yolları (33), GK'nın dikkatini çekme (11/3, 35, 99), VII. bölüm (39–42), üçüncü devletin danışma hakkı (50), meşru müdafaa (51), bölgesel düzenlemeler (52–54), Divan kararına uymama (94/2), istişari görüş (96), tescil (102), Andlaşma'nın üstünlüğü (103). Süzgeç sözcükleri: "meşru müdafaa, kuvvet kullan, iç işler, ihraç, askı, yaptırım, abluka, istişari, danışma görüşü, tescil, bölgesel, barışın tehdit, geçici tedbir, ara bulma, tahkim, uzlaştırma, dikkatini çek, kendiliğinden taraf, oy hakkı olmaksızın".

**AK Statüsü**

| Hüküm | Bankadaki ölçüm |
|---|---|
| kurucu belge, kuruluş yılı | [3], [368], [487] (tarihçe) |
| md 1 amaç | [488] (öğretiyle karışık önerme kümesi; doğru cevap "gümrük birliği") |
| md 10 organlar | [485], [486], [527] (Statü dışı organ sayımı — çatışma, B2) |
| md 11 merkez | [112], [369], [197] D |
| md 12 resmî diller | [370], [197] C |
| md 13–14 Bakanlar Komitesi | [489] karar organı, [490] Dışişleri Bakanları |
| md 22, 25 Parlamenter Meclis | [371] danışma organı, [372] milletvekilleri, [198] A–D–E |
| md 26 temsilci sayıları | [198] B–C (bugünkü değerlerle) |
| md 36–37 Sekretarya | [199] B–C (atama), D (sorumluluk), E (bileşim) |

**Ölçülmemiş (grep boş):** md 1/d (ulusal savunma), md 3 (üyelik yükümlülüğü), md 4 (davet ve katılma belgesi), md 7 (çekilme), md 8 (ağır ihlal), md 9 (mali yükümlülük), md 15/b, md 20/c (kabul çoğunluğu), md 21/a–b ve md 35 (gizlilik/aleniyet), md 36/d, md 40 (dokunulmazlık). Süzgeç: "savunma, çekil, üyelikten, askıya, ihraç, oy birliği, gizli, aleni, dokunulmazlık, hukukun üstünlüğü, davet, temsil hakkı, ortak üye".

## §3 Değer tablosu (yalnız aday maddeler)

**BM Andlaşması**

| Madde | Değer | Açı | Gerekçe |
|---|---|---|---|
| 2/7 | Y | K, İ | Örgütün egemenlikle sınırı; tek istisnası VII. bölüm. Klasik sınav hükmü, bankada yok. |
| 5 | Y | M, A | Askıya almanın ön şartı ve iki merci; iade merciinin farklılığı ayırt edici. |
| 6 | O | Ş, M | İhraç şartı; 5 ile aynı merci yapısı (yedek: aynı partide 5 ile ayna olur). |
| 35/2 (↔ 11/3, 35/1, 99) | O | Ş | Üye olmayan devletin GK/GA'nın dikkatini çekme şartı. |
| 39–42 | Y | A, K | Zorlama tedbirlerinin ikiye ayrılması (silahlı kuvvet gerektirmeyen / gerektiren). |
| 40 | O | Sn | Geçici tedbirlerin hukuki etkisi; hukuk bilgisiyle tahmin edilmesi zor. |
| 50 | O | Ş, Sn | Tedbirden zarar gören üçüncü devletin hakkı; "üye olsun olmasın". |
| 51 | Y | Ş, S, M | Meşru müdafaanın şartı, süresi, bildirim mercii; VII. bölümün kilidi. |
| 52/2, 53/1 (ilk iki cümle), 54 | Y | A, M | Bölgesel kuruluşun zorlayıcı eylemi için GK izni; 51'deki bildirim düzeniyle ayırt. |
| 94/2 | O | M, Sn | Divan kararına uyulmaması hâlinde başvuru ve GK'nın takdiri. |
| 96 | Y | M, K | İstişari görüş isteyebilecekler ve sınırları; devletin isteyememesi. |
| 102/2 | O | Sn | Tescil edilmemiş antlaşmanın yaptırımı (geçersizlik değil). |
| 103 | D | Sn | Üstünlük kuralı sağduyuyla bulunur; yedek. |
| 108 | D | Ş | Değişiklik usulü; sayıları değişmedi ama 109 ile karışır, değer düşük; yedek. |
| 2/4 | O | K | Kuvvet yasağı ("tehdit" dahil); sağduyuyla çözülme riski; yedek. |
| 31–32 | D | A | Oysuz katılım; yedek. |

**AK Statüsü**

| Madde | Değer | Açı | Gerekçe |
|---|---|---|---|
| 3 | Y | K | Her üyenin kabul ettiği iki ilke; md 8 yaptırımının dayanağı. |
| 8 | Y | Sn, M | Ağır ihlalin yaptırım sırası ve üyeliğin sona erdiğine karar veren organ (2022'de işletildi; olay kökte anılmaz). |
| 4 + 20/c | O | M, S | Davet mercii, gerekli çoğunluk, üyeliğin kazanıldığı an. BM'deki kabul usulü güçlü çeldirici. |
| 7 | O | S, M | Çekilme bildirimi mercii ve hüküm doğurma anı (ilk dokuz ay / son üç ay). |
| 40/a | O | K | Meclis temsilcilerinin dokunulmazlığının kapsamı; tutuklama/kovuşturma — kolluğa en yakın hüküm. |
| 21/a–b ↔ 35 | O | A | Komite toplantıları kural olarak gizli, Meclis görüşmeleri kural olarak açık. |
| 1/d | O | K | Ulusal savunmanın kapsam dışı oluşu; "tek farklı kategori" kestirmesi riski (yedek). |
| 9 | D | A | Mali yükümlülük yaptırımı (yalnız temsil hakkı); md 8 ile ayırt (yedek; mali). |
| 15/b | D | M | Komite tavsiyesi ve hükümetlerden bilgi isteme (yedek). |
| 36/d | D | K | Sekretarya personelinin bağdaşmazlıkları (yedek). |

## §5 Ayırt etme malzemesi (çeldirici havuzu; yalnız değişmemiş hükümlerden)

- **Merci üçgeni (BM):** GK tavsiyesi + GA kararı (4/2, 5 birinci cümle, 6, 93/2, 97) · yalnız GK (5 ikinci cümle, 39–42, 94/2) · GA ya da GK (96/1) · GA yetkisiyle diğer organlar ve uzman kuruluşlar (96/2) · Genel Sekreter (99, 98) · Divan (92–94).
- **Bildirim mi izin mi (BM):** 51 meşru müdafaa: önceden izin yok, alınan tedbir derhal GK'ya bildirilir · 53/1: bölgesel zorlayıcı eylem GK izni olmadan yapılamaz · 54: GK bölgesel faaliyetten tamamen haberdar tutulur · 52/2: mevzii uyuşmazlık GK'ya götürülmeden önce bölgesel yolla çözülmeye çalışılır.
- **Tedbir türü (BM):** 41 (ekonomik ilişkiler; demiryolu, deniz, hava, posta, telgraf, radyo ve diğer ulaştırma araçlarının tamamen ya da kısmen kesilmesi; diplomatik ilişkilerin kesilmesi) · 42 (gösteriler, abluka, üyelerin hava/deniz/kara kuvvetleriyle harekât) · 40 (geçici tedbirlere uyma daveti).
- **Merci ikilisi (AK):** Bakanlar Komitesi (davet 4–5, çekilmeye davet ve üyeliğin sona erdiğine karar 8, mali askı 9, Genel Sekreter adayını tavsiye 36/b) · Parlamenter Meclis (Genel Sekreteri atar 36/b; görüşmeleri açık 35) · Genel Sekreter (katılma belgesi 4, çekilme bildirimi 7, aidat bildirimi 39).
- **Çoğunluklar (AK, değişmedi):** 20/c (md 4–5 kararları: Komiteye katılma hakkı olan temsilcilerin 2/3'ü) · 20/d (oyların 2/3'ü + katılma hakkı olanların çoğunluğu) · 20/b (usul: katılma hakkı olanların salt çoğunluğu) · 29 (Meclis: oyların 2/3'ü) · 41/c (değişiklik protokolü: üyelerin 2/3'ünce imza ve onay). 20/a oy birliği [UF] çeldirici olarak yalnız "yanlış" konumda kullanılabilir.
- **Yaptırım basamakları (AK):** 8 (ciddi ihlal → temsil hakkının bir süre askıya alınması ve çekilmeye davet → uyulmazsa Komitenin belirleyeceği tarihten itibaren üyeliğin sona erdiğine karar) · 9 (mali yükümlülük → yükümlülük sürdükçe Komitede ve Mecliste temsil hakkının askıya alınması; çıkarma yok).
- **Ters sezgiler (kör çözücünün kestirmeleri):** "barış ve güvenlik → GK" (BM merci sorularında doğru cevap GK ise soru kurulmaz ya da bütün şıklar GK'lı bileşik olur); "en kapsamlı şık"; "yargı → Divan"; "AK → Parlamenter Meclis" (bankada en çok geçen organ).

## §6 Kaçınılacaklar (BAĞLAYICI)

1. **İlk hâl.** BM md 23, 27, 61, 109 ve AK md 23, 25, 26, 27, 34, 38/e: ne yuva, ne çeldirici, ne açıklama. Sayıları (11/15, 6/10, 7/9, 18/27/54, 10 devlet, temsilci sayıları) hiçbir yerde yazma. Devlet adı (Çin Cumhuriyeti, SSCB) yazma.
2. **"Süreli/süresiz" sözcükleri şıkka girmez.** Bugünkü terim: daimî üye / daimî olmayan (geçici) üye. Açıklama gerekiyorsa "(resmî çeviride: süreli üye)" parantezi; ama tercihen hiç anılmaz.
3. **İşlevsiz hükümler [UF]:** vesayet (16, 75–91, 18/2 vesayet kısmı), 26, 43–47, 53'ün düşman devlet kısmı, 77/1-b, 106, 107, 12/1; AK 5, 20/a, 21/c, 29 (ii), 31, 32, 14.
4. **Bankada dolu kümeler** (§2): BM organ listesi, GK/ESK sayıları ve daimî üyeler, kabul ve Genel Sekreter atama mercii, GA temsilci sayısı ve 2/3, md 25; AK merkez, dil, organlar, Bakanlar Komitesi/Meclis bileşimi ve rolü, Genel Sekreter'in atanması ve sorumluluğu, amaç. Yeni sorunun hiçbir şıkkı bunlardan cevap almaz, kökü bunların cevabını vermez.
5. **AK md 10 (organ sayımı)** bankadaki [486]/[527] ile çatışır: dokunulmaz.
6. **1951 statü niteliğindeki karar:** AK md 4 ve 8 sorularında "Parlamenter Meclise danışılmadan", "Meclisin görüşü alınmaz" gibi bir önerme doğru ya da yanlış şık olmaz (banka metninde yok, gerçekte danışılır).
7. **AK md 8'de askıya alma mercii** metinde edilgen yazılmıştır ("temsil hakkından mahrum edilebilir"); "temsil hakkını kim askıya alır" sorulmaz. Ölçülecek olan sıra ve **son karar** merciidir.
8. **Öğreti ve tarihçe yok:** BM'nin kuruluşu, San Francisco, Barış İçin Birleşme, veto uygulaması, Rusya'nın 2022'de çıkarılması, Yunanistan 1969, kuşak hakları, Divan Statüsü değerleri (15 yargıç, 9 yıl, Lahey). Olaylar kökte anılmaz.
9. **2/7'de "insan hakları ihlalleri iç işi sayılır/sayılmaz" önermesi** öğretide tartışmalıdır; şık olmaz.
10. **41–42'de** "GK önce 41'i denemek zorundadır" doğru şık olmaz (metin "uygun olmayacaklarına" da der); "silah ambargosu" şık olmaz (metinde adı geçmez).
11. **51'de** öğreti tartışmaları (önleyici meşru müdafaa, devlet dışı aktör) şık olmaz; yalnız lafız: silahlı saldırı, GK gerekli tedbirleri alıncaya kadar, bireysel ya da kolektif, derhal GK'ya bildirim, GK'nın yetkisine halel gelmemesi.
12. **AK 40/a'da** dokunulmazlığın kaldırılması/merciine ilişkin önerme yazılmaz (Statü'de yok; Ayrıcalıklar ve Bağışıklıklar Genel Anlaşması bankada yok).
13. **Bütçe, aidat, imza/onay/yürürlük, depoziter, geçiş hükümleri** (BM 17, 19, 110, 111; AK 6, 38, 39, 42): yuva yok.
14. **Belgeler arası sızıntı:** BM 4/2 (GK tavsiyesi + GA kararı) AK md 4 sorusunun çeldiricisi olabilir; ama aynı partide BM üyelik sorusu ile AK üyelik sorusu birbirinin cevabını vermemeli (şık metinleri farklı kurulur).

## §7 Parti önerisi

Sayılar TAVANDIR. Kestirmesiz kurulamayan yuva boş kalır; yedekten doldurma zorunlu değildir. **Yuva satırları cevabı yazmaz.**

### `bm-andlasmasi-p1` üyelik, organlar arası yetki, Divan (tavan 6; önerilen 6)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|
| 1 | md 5 (iki cümle birlikte) | M, A. Koşul kökte: hakkında önleyici ya da zorlayıcı tedbir alınmış üye. Sorulan: hakların kullanılmasının engellenmesinde ve yeniden kullanılmasına izinde rol alan organlar (bileşik şık: "askıya alma — iade"). | Üyelik yaptırımı, bankada yok; iki cümle arasındaki merci farkı ayırt edici | 4/2 ve 6'daki "GK tavsiyesi + GA kararı" kalıbı; 18/2 (GA 2/3); 96/1 ("GA ya da GK"); Genel Sekreter | GK oy sayısı yazılmaz (27 [İH]). Bileşik şıkta ızgara kestirmesi: dört şık aynı birinci yarıyı paylaşmasın. |
| 2 | md 2/7 | K, İ. Sorulan: iç yetki alanına karışmama ilkesine Andlaşma'nın kendisinin getirdiği tek istisna. | Örgüt–egemenlik sınırı; klasik sınav hükmü | VI. bölüm tavsiyeleri (36–38); GA tavsiyeleri (10, 14); Divanın istişari görüşü (96); 2/6 (üye olmayan devletlerin ilkeye uyması) | "İnsan hakları" şıkkı yazılmaz (§6/9). "Zorlama" sözcüğü kökte geçmez (yankı). |
| 3 | md 94/2 | M, Sn. Koşul kökte: Divan kararıyla yükümlü taraf kararı yerine getirmemiştir. Sorulan: öbür tarafın başvurabileceği organ ve o organın yetkisinin niteliği (zorunlu mu, takdirî mi; tavsiye mi tedbir mi). | Divan kararının icra boşluğu; bankada Divan yalnız "yargı organı" olarak var | 96 (GA'dan istişari görüş); 92 (Divan kendisi); 99 (Genel Sekreter); "GK kararın yerine getirilmesini emretmekle yükümlüdür" (takdir yerine zorunluluk) | Varsayılan merci GK: merci tek başına sorulmaz, yetkinin niteliğiyle birlikte sorulur. |
| 4 | md 96/1–2 | M, K. Sorulan: Divandan istişari görüş isteme yetkisi; kimin hangi sınırla isteyebileceği (öncülsüz "hangisi doğrudur/yanlıştır" ya da tek merci). | Divanın ikinci işlevi; bankada hiç yok | üye devletlerin doğrudan istemesi; Genel Sekreter; uzman kuruluşların GA yetkisi olmadan ya da faaliyet alanı dışında istemesi; "yalnız GK" | Doğru önermeyi en uzun şık yapma. |
| 5 | md 35/2 (↔ 35/1, 11/3, 99) | Ş. Koşul kökte: BM üyesi olmayan bir devlet, taraf olduğu bir uyuşmazlık üzerine GK'nın dikkatini çekmek istemektedir. Sorulan: Andlaşma'nın aradığı şart. | Üye olmayan devletin sisteme girişi; ayırt edici şart | 93/2 (Divan Statüsüne taraf olma şartlarını GA belirler); 4/1 (üyelik şartları); 32 (GK'nın koyduğu katılım şartları); "GA'nın tavsiyesi" | 32 ile 35/2 karışmasın: kök "dikkatini çekme"yi açıkça söyler. |
| 6 | md 102/2 | Sn. Sorulan: Sekretaryada tescil edilmemiş antlaşmanın taraflar bakımından sonucu. | Antlaşma hukukuyla bağ; "geçersizlik" sezgisini kırar | "kendiliğinden hükümsüzdür"; "yürürlüğe girmez"; "yalnız taraflar arasında ileri sürülemez"; 103 (çatışmada Andlaşma üstün) | Değer O; sınav değeri gözcüde 3'ün altına düşerse RED kabul. |

**Yedek:** md 6 (ihraç şartı; #1 ile aynı partide yazılmaz) · md 103 · md 108 (değişiklik; daimî üyelerin onayı; 109 [İH] ile karışma riski) · md 31–32.

**Dışarıda:** §6/1–3 ve 13'teki bütün maddeler; md 1, 2/1–3, 2/5–6, 3, 4, 7–11, 13–15, 17–22, 24, 25, 28–30, 33–34, 36–38, 55–72, 92–93, 95, 97–101, 104–105.

### `bm-andlasmasi-p2` barış ve güvenlik, VII–VIII. bölüm (tavan 6; önerilen 5)

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|
| 1 | md 41 ↔ 42 | A, K. Olumsuz kök uygun: silahlı kuvvet kullanılmasını gerektirmeyen tedbirler arasında sayılmayan. | VII. bölümün çekirdeği; bankada yok | 41'in listesi (ekonomik ilişkiler, ulaştırma ve iletişim araçlarının tamamen/kısmen kesilmesi, diplomatik ilişkilerin kesilmesi); doğru öğe 42'den | Silah ambargosu yazılmaz (§6/10). Partinin tek olumsuz kökü. |
| 2 | md 51 | Ş, S, M. Kök bir koşul verir (üyeye silahlı saldırı). Sorulan: Andlaşma'ya göre meşru müdafaa hakkının sınırı (süre ve bildirim). "Hangisi doğrudur" ya da tek değer. | Kuvvet yasağının tek istisnası; en yüksek sınav değeri | GK'nın önceden izni (53/1'in kuralı); GA'ya bildirim; "GA tavsiyesine kadar"; "yalnız bireysel"; "GK'nın yetkisini askıya alır" | p2-#4 ile aynı şık takımını taşımasın (ayna). |
| 3 | md 40 | Sn. Koşul kökte: GK 39. madde uyarınca tavsiye ya da karar vermeden önce taraflardan geçici tedbirlere uymalarını istemiştir. Sorulan: bu tedbirlerin taraflar bakımından hukuki etkisi ya da uyulmamasının sonucu. | Zorlama öncesi basamak; sağduyuyla bulunmaz | "tarafların haklarını kesin olarak belirler"; "uyulmazsa kendiliğinden 42'ye geçilir"; "GA onayıyla bağlayıcı olur"; 94/2 | "Halel getirmez" lafzı kökte geçmez (yankı). |
| 4 | md 53/1 ilk iki cümle (↔ 52/2, 54, 51) | A, M. Koşul kökte: bir bölgesel kuruluş zorlayıcı eyleme girişmek istemektedir. Sorulan: Andlaşma'nın aradığı şart. | Bölgesel kuruluş–GK ilişkisi; 51 ile ayırt | 51'in bildirim düzeni; 54 (haberdar tutma); 52/2 (önce bölgesel çözüm); GA kararı | "Düşman devlet" kısmı yok (§6/3). Varsayılan merci GK: şıklar GK'yı farklı rollerle (izin/bildirim/haberdar etme/tavsiye) taşır. |
| 5 | md 50 | Ş, Sn. Koşul kökte: GK'nın bir devlete karşı aldığı tedbirlerin yürütülmesi başka bir devleti özel ekonomik güçlükle karşı karşıya bırakmıştır. Sorulan: o devletin Andlaşma'daki hakkı ve şartı (BM üyeliğinin aranıp aranmadığı). | Yaptırımların üçüncü devlete etkisi; bankada hiç yok | "tazminat isteme hakkı"; "tedbire katılmama hakkı"; "GA'ya başvuru"; "Divana dava"; "yalnız BM üyesi" | Değer O; sınav değeri 3'ün altına inerse RED kabul. |

**Yedek:** md 2/4 (kuvvet yasağının kapsamı; "tehdit" dahil) · md 39 (tespitin üç hâli ve iki sonucu; varsayılan merci kestirmesi yüzünden zayıf) · md 52/2 tek başına.

**Dışarıda:** md 26, 27, 43–49, 53/1'in düşman devlet kısmı, 53/2, 106, 107.

### `ak-statusu-p1` üyelik ve organların işleyişi (tavan 6; önerilen 6)

Kök: "Avrupa Konseyi Statüsü'ne göre". Terimler: Bakanlar Komitesi, Parlamenter Meclis, Genel Sekreter; resmî çeviri ("İstişari Assamble", "Umumi Kâtip") gerekirse yalnız açıklamada parantezle.

| # | Hüküm | Açı / kök tipi | Neden değerli | Çeldirici kaynağı (metinden) | Bilinen risk |
|---|---|---|---|---|---|
| 1 | md 8 | Sn, M. Koşul kökte: üye, md 3 hükümlerini ciddi biçimde ihlal etmiştir. Sorulan: Statü'nün öngördüğü yaptırımların sırası ya da son kararı veren organ ve kararın etkisi. | Üyelik yaptırımı; bankada yok | md 9 (yalnız temsil hakkı, mali); md 7 (üyenin kendi çekilmesi); Parlamenter Meclis kararı; AİHM kararı; "oy birliği" | §6/6–7: Meclise danışma ve askıya alma mercii önermeleri yok. Rusya 2022 kökte anılmaz. |
| 2 | md 3 | K. Sorulan: her üyenin kabul etmesi gereken ilkeler (md 8'in dayanağı). Öncülsüz; tek doğru ikili. | Üyeliğin özü | md 1/b'deki alanlar (ekonomik, sosyal, kültürel, bilimsel); md 1/c (BM işbirliği); md 1/d | [488] amaç sorusuyla aynı ölçüm olmasın: kök "üyenin kabul ettiği ilke"yi sorar, "Konseyin amacı"nı değil. #1 ile aynı partide sızıntı: #1'in kökü md 3'ün içeriğini yazmaz. |
| 3 | md 4 + 20/c | M, S. Sorulan: bir Avrupa devletinin üyeliği hangi organın daveti ve hangi çoğunlukla, ne zaman kazanılır (biri ya da bileşik). | Giriş usulü; BM'den farklı | BM 4/2 kalıbı ("Komite tavsiyesi + Meclis kararı"); 20/d (oyların 2/3'ü + çoğunluk); 20/a (oy birliği); "katılma belgesinin Meclise tevdii" | §6/6. 20/a [UF] yalnız yanlış şık. |
| 4 | md 7 | S, M. Koşul kökte: bir üye çekilme bildirimini mali yılın belirli bir döneminde yapmıştır (ay olarak). Sorulan: çekilmenin hüküm doğurduğu an. | Üyeliğin sona ermesi; bankada yok | "bildirim tarihinde"; "üç ay sonra"; "o mali yıl sonunda" (dönem ters verilerek); "Komitenin kabulüyle" | Sayı sorusu: 7 değişmedi (doğrulandı). Kökteki ay ile ilk dokuz ay/son üç ay sınırı tek okumalı olmalı (ör. onuncu ay = son üç ay; "dokuzuncu ayın sonu" gibi sınır değeri seçilmez). |
| 5 | md 40/a | K. Sorulan: Parlamenter Meclis temsilcilerine tanınan dokunulmazlığın kapsamı (hangi fiil, nerede, neye karşı). | Kolluğa en yakın hüküm (tutuklama, kovuşturma) | "yalnız kendi ülkesi dışında"; "yalnız oturum süresince"; "Meclis dışındaki her türlü beyan"; "yalnız Bakanlar Komitesi temsilcileri" | §6/12: kaldırma ve merci önermesi yok. |
| 6 | md 21/a–b ↔ md 35 | A. Sorulan: iki organın toplantı/görüşme düzeni (gizli/açık; kural ve istisnayı kim belirler). | İki organ arasındaki yapısal fark; bankada yok | 21/a (Konsey merkezinde); 33 (olağan oturum merkezde); 21/b (yayımlanacak bilgiyi Komite belirler) | Değer O. 21/c [UF] ve 32 [UF] şıkka girmez. |

**Yedek:** md 1/d (ulusal savunma; "tek farklı kategori" riski) · md 9 (#1'in çeldiricisi olarak kullanılıyorsa yazılmaz) · md 15/b · md 36/d.

**Dışarıda:** md 2, 5, 6, 10–14, 16–20/a–b–d, 21/c, 22–39 (35 hariç), 41, 42.

**Parti arası temas.** BM p1-#1 (askıya alma) ile AK p1-#1 (ağır ihlal) ve BM 4/2 ile AK p1-#3 aynı turda yazılacak: şık metinleri birbirini tekrar etmez, kör çözücü iki belgeyi aynı dosyada görürse kalıp sızıntısı olur (bileşik "tavsiye + karar" şıkkı yalnız birinde).

## §8 BM ve AK'ya özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** Her yuvada `ih-ders-sorulari.txt`'te hükmün anahtar sözcüğüyle ara (§2 listesi); kök ya da şık bankadaki bir sorunun cevabını veriyor ya da ondan cevap alıyorsa yuva boş kalır.
2. **Kök:** "Birleşmiş Milletler Andlaşması'na göre" / "Avrupa Konseyi Statüsü'ne göre". Madde numarası yazılmaz. Bugünkü terimler (§A3, §B3); "süreli/süresiz", "Meclis/Assamble", "Kâtip" yok.
3. **Hiçbir şıkta ve açıklamada sayı yok**, iki istisna: AK md 7'nin ay sınırı ve md 20/c'nin 2/3'ü (ikisi de değişmedi). GK/ESK/üye sayısı, oy sayısı, temsilci sayısı asla.
4. **Varsayılan merciyi kır.** BM'de GK, AK'da Bakanlar Komitesi en sık doğru cevaptır; doğru cevap bunlardan biriyse soru merciyi değil rolü (izin/bildirim/tavsiye/karar/iade) ölçer ve şıkların hepsi aynı organı farklı rolle taşır.
5. **Bileşik şık ("X — Y") ızgarası:** iki yarının her biri en az iki farklı değer alır; doğru şık ızgaranın ortasına düşmez.
6. **Açıklama** yalnız banka metnindeki madde lafzına dayanır; bugünkü uygulama, olay, tarih anılmaz. İlk hâl farkına değinmek gerekirse yalnız "resmî çeviride X denir" kalıbı.
7. **Olumsuz kök** BM'de en çok bir (p2-#1), AK'da en çok bir. Öncüllü soru partide en çok bir, ≤ ~500 karakter.
8. **Beş şık.** Bankada [546] dört şıklıdır; kalıp alınmaz.

### Gözcü kontrol listesi
1. Soru §A1/§B1 [İH] ya da §A2/§B2 [UF] bir hükme dokunuyor mu (doğru şık, çeldirici, açıklama dahil)? Dokunuyorsa RED.
2. Şıklarda sayı var mı? (Yalnız AK 7 ve 20/c'ye izin.) Devlet adı, "süreli/süresiz", eski organ adı var mı?
3. Çeldirici bugünkü uygulamada doğru olabilir mi (Meclise danışma, 41'i önce deneme, silah ambargosu, insan hakları ve iç işler, dokunulmazlığın kaldırılması)? Olabiliyorsa RED ya da ROTUS.
4. Bankadaki [93], [332], [353], [465], [466], [478], [481], [488], [489], [490], [199] ile aynı ölçüm ya da cevap alışverişi var mı?
5. Kör çözüm: "barış → GK", "yargı → Divan", "AK → Meclis/Komite" varsayılanı, en uzun/en kapsamlı şık, kökle sözcük yankısı ("halel", "zorlama", "dokunulmazlık").
6. BM p1-#1 ile AK p1-#1, BM 4/2 ile AK p1-#3 arasında kalıp sızıntısı.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni — BM**
1. Künye notu yeterli, ama **maddeye özgü not yok**: md 23, 27, 61, 109/1'in her birine "bu madde 1963/1965/1971/1968'de değişti; bugünkü değer …" notu eklenmesi, ayrıca 23/1 ve 110/3'teki devlet adları için uygulama notu önerilir. Kullanıcıya görünen yüzeyde (madde okuma) 1945 sayıları güncel sanılabilir.
2. **md 43/1 "Kurulun emrine"**: özgünde Güvenlik Konseyi; çeviri GA'yı çağrıştırıyor.
3. **md 12/2** son kısım: "Sekreterlik … haberdar eder" — özgünde Genel Sekreter.
4. **md 28/1 ve 101/2 "süreli olarak"** özgünde "sürekli/kalıcı"; 23/1'deki "süreli üye = daimî üye" kullanımıyla birleşince okuyucuyu ters yöne götürür.
5. **md 105/1** son sözcük okunamıyor (bilinen). Özgün: "… gerekli imtiyaz ve muafiyetlerden faydalanır".
6. Dizgi: md 2/2 "müfadı", md 73/d "işbilirği", md 96/1 "iştişari", md 104 "huhukî", md 106 "deyin" (RG baskısından mı, aktarımdan mı **doğrulanamadı**).
7. Uygulamada işlevsiz bölümler (vesayet, 43–47, düşman devlet maddeleri) metinde işaretsiz.

**Banka metni — AK**
8. **md 1/a "siyasi, iktisadi ilerlemelerini"** — özgün (1949 ve bugün) "ekonomik ve sosyal ilerleme". RG nüshasıyla karşılaştırılması önerilir (aktarım hatası olabilir). Doc 56 kart denetimi de aynı noktayı bulmuştu.
9. **md 5/a ikinci cümle** md 4'ün cümlesini tekrarlıyor ("üye sıfatını iktisap eder"); özgün "ortak üye olur".
10. Künye notu genel; md 23, 25, 26, 27, 34'ün 1951–1970 değişiklikleri, md 38/e'nin eklenmesi ve 1994 "Parlamenter Meclis" ad kararı maddeye özgü not olarak yok.
11. Dizgi: md 30 "Assabmle'nın", md 32 "Assemble", md 36/e "teklifi kabil" (telifi).
12. Yöntem notu: coe.int ve rm.coe.int bu ortamdan erişilemedi (Cloudflare 403); karşılaştırma coe.int konsolide PDF'inin lagen.nu kopyası ve hrlibrary.umn.edu arşiviyle yapıldı. §B1 listesinin coe.int'te bir kez gözle teyidi önerilir.

**Bankadaki sorular**

| Soru | Bulgu | Öneri |
|---|---|---|
| [486] "Avrupa Konseyi organları arasında yer alır: Yerel ve Bölgesel Yönetimler Kongresi" · [527] "organları arasında yer almaz: Danışma Komitesi" (A şıkkı Genel Sekreter organ sayılıyor) | Statü md 10 yalnız iki organ sayar; Kongre Statü organı değildir (Bakanlar Komitesi kararıyla kurulmuş danışma organı). Öğreti/AK tanıtım dili ile Statü lafzı çatışıyor. | İlişkisel bildirim (yayındaki soru düzeltme ilkesi); kökte "Statü'ye göre" yoksa çekme gerekmez. |
| [546] BM Güvenlik Konseyi "yanlıştır" sorusu | **Dört şıklı** (A–D). | Beş Şık Kuralı: kullanıcıya bildirildi; düzeltme kullanıcıda. |
| [199] A "Genel Sekreterin görev süresi 5 yıldır" | Statü'de yok (Meclis içtüzüğü/uygulama); doğru önerme olarak kullanılmış. | Bilgi; soru konusu dışı. |
| [466] C | Doğru cevap "üye tamsayısının 2/3'ü" önermesinin yanlışlığı; md 18/2 lafzıyla tutarlı. | Sorun yok; yalnız bu ölçümün dolu olduğu not edildi. |
