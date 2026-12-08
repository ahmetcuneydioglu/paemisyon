# CMK md 172 ve sonrası, tur 22 (ikinci tur): kaynak ve yuva analizi (5271b)

Doc 39 / Ek 22, 3 Ara 2026. Kapsam: 5271 sayılı CMK md 172–335, Ek 1, Geçici 1–8 (grup B). Ana kaynak tur 19 raporu
`analiz/rapor-cmk-172-sonrasi.md`: o raporun §1, §4, §5 ve §8'i burada yinelenmez, geçerlidir. Bu rapor yalnız (a) tur 19
"Metnin durumu"nun 3 Ara 2026 doğrulamasını, (b) yeniden açılabilecek yuvaların durumunu, (c) YENİ yuvaları yazar.

Okunanlar: `22-ek` (tamamı), `19-ek` (tamamı), tur 19 raporu (tamamı), `20-ek` "Kullanıcı talebi", `rapor-polis-mevzuati.md`
§2–§9, `stil-cikmis.txt` (örnekler), `mevzuat/5271.txt` (md 98, 146, 172–335, Ek 1), `5271-madde-kapsam.txt` (3 Ara 2026),
`5271-mevcut-sorular.txt` (betikle 716 blok; etiket ve anahtar sözcükle tarandı), `aday/5271b-p1..p3.json`,
`denetim/5271b-p*-karar.json`, `denetim/kor-not-tur19-5271b.md`, `rapor/banka-kusur-tur19.md`, `mevzuat/5395.txt` md 35.
Soru numaraları (`#462` gibi) `5271-mevcut-sorular.txt` dökümündeki sıradır (0'dan); veritabanı kimliği değildir.

İşaretler tur 19 raporundaki gibidir (S, M, Ş, İ, K, Sn, A, V; Y/O/D; ◆ kolluğa doğrudan değen; ✱ aynı değer başka yerde).

## §0 Özet

| Kapsam | Bankada (etiketli, 3 Ara) | Tur 19 türetimi bankada | Tur 19'da açılan yuva | Bu turda önerilen yuva | Beklenen KABUL |
|---|---|---|---|---|---|
| md 172–335, Ek 1, Geçici | ≈250 + etiketsiz ≈18 | 8 (231 ×3, 253 ×2, 236, 250, 332) | 16 (hepsi kapalı) | **1** (tek parti: `5271b-p4`) | **0–1** |

- **İkinci tur bu kapsamda fiilen tükenmiştir.** Tur 19 bu grupta değerli boşlukların hepsini açtı (yeni değişiklikler ve
  kolluğa değen sorusuz hükümler). Kalan sorusuz hükümler üç kümeye düşüyor: (1) son üç yılda değişmiş hükümler (görev
  kuralı gereği kapalı: 173, 174, 226, 231, 236, 247/3, 250–254, 268, 272–277, 280, 291–297, 308, 308/A, 319, 320, Geçici 6–8);
  (2) tur 19 §3/§6'da "düşük" ya da "kaçın" denmiş mahkeme içi usul (182–222, 225–230, 238, 256–258, 262, 269–270, 277–307,
  310–330, 333–335); (3) bankanın başka bir sorusundan cevabı alınan ya da sağduyuyla çözülen hükümler (§3, §6).
- **Önerilen tek yuva: 247/2** (kaçak kararından önceki zorunlu işlem). Kolluğun yerine getiremediği zorla getirme kararından
  (146/6) kaçak kararına ve oradan 248'deki tedbirlere uzanan zincirin bankada hiç ölçülmemiş halkası. Değer O–Y ◆.
- **Yeniden açılabilecek üç yuvanın üçü de bu turda AÇILMADI** (ayrıntı "Metnin durumu" → "Yeniden açılabilecek yuvalar"):
  253/3 (#462 bankada düzeltilmemiş), 174/1-e (yazılı düzeltme yok; 7593 ile dört ay önce gelen hüküm; yaş eşiği 5395
  bankasında basılı), Ek 1 (grup notu ve tur 19 kör notu: kestirme ve eski bilgiyle çözülüyor; yeni açı bulunamadı).
- **Dürüst sayım.** Tavan 3 parti × 6 yuva; önerilen 1. `5271b-p5` ve `5271b-p6` açılmaz. Parti yazılmazsa banka bu kapsamda
  önemli bir şey kaybetmez; yazılırsa tek soru kolluk zincirini tamamlar.
- **PAEM'in bu kapsamdaki davranışı** (tur 19 §1, değişmedi): md 172 sonrasında süre, merci, evre ayrımı, koşul → karar;
  mahkeme içi usul sorulmuyor. Bu yüzden mahkeme içi sorusuz maddeler sayıca çok olsa da yuva gerekçesi değildir.

---

## Metnin durumu (BAĞLAYICI)

**Erişim ve karşılaştırma (3 Ara 2026).** Resmî konsolide metin mevzuat.gov.tr'den bugün indirildi
(`MevzuatFihristDetayIframe?MevzuatTur=1&MevzuatNo=5271&MevzuatTertip=5`, 820 KB). HTML düz metne çevrildi ve banka
metniyle md 172'den sona, Ek 1 ve Geçici 1–8 dahil **174 maddenin tamamı** madde madde, sözcük dizisi olarak karşılaştırıldı
(satır içi "(Değişik/Ek/İptal …)" notları ve dipnot imleri ayıklanarak). Sonuç: **174 maddenin hepsi resmî gövdeyle aynı**;
kalan dört fark yalnız köşeli parantezsiz dipnot imidir (md 253 "105", 273 "115", 277 "116", 297 "135"). Kesik, kaymış ya
da eksik fıkra yok. İndirilenler ve betikler (`betik/duz.py`, `betik/karsilastir.py`, `betik/sorular.py`, `betik/ara.py`;
çıktı `fark.txt`, `bloklar.json`):
`/private/tmp/claude-501/-Users-ahmetcnd--claude-spares-spare-YiBCgh/82d3989b-8875-416c-b3ad-23ccc4ccfa1e/scratchpad/analist-t22-b/`.

**Değişiklik cetveli.** Resmî sayfanın cetveli tur 19'daki ile aynı satırda bitiyor; 5 Ekim 2026'dan sonra CMK'ya dokunan
**yeni kanun ya da yeni işlenmiş AYM kararı yok**. Kapsamımdaki son üç yılın satırları (3/12/2023 sonrası yürürlük):

| Değiştiren | Kapsamımdaki madde | Yürürlük | Bu turda |
|---|---|---|---|
| AYM 22/3/2023 (E.2022/145, K.2023/59) | 247/3 (iptal) | 10/2/2024 | 247/3 kapalı |
| 7499 | 231, 247, Geçici 6 | 12/3/2024 | kapalı |
| 7499 | 173, 251, 252, 268, 272, 273, 275, 276, 277, 291, 293–297, 308, 308/A, 319, 320 | 1/6/2024 | kapalı |
| 7531 | 253, 254, Geçici 7 | 14/11/2024 | kapalı |
| 7532 | 226, 236 | 27/11/2024 | kapalı |
| 7533 | 250 | 30/11/2024 | kapalı |
| AYM 5/11/2024 (E.2024/66, K.2024/188) | 250/12, 251/7 | 10/3/2025 | kapalı |
| AYM 27/3/2025 (E.2024/197, K.2025/86) | Geçici 7 | 29/5/2025 | kapalı |
| 7571 | 250, 253, 280, Geçici 8 | 25/12/2025 | kapalı |
| 7589 | 231, 247/3, 308 | 31/7/2026 | kapalı |
| 7593 | 174 (1-e), 253 (1-c) | 18/8/2026 | kapalı (174/1-e için ayrıca aşağıda) |
| AYM 10/9/2025 (E.2025/51, K.2025/184) | 250/13 | 3/9/2026 | kapalı |
| AYM 26/3/2026 (E.2025/18, K.2026/66) | 226/4 üçüncü cümle | **16/4/2027 (henüz yürürlükte değil)**; cetvelde satırı yok, yalnız dipnot 74 | md 226 YASAK |

Kural uygulaması: görev metni "son üç yılda değişen hükümde yuva açma" diyor. Hüküm fıkra düzeyinde okundu; ancak aynı
maddede birden çok fıkrası iki yılda birkaç kez değişmiş kümeler (253, 250, 231) bütünüyle kapalı tutuldu (eskimeye açık,
üstelik tur 19 yuvaları ve türetimleri bu kümelerde). Önerilen 247/2 fıkrası 2005'ten beri değişmedi (satır içi not:
"Ek: 25/5/2005-5353/31"); aynı maddenin yalnız 3. fıkrası pencerede değişti. Bu ayrım gözcüye bildirilir (§8).

**Tur 19 listesinin geçerliliği.** Tur 19 "Dipnotlar ve bugünkü metin" tablosu ve "Eski değerler" tablosu bugün de birebir
geçerli; dipnot metinleri (66–150) değişmemiş. Ek doğrulamalar:
- 7589'un 11, 12 ve 22. maddeleri 31/10/2026'da yürürlüğe girdi (basın); 7589'un CMK'ya dokunan maddeleri 14–17'dir (satır
  içi notlar: 80, 231, 247, 308) ve 31/7/2026'da yürürlüğe girmiştir. Kapsamıma yeni bir şey getirmiyor.
- Basında "13. yargı paketi" için 8 Ağustos 2026 sonrasına ait yasalaşma kaydı bulunamadı; resmî cetvel de yeni satır
  göstermiyor.
- AYM norm kararları bilgi bankasında 2025–2026 kararlarına (K.2025/247, K.2026/8, K.2026/46) doğrudan erişilemedi
  (404). Resmî sayfaya işlenmemiş, kapsamımdaki bir hükme ilişkin yeni bir AYM kararı **taranamadı**: önerilen 247/2 için
  bu bir belirsizliktir, ama 247/2 hakkında basında da bir iptal davası izine rastlanmadı.

**YENİ bulgu: md 231/5–14 için resmî sayfada görünmeyen AYM iptali.** Bir haber kaynağına göre (bianet, 31/12/2025)
AYM, 10/7/2025 tarihli kararıyla md 231'in 5–14. fıkralarını iptal etmiş; karar 31/12/2025'te Resmî Gazete'de yayımlanmış,
iptal 30/9/2026'da yürürlüğe girecekmiş. Resmî konsolide sayfada bu karar ne cetvelde ne dipnotta var; 7589 (31/7/2026)
aynı fıkraların tamamını "Değişik" notuyla yeniden yazmış. Esas ve karar numarası **doğrulanamadı**. Okuma: 7589 iptal
yürürlüğe girmeden önce fıkraları yeniden düzenlediği için bugünkü metin 7589 metnidir ve iptal kararı eski metne
yöneliktir. 231 bu turda kapalıdır; bulgu yalnız tur 19'un 231 türetimlerinin yayın kararı için önemlidir (Şüpheli metin
noktaları 1).

**Yeniden açılabilecek yuvalar (19-ek listesi) — durum**

| Yuva | 19-ek koşulu | 3 Ara 2026 durumu | Karar |
|---|---|---|---|
| 253/3 (hakaret unsuru) | #462 düzeltildikten sonra, kilidi ipucu vermeyen kökle | `#462` bankada **aynen duruyor** (anahtar C: "Geceleyin birden fazla kişi tarafından işlenen konut dokunulmazlığının ihlali"; bugünkü 253/1-b-4 "madde 116"yı fıkra kaydı olmadan sayıyor). `rapor/banka-kusur-tur19.md` A3 uygulanmamış. | **Açılmaz** |
| 174/1-e | 19-ek düzeltme yazmıyor ("kestirmesiz kurulamadı") | Bent 7593 ile 18/8/2026'da geldi (dört aylık). Yaş eşiği ve sosyal inceleme zorunluluğu 5395 md 35/3'te (7593 ile aynı gün) ve 5395 bankasında doğru şık olarak basılı ("Çocuk on beş yaşını doldurmadığından savcının sosyal inceleme yaptırması zorunludur"). Tur 19 kör notu: "iade" varsayılanı salt şıkla %45. Eşiğin üstündeki çocukla kurulan karşı vaka 5395 md 35/3 ikinci cümlesi (gerekçenin iddianamede gösterilmesi) yüzünden 174/1-a ile iki okumalı olur. | **Açılmaz** |
| Ek 1 | 19-ek düzeltme yazmıyor | Tur 19 kör çözücü "acele işlerden sayılır" kuralını mülga CMUK bilgisinden %70 ile buldu; salt şıkla %50. Yeni açılar (331/3 ile adli tatil bağı) iki adımlı yorum ister ("acele" ↔ 331/3 "ivedi") ve 331/3 eski kanun adı (Meşhud Suçların Muhakeme Usulü Kanunu) taşır. Suç listesi tur 19 §6/22 ile kapalı. | **Açılmaz** |

**Bu turda şüpheli sayılan ve yuva açılmayan hükümler** (tur 19 listesine ek): md 231'in tamamı (7589 + resmî sayfada
görünmeyen AYM iptali); 253'ün tamamı (253/16–18 gibi değişmemiş fıkralar dahil; küme iki yılda üç kez değişti ve #462
çelişkisi sürüyor).

---

## §2 Bankada ölçülenler (yeniden sorulmaz)

Yalnız bu turda yuva düşündüğüm ya da düşünüp kapattığım hükümler. Tur 19 §2 tablosu geçerlidir; tur 19 türetimleri
bankadadır (#689 = 253/7, #690 = 253/19; 231, 236, 250, 332 türetimleri kapsam dosyasında "türetim" sütununda).

| Hüküm | Açı | Bankada (kanıt) | Açık kalan · karar |
|---|---|---|---|
| 146/6 (zorla getirmenin yerine getirilememesi; muhtar + kolluk tutanağı) | K | `#25` D doğru önerme olarak basılı | yeni soru bu cümleyi şık yapmaz (ön koşul; iki doğru riski) |
| 98/1, 98/3 (yakalama emri: soruşturmada gelmeyen şüpheli; kovuşturmada kaçak sanık) | M | `#35`, `#228`, `#684` (üç kez) | yalnız çeldirici kaynağı |
| 244/1, 245, 246/1 (gaip; ihtar; güvence belgesi) | K | `#66` (dört cümlesi basılı), `#67` | tükendi; 245 yalnız çeldirici |
| 247/1 (kaçak tanımı) | K | 0 | kapalı (§6: "kaçak" sözcüğü amaç unsurunu ele veriyor) |
| **247/2 (ilan, süre, kaçak kararı)** | Ş, Sn | **0**: "gazete" yalnız `#163` (md 226, ilgisiz); "kapısına" 0; `\bil[aâ]n` 0; "kaçak olduğuna" 0; "on beş gün içinde gelme" 0 | **5271b-p4 #1** |
| 247/3 (sorgusuz kaçak sanık) | Sn | `#364` (mahkûmiyet unsuru) | 7589 ile değişti; kapalı |
| 247/4 (barodan avukat) | K | `#364` C | tükendi |
| 248/1 (elkoyma: amaç, orantı, sulh ceza hâkimi/mahkeme) | M, Ş | `#583` (dört cümle doğru önerme; "yalnız kovuşturma" yanlış önerme) | tükendi |
| 248/2 (katalog) | K | `#68` | kapalı liste |
| 248/4, 248/6, 248/7 | Sn | 0 | 248/4 tur 19 §6/18 (sezgi); 248/6 sağduyu; 248/7 düşük (246 tur 19 düşük listesinde) |
| 248/5 (yokluğunda tutuklama) | Ş | `#231` A, `#364` E | tükendi; yalnız çeldirici |
| 172/1 ikinci cümle (KYOK'un bildirileceği kişiler) | Ş | 0 (`#114`, `#371`, `#471`, `#513` öbür cümleleri ölçüyor) | kapalı (§6) |
| 176/1 ikinci cümle (iletişim araçlarıyla bildirim; çağrı kâğıdı sonuçları uygulanmaz) | Sn | 176'da beş soru yalnız bir haftalık süre ve 176/1 ilk cümle; ama aynı kural tanık için `#223` C'de (md 43/4) anahtar | kapalı (§6: bankadan cevap alır) |
| 253/16 (uzlaşma teklifinin reddine rağmen beyan; "iddianamenin düzenlendiği tarihe kadar") | S | `#488` D anahtar (yanlış önerme "iddianamenin kabul edildiği tarihe kadar") | tükendi |
| 253/18 | Sn | 0 | kapalı (253 kümesi) |
| 263/1–4 (tutuklunun kanun yoluna başvurusu) | M, Sn | `#143` A (zabıt kâtibine beyan) | kapalı (§6) |
| 260/2 | M | 0 (`#436`, `#542` 260/1 ve 3'ü ölçüyor) | düşük (savcılar arası iş bölümü) |

## §3 Yeni aday hükümler (değer tablosu)

Tur 19 §3'te olmayan ya da orada yedek bırakılmış hükümler. Değeri yazılmaz; yeri ve açısı yazılır.

| Hüküm | Bankada | Değer | Açı | Not |
|---|---|---|---|---|
| **247/2** ◆ | 0 | **O–Y** | Ş, Sn [K→K] | Kolluğun yerine getiremediği zorla getirme kararından sonra Kanun'un kaçak kararından önce öngördüğü işlem. Fıkra 2005'ten beri değişmedi. Tur 19 §2'de "ölçülmemiş → yedek" denmiş, §3'e ve partilere girmemişti. |
| 172/1 ikinci cümle | 0 | O | Ş | Kapalı: §6/1. |
| 176/1 ikinci cümle | 0 (ama `#223`) | O | Sn | Kapalı: §6/2. |
| 247/1 ↔ 244/1 | gaip 2 | O | K, A | Kapalı: §6/3. |
| 263/4 | 0 | D–O | Sn | Kapalı: §6/4. |
| 248/6 | 0 | D | M | Kapalı: §6/5. |

## §6 Kaçınılacaklar (BAĞLAYICI; tur 19 §6'nın 1–25. maddelerine EK)

**Bu turda kapatılan aday hükümler**
1. **172/1 ikinci cümle** (KYOK'un şüpheliye bildirilmesinin koşulu). Ölçülecek tek anlamlı unsur koşuldur ("önceden ifadesi
   alınmış veya sorguya çekilmiş"); "kime bildirilir" biçiminde şüpheli sağduyuyla bulunur, "hangi koşulla" biçiminde doğru
   şık en uzun ve en doğal seçenek olur, vaka biçiminde kökteki "ifadesi hiç alınmamış" ayrıntısı cevabı işaret eder (tur 19
   117/3 dersi). Tur 19 §6/21 de iki seçeneği şıklara bölmeyi yasaklıyor. Kestirmesiz kurulamaz.
2. **176/1 ikinci cümle** (iletişim araçlarıyla yapılan bildirimde çağrı kâğıdının sonuçları uygulanmaz → zorla getirme yok).
   Aynı kural tanıklar için md 43/4'te ve bankada `#223`'te anahtar olarak ölçülmüş: o soruyu çalışmış aday sanık sorusunun
   cevabını oradan alır.
3. **247/1 kaçak tanımı** (gaipten ayıran amaç unsuru). "Kaçak" sözcüğü amaç unsurunu ele veriyor; salt şık + sağduyuyla
   bulunur. Tur 19'da yedekti; açılmadı.
4. **263/4** (tutuklunun kurum müdürüne başvurusunda süre kesilir). Kolluk bağı yok, PAEM ölçeğinde düşük; "tutuklu
   mağdur edilmez" sağduyusuyla bulunur.
5. **248/6** (kaçağın yakınlarına yardım için kayyıma izin) ve **248/7** (güvence belgesi kaçaklara da uygulanır):
   merci varsayılan ("hâkim/mahkeme"), 246 tur 19 düşük listesinde.
6. **253'ün değişmemiş fıkraları (16, 17, 18, 20–22)**: 253/16 `#488`'de ölçülmüş; 253/17 tur 19 §6/20 (tek makul cevap);
   253/20–21 `#483`'te basılı; küme eskimeye açık ve #462 çelişkisi sürüyor.
7. **Yeniden açılabilecek yuvalar** (253/3, 174/1-e, Ek 1): "Metnin durumu" tablosundaki nedenlerle bu turda kapalı.
   253/3 yalnız `#462` düzeltildikten sonra, sonraki bir turda.

**247/2 yuvasına özgü kaçınılacaklar**
8. **146/6 tutanağı şık olmaz.** Zorla getirmenin yerine getirilemediğinin muhtar ve kolluk görevlisince tutanakla
   saptanması 247/2'nin ön koşuludur (`#25` D'de basılı). Şık olursa "kaçak kararından önce yapılması gereken" sorusunun
   ikinci doğrusu olur. Kök bu ön koşulu sabitlenmiş olgu olarak yazar.
9. **248/2 kataloğu sorulmaz, köke liste girmez.** Kök suç grubunu soyut anar (ör. Kanun'un zorlama amaçlı elkoymaya izin
   verdiği suçlardan biri); suç adı ya da TCK madde numarası yazılmaz.
10. **Boşluk biçimi yazılmaz.** İlanda açıklanacak sonuç "248 inci maddede gösterilen tedbirler"dir; bu ifade hem elkoymayı
    (248/1) hem yokluğunda tutuklamayı (248/5) kapsar: iki değerli boşlukta iki doğru doğar.
11. **Salt süre sorusu yazılmaz.** "On beş gün" 174/1 ve 232/3'te de geçer (✱) ve süre tek başına ezberdir (tur 19'da 172/3
    "salt süre" gerekçesiyle düştü).
12. **Evre karışmaz.** Kök soruşturma evresini ve şüpheliyi sabitler. Kovuşturma evresi seçilirse 98/3 (kaçak sanık
    hakkında yakalama emri) ve 247/3–4 sahneye girer, 247/3 pencerede değişmiş hükümdür.

## §7 Parti önerisi

Tek parti. Tavan kota değildir; `5271b-p5` ve `5271b-p6` açılmaz. Yuva satırında cevap yazılmamıştır.

### `5271b-p4` kaçak kararına giden yol (tavan 6; önerilen 1)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı (metinden) | Bankada neden boş (kanıt) | Öngörülen kestirme riski | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|---|
| 1 | ◆ **247/2** (a ve b bentlerinin sırası) | Ş, Sn [K→K]. Koşul kökte tek cümlede: soruşturma evresi; Kanun'un zorlama amaçlı elkoymaya izin verdiği suçlardan biri; usulüne göre tebligata uymayan şüpheli hakkındaki zorla getirme kararı yerine getirilememiş ve bu durum tutanakla saptanmış. Sorulan: Cumhuriyet savcısının şüphelinin kaçak olduğuna karar verebilmesi için Kanun'a göre önce karar vermesi gereken işlem. | orta | Aynı zincirin ve komşu kurumların gerçek işlemleri: 98/1 (sulh ceza hâkiminden yakalama emri istenmesi; en güçlü), 248/1 (Türkiye'deki mallarına elkonulmasının istenmesi; kaçak kararından SONRA), 248/5 (yokluğunda tutuklama istenmesi; kaçak kararından SONRA), 245 (uygun bir iletişim aracıyla ihtar; gaip için). "Bildirim/duyuru" türünden iki çeldirici (245 ve ilan dışı bir bildirim) doğru şıkkın tek "duyuru" seçeneği olarak sırıtmasını önler. | 247/2 hiçbir soruda ölçülmemiş: "gazete" 1 isabet (md 226, ilgisiz), "kapısına" 0, "ilan/ilân" 0, "kaçak olduğuna" 0. Kaçakla ilgili bütün sorular (`#35`, `#68`, `#228`, `#231`, `#364`, `#508`, `#583`, `#684`) tanım dışı unsurları, elkoymayı, katalogu ve yakalama emrini ölçüyor. | Orta–yüksek. (a) "İlan" usul güvencesi sezgisiyle bulunabilir: bu yüzden çeldiricilerin ikisi de duyuru/bildirim türünden olmalı. (b) 98/1 yakalama emri savcının o anda başvurabileceği gerçek bir yoldur; kök "kaçak olduğuna karar verebilmesi için Kanun'un öngördüğü" diye kilitlenmezse ikinci doğru olur. (c) Doğru şık kısa yazılır (fıkradaki yer ayrıntısı şıkkı en uzun yapar; gerekirse yer ayrıntısı atılır, "çağrının ilanı" çekirdeği kalır). Kör çözücü salt şıkla ≥%40 bulursa RED beklenir. | `#583` (aynı kurum, başka unsur); `#25` D (ön koşul) |

**Dışarıda:** 247/1, 247/3–4, 248 (tamamı), 244–246, 98. Bu partiye başka yuva eklenmez; yedek yoktur.

**Parti arası temas:** grup A (CMK md 1–171) 98 ve 146'da yuva açarsa bu soruyla aynı turda sunulmamalı; 98/1 ve 146/6
burada yalnız çeldirici/ön koşuldur.

## §8 Kapsama özgü kurallar (tur 19 §8'e yalnız EK)

### Üretici kuralları
13. **Kök biçimi:** "5271 sayılı CMK'ya göre," ile başlar; madde numarası, "248 inci madde" atfı ve suç adı yazılmaz.
    Zorla getirme kararının yerine getirilemediği tutanakla saptanmış olarak verilir (§6/8).
14. **Şık takımı tek karar uzayından:** beş şık da Cumhuriyet savcısının ya da hâkimin bu evrede verebileceği gerçek
    karar/istem; uydurma şık en çok bir. "Mallarına elkoyma" ve "yokluğunda tutuklama" şıkları kanundaki merciyle
    yazılır (istem savcıdan, karar sulh ceza hâkimi veya mahkemeden).
15. **Açıklama** 247/2'nin iki bendini sırasıyla anar ve 248/1 ile 248/5'in kaçak kararından sonra geldiğini yazar; 7589,
    247/3 ve gaip–kaçak öğretisi açıklamaya girmez. Süre değeri açıklamada yazılabilir, köke ve şıklara girmez.
16. **Terim:** "kaçak", "zorla getirme", "ilan" kanundaki gibi; "firari", "aranan kişi", "gıyabi tutuklama" yazılmaz.

### Gözcü kontrol listesi (tur 19 listesine ek)
12. Soru 247/3'e, 248/2 kataloğuna, 146/6 tutanağına (şık olarak) ya da kovuşturma evresine dayanıyor mu? (RED)
13. 98/1 çeldiricisi kökün kilidi altında gerçekten yanlış mı; kök "kaçak olduğuna karar verilebilmesi için" kaydını taşıyor
    mu? (iki doğru)
14. Doğru şık tek "duyuru" seçeneği olarak mı kalmış; şıklar arasında en uzun ya da en ayrıntılı tek şık mı? (kestirme)
15. Gözcüye ve üreticiye: 247 maddesinin yalnız 3. fıkrası pencerede değişti; 247/2 2005'ten beri aynıdır (resmî metinle
    3 Ara 2026'da sözcük sözcük doğrulandı). Bankada 247'nin başlığı yoktur (resmî: "Kaçağın tanımı"); tırnaklı başlık
    kullanılırsa resmî sayfadan alınır.
16. Genel: `rapor-polis-mevzuati.md` §9 gözcü listesi ve tur 19 §8 gözcü listesi geçerlidir.

## Şüpheli metin noktaları (yalnız YENİ bulgular; soru konusu olmaz, kullanıcıya bildirilir)

1. **Md 231/5–14: resmî sayfada görünmeyen AYM iptali (doğrulanamadı).** Haber kaynağına göre AYM 10/7/2025 tarihli
   kararla 231/5–14'ü iptal etmiş (RG 31/12/2025; yürürlük 30/9/2026). mevzuat.gov.tr cetvelinde ve dipnotlarında bu karar
   yok; fıkralar 7589 (31/7/2026) ile yeniden yazılmış. Bankadaki tur 19 türetimleri `9ce1fde0`, `81059db1`, `7920a832`
   (231/14, 231/10, 231/7; in_review) bugünkü 7589 lafzına dayanıyor; yayın kararından önce AYM kararının esas/karar
   numarası ve 7589 metniyle ilişkisi (iptal eski metne mi yönelik, yeni metne karşı derdest dava var mı) resmî kaynaktan
   doğrulanmalı. Aynı durum bankadaki eski HAGB soruları (`#510`, `#515`, `#498` vb.) için de bilgi notudur.
2. **Tur 19 kusur listesinin durumu (3 Ara 2026 dökümüne göre):**
   - A2 (`#205`, md 229 etiketli güncel soru) **giderilmiş görünüyor**: bugün aynı soru `#163` olarak md 226 etiketiyle ve
     iptal edilen cümle doğru tanımlanarak duruyor; "oyların dağılması" ibareli kayıt kalmamış.
   - A3 (`#462`, uzlaştırma) **sürüyor**: anahtar ve şıklar aynı. 253/3 yuvası buna bağlı olarak kapalı kaldı.
   - B4 (`#486` E şıkkı, 250/13 iptali) ve B5 (`#268`, 7406 öncesi lafız) **sürüyor**.
   - `#216` (md 231 etiketli; hüküm md 305) etiket kusuru **sürüyor**; kapsam dosyası md 231'i bir fazla, md 305'i sıfır
     gösteriyor.
3. **Kapsam dışı ama grup A ve orkestratör için:** resmî dipnot 9 (md 82; AYM 25/12/2025, E.2025/141, K.2025/274; yürürlük
   18/12/2026) cümlesinde "iptal" sözcüğü eksik ("… yönünden edilmiştir"). Resmî metnin yazım kusuru; 22-ek takvim
   tuzağındaki md 82 tarihiyle örtüşüyor.

**Emin olunamayanlar**
- 5 Ekim 2026'dan sonra Resmî Gazete'de yayımlanmış ama mevzuat.gov.tr'ye işlenmemiş, kapsamımdaki bir hükme ilişkin AYM
  kararı olup olmadığı (norm kararları bilgi bankasına erişilemedi). 247/2 için bilinen bir dava izi yok.
- Md 231/5–14 iptal kararının künyesi ve 7589 metniyle ilişkisi (yalnız tek haber kaynağı).
