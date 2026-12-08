# T.C. Anayasası: ikinci tur analizi (tur 22, grup E)

Doc 39, 3 Ara 2026 (`22-ek`). Bu rapor tur 19 raporunu (`analiz/rapor-anayasa.md`) yeniden yazmaz. O raporun işaretleri, §1, §4, §5 ve §8 kuralları aynen geçerlidir. Burada yalnız şunlar var: geçerlilik denetimi, bu turda bakılan hükümler ve yeni yuva.

Okunanlar: `22-ek` (tamamı); `19-ek` (tamamı, Sonuç tabloları dahil); `analiz/rapor-anayasa.md` (tamamı); `20-ek` "Kullanıcı talebi"; `analiz/rapor-polis-mevzuati.md` §2–§9; `stil-cikmis.txt` (örnekler). Tur 19 kayıtları da okundu: `aday/anayasa-p1.json`, `aday/anayasa-p2.json`, `denetim/anayasa-p[12]-karar.json`, `denetim/tur19-d3-gozcu.json`, `denetim/kor-tur19-d3.json`, `rapor/banka-kusur-tur19.md`. Banka dosyaları: `mevzuat/anayasa.txt`, `anayasa-madde-kapsam.txt` (3 Ara), `anayasa-mevcut-sorular.txt` (822 blok, 162 etiketsiz soru dahil). Gölge taramasında şu dosyalara bakıldı: `5271-`, `5237-`, `657-`, `2577-`, `yakalama-`, `2559-`, `5395-`, `idare-hukuku-mevcut-sorular.txt` ve klasördeki bütün `*-mevcut-sorular.txt` (`ispat` araması).

Scratchpad'deki ara dosyalar (`analist-t22-e/`): `indirilen/anayasa-iframe.html`, `indirilen/anayasa.pdf`, `resmi.txt`, `resmi-tek.txt`, `fark.txt`, `betik/html2txt.py`, `betik/karsilastir.py`, `betik/ara.py`. Arama betiği her soru bloğunu kökü ve şıklarıyla tarar. `İ/I` harfleri küçük harfe Türkçe kurala göre çevrilir.

## 0. Özet

| | |
|---|---|
| Bankadaki soru | 819 (tur 19'dan bir türetim: `d6598313`, md 28 son fıkra, in_review). Madde etiketi taşımayan 162 soru da her aramada tarandı. |
| Tur 19 sonucu | 6 yuva açıldı: 19/2, 23/5, 39, 28/9, 30, 83/2 son cümle. 1 KABUL (28 son fıkra). md 23 bankanın bileşimi nedeniyle düştü. md 39 kör çözücüde salt şıkla %45 bulundu ("kamu yararı" tek koşullu şıktı). 28 zapt varsayılan cevap nedeniyle düştü. 19/2 ve 83/2 boş kaldı. Bu altı yuva kapalıdır. |
| Bu turda bakılanlar | Tur 19 yedeklerinin tamamı: 19/3, 19/7, 19/8, 28/6, 40/3↔129/5↔125/7, 95/3, 141/1. Ayrıca tur 19 §3'te bulunmayan ve kolluğa değen her hüküm: 24/5, 28/5, 38/10, 127/4, 138/4, 125/1–2, 41, 92/2, 135. Bunlara 0–2 sorulu bütün maddeler eklendi (kapsam dosyasından). |
| Sonuç | **Tek yuva:** md 39, `19-ek`teki "yeniden açılabilecek" kaydına dayanıyor. Tur 19 yedeklerinin hepsi bu turda gölge çıktı (aynı kural başka mevzuat adıyla bankada ölçülmüş), basılı çıktı ya da varsayılan cevaba gidiyor (§3). Tur 19'un dışında kalan yeni maddelerde kolluk değeri taşıyan ve bankada ölçülmemiş hüküm bulunamadı. |
| Parti | `anayasa-p3` (1 yuva). `anayasa-p4` **açılmadı**: kestirmesiz kurulacağı öngörülen ikinci yuva yok. |
| Beklenen KABUL | **0–1.** md 39 bir kez kör çözücüye takıldı. Yeni kurgu o kestirmeyi kapatıyor ama yeni bir risk taşıyor: doğru şık "en hukuki görünen" şık olabilir (§7). |

## Metnin durumu (BAĞLAYICI; 3 Ara 2026'da tazelendi)

**Erişim.** Brifte verilen iframe adresi (`/MevzuatFihristDetayIframe?MevzuatTur=1&MevzuatNo=2709&MevzuatTertip=5`) bugün "Bulunamadı" sayfası döndürdü (64 KB kabuk). Aynı parametrelerle `/anasayfa/MevzuatFihristDetayIframe?...` adresi tam metni verdi (668 KB HTML). PDF de indirildi: `/MevzuatMetin/1.5.2709.pdf`. İleride çalışacak analistler için not: CMK sayfası eski adresle açılıyor, Anayasa açılmıyor.

**Karşılaştırma.** Banka metnindeki 198 madde gövdesi (md 1–177, Geçici 1–21; Başlangıç hariç) resmî konsolide metinle sözcük sözcük karşılaştırıldı. Karşılaştırmadan önce dipnot işaretleri, değişiklik şerhleri ve "(…)" boşlukları her iki metinde aynı biçime getirildi. Sonuç: **197 madde aynı.** Tek fark md 148'de; aşağıda "Şüpheli metin noktaları" 1'de anlatılıyor.

**Değişiklik cetveli: tur 19 listesi geçerli.** Resmî sayfada 2017'den sonra tek tarih var. Bunlar 6771'in yürürlük kademeleridir (30/4/2018, 9/7/2018, 3/11/2019 seçim takvimi). Sayfada 7xxx numaralı bir değiştirici kanun yok. Yani 2018'den bu yana Anayasa değişmedi. Son üç yılda değişen, iptal edilen ya da yürürlüğü bekleyen hüküm de yok. Dipnotla görünen iki AYM iptali 2008 tarihlidir (md 10 ibaresi, md 42 fıkrası; E. 2008/16, K. 2008/116). İkisi de bankada işlenmiş. **Yeni değişiklik yok.**

**Yuva önerilen maddenin durumu**

| md | Son değişiklik | Resmî metinde dipnot | Banka = resmî | Not |
|---|---|---|---|---|
| 39 | Değişmemiş; 1982 lafzı | yok | evet (sözcük sözcük) | TCK md 127 ile lafız farkı sürüyor (§8). |

Tur 19'un "6771 ile değişen maddeler", "eski değerler" ve "dipnotla görünen iptaller" tabloları değişmeden geçerli.

## §2 Bankada ölçülenler (yalnız bu turda bakılan hükümler; yeniden sorulmaz)

Tur 19 §2 tablosu geçerlidir. Aşağıdaki sayılar, bütün banka bloklarında (etiketsizler dahil) yapılan anahtar sözcük aramasından gelir. "Gölge", aynı kuralın bankada başka bir mevzuat adıyla ölçülmüş olması demektir.

| Hüküm | Arama | Bulunan | Karar |
|---|---|---|---|
| **md 39** | Anayasa bankasında `ispat` | 4 blok, hepsi sınıflama sorusunda şık etiketi olarak "İspat hakkı" (md 104 CBK konuları, md 74 siyasi haklar, md 32 düzeltme-cevap, md 36 hak arama) | **ölçülmemiş** |
| | `hakaret` | 1 blok (md 15 laiklik sorusu; ilgisiz) | |
| | `isnat` | 1 blok (6216 disiplin vakası; ilgisiz) | |
| | bütün `*-mevcut-sorular.txt` içinde `ispat` ile birlikte `isnat`, `hakaret` ya da `kamu görev` | yalnız 5237: md 129 ×2 ve md 125 ×1. Üçü de TCK md 127'nin **suç oluşturan fiilin ispatı → ceza verilmez** sonucunu ölçüyor. | Anayasa'nın görev bağı ve ispat isteminin kabul koşulu ölçülmemiş. Gölge yok. |
| | tur 19 RED adayı `aday/anayasa-p1.json` #02 | bankada değil. Vaka biçimi: görevle ilgisiz isnat ve şikâyetçi razı değil, doğru şık kamu yararı | Yeni soru bu şık takımının ikizi olamaz (§8). |
| 19/7 | `makul süre` 0, `serbest bırakıl` 1 (md 17 öncülü) | Anayasa adıyla ölçülmemiş. Gölge: CMK md 104 (tutuklunun salıverilmesi). Tur 19 §6 bu hükmü "iki okumalı (19/7 ↔ 19/8)" diye kaydetmiş. | kapalı |
| 19/8 | Anayasa bankasında `yargı merci` | 3 blok, üçü de ilgisiz (md 148, md 59 ×2) | **gölge.** CMK md 91 ×4, md 94 ve Yakalama Yönetmeliği md 15 ile 17'de "serbest bırakılmayı sağlamak için sulh ceza hâkimine başvurabilir" cümlesi basılı. "Talep kolluk amirine yapılır" yanlış önerme olarak ölçülmüş. |
| 141/1 | Anayasa bankasında `duruşma`, `kapalı`, `gerekçeli` | md 141'e değen soru yok | **gölge.** CMK md 182, 184 ve 185 kümesinde 12 blok var. md 184 sorusunda "Genel ahlak nedeniyle duruşmanın kapalı yapılması mümkündür" basılı. CMK md 182'deki iki sebep Anayasa'nınkiyle aynı sözcüklerdir. |
| 40/3, 129/5, 125/7 | Anayasa bankasında `rücu` 0, `idare aleyhine` 0, `tazmin edilir` 0 | Anayasa adıyla ölçülmemiş | **gölge.** 657 md 13 iki soruda basılı: "kişiler kamu hukukuna tabi görevlerle ilgili … ilgili kurum aleyhine dava açarlar". |
| 127/4 son cümle | `uzaklaştır` | [md 127] sorusu (cevabı İçişleri Bakanı). Hüküm doğrudan ölçülmüş. | kapalı |
| 138/4 | `mahkeme kararlarına` | [md 139] "mahkemelerin bağımsızlığına ilişkin hükümlerden biri değildir" sorusunda D şıkkı olarak basılı | kapalı |
| 24/5 | `istismar` 0 | Ölçülmemiş. Ancak hüküm bir amaç listesidir; kolluk bağı yok. | kapalı (§3) |
| 38/10 (genel müsadere) | `müsadere` | "hukuk devletinin gereklerinden biri değildir" sorusunda şık olarak geçiyor. md 38 kümesi tur 19'da tükenmiş sayıldı. | kapalı |
| 28/5, 28/6 | — | Tur 19 §3: varsayılan cevap "hâkim kararı" ve süreler | kapalı |

## §3 Yeni aday maddeler: değer tablosu

İşaretler tur 19 raporundaki gibidir. **Tur 19 §3'te "yazılmaz" denmiş ya da tur 19'da açılmış hiçbir hüküm burada yeniden değerlendirilmedi.** Tabloda yalnız iki küme var: tur 19 yedekleri (ikinci dalga) ve tur 19 tablosunda yer almayan hükümler.

| md | Değer | Açı | ◆ | Bankada | Neden | Karar |
|---|---|---|---|---|---|---|
| **39** | O/Y | A, Ş [K→K] | ◆ | 0 | `19-ek`: yeniden açılabilir, şık takımında "kamu yararı" tek şıkta kalmayacak | **p3 #1** |
| 19/3 | O | Ş | ◆ | 0 | CMK md 90 ve 100 gölgesi (tur 19 yedeği) | kapalı |
| 19/7 | O | Ş | ◆ | 0 | CMK md 104 gölgesi. Tur 19 §6: iki okumalı | kapalı |
| 19/8 | O/Y | A | ◆ | 0 | CMK md 91/5 gölgesi, en az 6 soru | kapalı |
| 28/6 | O | İ | | 0 | Doğru cevap varsayılan ("hâkim tarafından verilen kararlar saklı"); tur 19 §8 kural 8 | kapalı |
| 40/3↔129/5↔125/7 | Y | M, Sn | ◆ | 0 | 657 md 13 gölgesi, iki soruda basılı | kapalı |
| 95/3 | O | M | ◆ | basılı | md 94 sorusunda basılı; tahmin edilir | kapalı |
| 141/1 | O | K | | 0 | CMK md 182 ve 184 gölgesi (aynı iki sebep) | kapalı |
| 24/5 | D | K | | 0 | Amaç listesi ezberi; kolluk bağı yok | yazılmaz |
| 28/5 | O | M, S | ◆ | 0 | Merci varsayılan, süre sorusu yasak; `d6598313` sorusunda çeldirici olarak kullanıldı | kapalı |
| 38/10 | D | K | | şık | Tek olgu; md 38 tükenmiş | yazılmaz |
| 41 | D | K | | 1 | Sağduyu; 6284 ve 5395 gölgesi | yazılmaz |
| 92/2 | D | M | | 1 | Kolluk bağı yok; cevap tahmin edilir | yazılmaz |
| 125/1–2 | D | İ | | 1 | Tahkim ve YAŞ kararları; kolluk bağı yok; 2577 kümesi | yazılmaz |
| 127/4 son cümle | Y | M | ◆ | 1 | Ölçülmüş | kapalı |
| 135 (meslek kuruluşu organı) | O | M | | 1 (mülki amir şıkkı) | 33/5 kalıbının varsayılan cevabı (tur 19 §4) | kapalı |
| 138/4 | O | Sn | | basılı | Sağduyu ve basılı | kapalı |

**Dürüst sayım.** Kestirmesiz kurulabilecek, bankada ve gölgede ölçülmemiş, PAEM değeri taşıyan yeni hüküm yok. md 39 yeniden açılabilecek tek hükümdür.

## §6 Kaçınılacaklar (tur 19 §6'ya ek; BAĞLAYICI)

- **Tur 19'da açılmış yuvalar kapalıdır:** 19/2, 23/5, 28 son fıkra (devam yayını, KABUL `d6598313`), 28 zapt ve md 30, 83/2 son cümle. md 30 bankada hâlâ sorusuz. Yine de tur 19'da p2 #2 olarak açıldığı için bu turda önerilmez.
- **Bu turda gölge çıkan yedekler (yazılmaz):** 19/8 (CMK md 91/5), 19/7 (CMK md 104), 141/1 (CMK md 182 ve 184), 40/3, 129/5 ve 125/7 (657 md 13).
- **md 39'un çevresi:**
  - TCK md 127'nin Anayasa'da olmayan üçüncü hâli (isnat edilen fiilin suç oluşturması ve ispatı hâlinde ceza verilmemesi) hiçbir şıkta, kökte ya da açıklamada yer almaz. Bu hâl 5237 bankasında üç soruda ölçülmüş.
  - "Davanın re'sen açılması" ya da "şikâyetten vazgeçme" gibi TCK'nın kovuşturma kurallarına dayanan şık yazılmaz. Görev bağıyla aynı olguya denk düştükleri için iki doğru tartışması açarlar.
- **md 39 içinde iki soru yazılmaz.** Birinci ve ikinci cümle ayrı sorularda ölçülürse biri ötekinin cevabını verir.

## §7 Parti önerisi

Tavan kota değildir. Yuva kestirmesiz kurulamıyorsa boş kalır. Cevap yazılmadı. Satırlarda yalnız hükmün yeri ve açısı var.

### `anayasa-p3`: ispat hakkı (tavan 1)

| # | Hüküm | Açı / kök tipi | Zorluk | Neden boş (grep) | Çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|---|
| 1 | ◆ md 39 birinci cümle ↔ ikinci cümle (yeniden açılan) | A [K→K]. Kök ikinci cümlenin iki koşulunu **dışlanmış koşul olarak** verir. Kalıp: "kamu yararı ya da şikâyetçinin rızası aranmaksızın". Sorulan: sanığın ispat hakkını doğuran isnat türü. Şıklar beş durumdan oluşur (aynı karar uzayı). Böylece "kamu yararı" ve "rıza" hiçbir şıkta durmaz. Düzeltme şartı karşılanır: kavram tek şıkta kalmaz. **Seçenek kurgu**, yalnız birinci kurgu dengeli şık takımı vermiyorsa: kök olayı sabitler (isnat görevle ilgili, şikâyetçi razı değil). Bu durumda "kamu yararı" en az iki şıkta geçer (tek koşullu ve bileşik koşullu). Tur 19'daki "tek koşullu şık ve iki ikiz kategorik ret" yapısı kurulmaz. | zor | Anayasa bankasında `ispat` 4 blok, hepsi sınıflama sorusunda şık etiketi. `hakaret` ve `isnat` aramaları ilgisiz. 5237 bankasında üç soru TCK md 127'nin sonucunu ölçüyor, Anayasa'nın görev bağını ölçmüyor. Öbür bankalarda 0. | (a) Sıfatın tek başına yetmesi: şikâyetçinin kamu görevlisi olması, görev bağı yok. Tur 19 gözcüsü bunu güçlü çeldirici saydı. (b) Görev dışı, özel yaşama ilişkin isnat. (c) md 32: haysiyete dokunan ya da gerçeğe aykırı yayın, yani basın yoluyla yapılan isnat (komşu hak, başka sonuç). (d) md 38/4 ve 38/5'ten kurulan, ispatla ilgisi olmayan güvence durumları. Hepsi metinde geçen gerçek olgulardır. | 1. Doğru şık "görev ve hizmetin yerine getirilmesi" ifadesini taşıyan tek şık olursa en hukuki ve en ayrıntılı şık olarak seçilir. Önlem: en az iki çeldirici de görev ya da kamu görevi sözcüğünü taşır, ama görev bağını kırar. Şık uzunlukları dengeli tutulur; doğru şık tek başına en uzun olmaz. 2. TCK bilen çözücü görevle ilgili, suç oluşturmayan isnatta TCK md 127'ye göre koşul arar ve doğru şıkkı reddedebilir. Önlem: kök "T.C. Anayasası'na göre" ile kilitlenir; TCK hiçbir yerde anılmaz; gözcü bilgiyle çözümü bu açıdan ayrıca dener. 3. Kökte "görev ve hizmetin yerine getirilmesiyle ilgili" ifadesi geçerse kök ile şık arasında yankı olur ve cevap verilir. Bu ifade kökte yazılmaz. 4. Seçenek kurguda iki zıt kategorik şık (kabul edilir / edilemez) yan yana kalırsa kestirme %50'ye çıkar; ikisinden biri başka türde yazılır. |

**Dışarıda:** md 39'un TCK md 127 ile karşılaştırılması; ispatın sonucu (ceza verilmez); "kamu görev ve hizmetinde bulunanlar" kavramının kapsamı (iki okumalı, tur 19 §6); özel hukuk davası tartışması.

### `anayasa-p4`: açılmadı

Gerekçe §3'te. Tur 19 yedeklerinin hepsi gölge, basılı ya da varsayılan cevap çıktı. Tur 19 tablosunda olmayan hükümlerde kolluk değeri taşıyan ve bankada ölçülmemiş hüküm yok. İki tavanı doldurmak için zayıf yuva açmak, kullanıcının "sayı değil kalite" istemine aykırı olur.

## §8 Ek kurallar (tur 19 §8'e yalnız eklenenler)

### Üretici
1. **Kök:** "T.C. Anayasası'na göre," (`19-ek` orkestratör kararı). Tur 19 §8 kural 4'teki "Anayasa'ya göre" biçimi bu turda kullanılmaz. Madde numarası yazılmaz.
2. **Tur 19 RED adayına bakma zorunluluğu:** `aday/anayasa-p1.json` #02 okunur. Yeni soru onun kurgusunu, şık takımını ya da "koşullu tek şık" yapısını taşımaz. Ortak çeldirici en çok bir tane olabilir (sıfatın tek başına yetmesi).
3. **"Kamu yararı" ve "rıza":** ya hiçbir şıkta geçmez (birinci kurgu) ya da her biri en az iki şıkta geçer (seçenek kurgu). Tek koşullu şık doğru cevap olmaz.
4. **Açıklama:** iki cümlenin ayrımını madde lafzıyla verir; TCK, AYM kararı ve öğreti anılmaz. md 32 ve 38 yalnız varlıklarıyla anılır; değerleri yinelenmez.
5. **Mutlak ifade** ("her durumda", "hiçbir koşulda") doğru şıkta da kullanılmaz; kök zaten "aranmaksızın" der.

### Gözcü kontrol listesi (ek)
1. "Kamu yararı" ya da "şikâyetçinin rızası" tek bir şıkta mı geçiyor? (Geçiyorsa RED; tur 19'daki düşme sebebi budur.)
2. Doğru şık görev ve hizmet ifadesini taşıyan tek şık mı, ya da tek başına en uzun şık mı?
3. Kökte "görevin yerine getirilmesiyle ilgili" yankısı var mı?
4. Şıklarda TCK md 127'nin üçüncü hâli, re'sen kovuşturma ya da şikâyetten vazgeçme var mı? Bilgiyle çözümde TCK bilen bir çözücü doğru şıkka itiraz edebilir mi?
5. Benzerlik taraması `aday/anayasa-p1.json` #02 ile ve 5237 bankasındaki md 125 ve 129 sorularıyla yapıldı mı?

## Şüpheli metin noktaları (yalnız yeni bulgular; soru konusu olmaz)

1. **Depodaki `mevzuat/anayasa.txt` md 148'de eski hâlinde duruyor.** Dosya tarihi 24 Kas 16:10. Kusurlar:
   - bireysel başvuru fıkrasının ortasında 82 numaralı dipnot metni ("7/5/2010 tarihli ve 5982 sayılı Kanunun 17 nci maddesiyle, bu maddenin kenar başlığı…");
   - gövdede "87 88" numaraları;
   - "(…)" işaretlerinden sonra boşluk farkları.

   Veritabanındaki metin onarılmış: `rapor/banka-kusur-tur19.md` C2'de 2993 → 2397 krkt; 3 Ara kapsam dosyasında md 148 2397 krkt görünüyor. Yani kusur bankada değil, yerel dökümde. Sonraki analistler bu dosyayla karşılaştırma yaparken md 148'de sahte fark görür. Dosya `doc39` döküm betiğiyle yeniden çıkarılmalı. Bu dosyada başka sapma yok; 197 madde resmî metinle aynı.
2. **Erişim notu** (metin kusuru değil): brifteki iframe adresi Anayasa için "Bulunamadı" döndürüyor. Çalışan adres `/anasayfa/MevzuatFihristDetayIframe?MevzuatTur=1&MevzuatNo=2709&MevzuatTertip=5`. Brif kalıbı güncellenebilir.

Tur 19'un banka ve metin kusur listesi (md 148, başlıklar, mülga maddelerin eski başlıkları, öğreti yorumlu md 83, 137 ve 15 soruları, mükerrer md 108, 118 ve 133, dört şıklı 11 soru) `rapor/banka-kusur-tur19.md`ye işlenmiş durumda. Bu turda yeni bir banka sorusu kusuru bulunmadı. Aynı köklü iki soru çifti var ("hukuk devletinin gereklerinden biri değildir" ×2; md 84 "milletvekilliğinin düşmesi … doğrudur" ×2), ama şıkları farklı; mükerrer değiller.
