# Ek — Tur 22: CMK, TCK ve Anayasa ikinci tur (3 Ara 2026)

Kullanıcı kararı (3 Ara 2026): "CMK/TCK/Anayasa 2. tur". İstisna zaten var (`CLAUDE.md`, 24 Kas 2026, Doc 39/19); yeni
genişleme YOK. Düzen: **YALIN** (tur 20–21 ile aynı roller ve karar kuralı). Orkestrasyon Workflow aracıyla (ultracode).

## Neden bu kanunlar
PAEM'de 30 soru (CMK 10, TCK 10, Anayasa 10). Tur 19 bu üç kanundan 34 soru üretti (CMK 14, TCK 19, Anayasa 1).
Kapsam dökümü (3 Ara 2026, `mevzuat/<ad>-madde-kapsam.txt`, in_review türetimler dahil):

| Kanun | Soru | Madde etiketsiz | Sorusuz dolu madde | 1–2 sorulu dolu madde |
|---|---|---|---|---|
| 5271 CMK | 712 | 107 | 104 | 111 |
| 5237 TCK | 931 | 116 | 118 | 92 |
| T.C. Anayasası | 819 | 162 | 40 | 38 |

## Bu turu tur 19'dan ayıran şey: İKİNCİ TUR
1. **Tur 19'un yuvaları kapalıdır.** Tur 19 raporlarında (`analiz/rapor-cmk-1-171.md`, `rapor-cmk-172-sonrasi.md`,
   `rapor-tck-genel.md`, `rapor-tck-ozel.md`, `rapor-anayasa.md`) açılmış her yuva (KABUL, RED ya da boş kalmış) yeniden
   açılmaz. İSTİSNA: `19-ek` "Yeniden açılabilecek yuvalar" listesi — yalnız orada yazılı düzeltmeyle (ör. CMK 253/3 #462
   düzeltildiyse; TCK 146 vaka kurgusuyla; 166↔165; Anayasa md 39 "kamu yararı" tek şıkta kalmayacak biçimde).
2. **Tur 19'un 34 türetim sorusu artık bankadadır** (`-mevcut-sorular.txt` içinde, `in_review` dahil). Onların ölçtüğünü
   yeniden ölçen, cevabını veren ya da ondan cevap alan soru yazılmaz.
3. **Tur 19 raporları ana kaynaktır, yeniden yazılmaz.** Analist o raporların "Metnin durumu", §2, §6 ve "Şüpheli metin
   noktaları" bölümlerini okur, GEÇERLİLİĞİNİ yeniden doğrular (9 gün geçti; yeni değişiklik var mı) ve yalnız YENİ
   yuvaları önerir. Tur 19 raporunun §3 değer tablosunda "düşük" ya da "kaçın" denmiş hüküm bu turda da kapalıdır.
4. **Beklenti dürüst tutulur.** Tur 19 verimleri: CMK %45, TCK %59, Anayasa 1/6. İkinci tur daha zayıf hükümlere iner;
   boş parti geçerli sonuçtur. Kullanıcının bağlayıcı istemi: **sayı değil kalite**.

## Kullanıcı talebi (BAĞLAYICI)
`20-ek-yeni-kanunlar-yonetmelikler.md` "Kullanıcı talebi (BAĞLAYICI)" bölümü aynen geçerlidir (23 Kas 2026 istemi).
Ayrıca `19-ek` "Bu turu öncekilerden ayıran üç şey" (banka dolu, madde etiketi eksik, öğreti yasağı) ve "Orkestratör
kararları" (kök biçimi, dipnotsuz banka tuzağı, CMK 236/5–6, TCK vaka oranı) bu turda da bağlayıcıdır.

## Takvim tuzağı (BAĞLAYICI)
Bankada dipnot yoktur. Bilinen AYM ertelenmiş iptalleri: **CMK md 82 (yürürlük 18/12/2026 — 15 gün sonra)**, md 134
(25/2/2027), md 226 (16/4/2027). Bu maddeler ve onlara dayanan şık/açıklama YASAK. Analist son üç yılın değişikliklerini
(yargı paketleri dahil; kanun numaralarını mevzuat.gov.tr'den al, ezberden yazma) mevzuat.gov.tr konsolide metniyle yeniden karşılaştırır; şüpheli hükümde yuva açmaz.

## Gruplar

| Grup | Kapsam | Tur 19 raporu | Yeni rapor | Parti adları |
|---|---|---|---|---|
| A | CMK md 1–171 | `rapor-cmk-1-171.md` | `analiz/rapor-cmk-1-171-t22.md` | `5271a-p4`, `5271a-p5`… |
| B | CMK md 172–sonu | `rapor-cmk-172-sonrasi.md` | `analiz/rapor-cmk-172-sonrasi-t22.md` | `5271b-p4`, `5271b-p5`… |
| C | TCK md 1–75 (genel hükümler) | `rapor-tck-genel.md` | `analiz/rapor-tck-genel-t22.md` | `5237g-p4`, `5237g-p5`… |
| D | TCK md 76–sonu (özel hükümler) | `rapor-tck-ozel.md` | `analiz/rapor-tck-ozel-t22.md` | `5237o-p6`, `5237o-p7`… |
| E | T.C. Anayasası | `rapor-anayasa.md` | `analiz/rapor-anayasa-t22.md` | `anayasa-p3`, `anayasa-p4`… |

Metin: `mevzuat/5271.txt`, `5237.txt`, `anayasa.txt`. Kapsam: `<ad>-madde-kapsam.txt`. Komşu banka (ŞIKLARIYLA):
`<ad>-mevcut-sorular.txt` (büyük; grep ile hedefli oku). Grup E için madde etiketsiz 162 soru da bu dosyadadır.

## Roller
| Rol | Görev | Çıktı |
|---|---|---|
| Analist (grup başına 1) | Tur 19 raporunu doğrular, yeni yuva önerir | `analiz/rapor-<ad>-t22.md` |
| Üretici (grup başına 1) | Yuvaları yazar ya da gerekçeyle bırakır | `aday/<parti>.json`, `aday/tur22-<grup>-birakilan.md` |
| Birleşik gözcü (grup başına 1) | `20-ek` "Birleşik gözcü brifi" | `denetim/tur22-<grup>-gozcu.json` |
| Taze kör çözücü (grup başına 1) | `20-ek` "Kör çözücü brifi" | `denetim/kor-tur22-<grup>.json` |

Karar kuralı (betik): gözcü RED → RED; kör salt şıkla doğru ve güven ≥ %40 → RED; kör metin çözümü ≠ anahtar → RED;
herhangi bir puan < 3 → RED; gözcü ROTUS → üretici uygular, şık ya da kök değiştiyse tek soruluk ek kör kontrol.

## Analist brifi (tur 22 farkları)
`19-ek` "Analist brifi" aynen uygulanır; şu farklarla:
- **Önce oku:** bu ek; `19-ek` (tamamı, özellikle Sonuç tabloları — hangi yuvalar açıldı, neden düştü); grubunun tur 19
  raporu (tamamı); `analiz/rapor-polis-mevzuati.md` §2–§9; `stil-cikmis.txt` (birkaç örnek).
- **Metnin durumu:** tur 19 listesini yeniden doğrula ve tazele (yeni değişiklik, yeni AYM kararı). Yuva önerdiğin HER madde
  için banka metnini mevzuat.gov.tr konsolide metniyle karşılaştır (indirilenler ve betikler scratchpad'de kalır).
- **§2 Bankada ölçülenler:** yuva düşündüğün maddede tur 19 türetimleri dahil bankanın ölçtüğü açıyı yaz.
- **§3 Yeni aday maddeler:** tur 19 §3'te olmayan ya da orada "ikinci dalga" diye bırakılmış maddeler.
- **§7 Parti önerisi:** en çok 3 parti, parti başına en çok 6 yuva; Anayasa en çok 2 parti. Yuva satırında CEVAP YAZILMAZ.
  Tavan kota değildir: kestirmesiz kurulamayacağını öngördüğün yuvayı açma.
- **§8** tur 19 kurallarına yalnız yeni ek kurallar; **Şüpheli metin noktaları** yalnız yeni bulgular.
- Kurallar: veritabanına YAZMA; depoda yalnız kendi rapor dosyanı oluştur.

## Üretici brifi (tur 22 farkları)
`01-uretici-brief.md` + `03-kalite-onceligi.md` + analist raporunun §6–§8'i + tur 19 raporunun §8'i. `19-ek` kök biçimi.
Etiket: "Mevzuat türetimi — CMK md <no>" / "TCK md <no>" / "Anayasa md <no>" (betik `shortName`'den üretir). Risk notları
dönüşe değil `aday/tur22-<grup>-birakilan.md`'ye yazılır (gözcüye cevap sızmasın).

## Analist sonucu ve orkestratör kararları (3 Ara 2026)
Beş analist, beş rapor (`analiz/rapor-*-t22.md`). Sonuç: **bu üç kanun izinli kurallarla fiilen doymuş.** Toplam 9 yuva
(CMK-a 2, CMK-b 1, TCK genel 1, TCK özel 4 + 1 koşullu yedek, Anayasa 1); analistlerin beklediği KABUL 3–6. Kapanma
nedenleri: son üç yılda değişen hükümler, tur 19 türetimlerinin cevabını veren hükümler, iki seçenekli/varsayılan cevaplı
hükümler, başka mevzuat adıyla bankada ölçülmüş hükümler. Banka metinleri resmî metinle sözcük sözcük aynı; cetvelde
7593'ten (18/8/2026) sonra satır yok.

Kararlar:
- **TCK 75/6 son cümle (`5237g-p4`) AÇILMAZ.** Fıkranın (a-2) bendi 2024 ve 2025'te değişti; "son üç yılda değişen
  hüküm" fıkra düzeyinde okunur. Tur 19'da da anahtar tartışmalı çıkmıştı.
- Üretim tek akışta: üretici CMK (`5271a-p4`: md 76/4 son cümle, 137/1; `5271b-p4`: md 247/2), üretici TCK (`5237o-p6`:
  283/3, 123/A/2-a, 234/3, 137/1-a; yedek 270 ikinci cümle yalnız 283/3 bırakılırsa), üretici Anayasa (`anayasa-p3`:
  md 39). Tek birleşik gözcü ve tek kör çözücü (grup adı `t`): `denetim/tur22-t-gozcu.json`, `denetim/kor-tur22-t.json`.

## Partiler ve sonuç
9 yuva (75/6 orkestratörce kapatıldı) → 8 yuva → 6 aday (TCK 137/1-a: cevap bankada üç şıkta basılı; Anayasa md 39: dört
kurgu, hiçbiri salt şık eşiğinin altına inmedi — bırakıldı) → **5 KABUL in_review**, 1 RED. Tüketim ≈ 2,7M token (analist
1,5M; üretim 0,7M; denetim 0,5M). Kayıt: `denetim/tur22-t-gozcu.json`, `denetim/kor-tur22-t.json`, `denetim/<parti>-karar.json`.

| Parti | KABUL (madde → banka id) | RED / bırakılan |
|---|---|---|
| `5271a-p4` | md 137/1 → `503d155f` | 01 (76/4: kök yankısı + ikiz şık, mahkeme içi aşama; gözcü RED) |
| `5271b-p4` | md 247/2 → `048a1d79` | — |
| `5237o-p6` | 283/3 → `0c300d36` (rötuş), 123/A/2-a → `3d33fec0` (rötuş), 234/3 → `e62f757f` | 137/1-a bırakıldı |
| `anayasa-p3` | — | md 39 bırakıldı |

Rötuşlar yalnız açıklamadaydı (283/3: "dört kişi" → "dört akrabalık ilişkisi"; 123/A: 109/3-f lafzı "kendini"). Üreticisi
iş akışı ajanı olduğundan gözcünün tam metni orkestratörce aynen işlendi; şık ve kök değişmediği için ek kör kontrol yok.

Yayın notları: `e62f757f` (234/3) ile tur 19'un 233/4 sorusu (`9b355697`) art arda sunulmamalı. `503d155f` sınav değeri alt
sınırda (3). Kör çözücü 123/A sorusunda salt şıkla YANLIŞ şıkka gitti (soru lehine).

**Sonuç: CMK, TCK ve Anayasa izinli kurallarla DOYDU.** Üçüncü tur önerilmez; ancak yeni değişiklik (yargı paketi) ya da AYM
kararı çıkınca, yalnız değişen hükümde ve metin bankaya işlendikten sonra yeniden bakılır.

Banka/metin bulguları (düzeltilmedi, kullanıcıya bildirildi):
- CMK 231/5–14: bir haber kaynağına göre AYM 10/7/2025 kararıyla iptal (yürürlük 30/9/2026); resmî sayfada görünmüyor,
  künye doğrulanamadı. Tur 19'un in_review 231 soruları (`9ce1fde0`, `81059db1`, `7920a832`) yayından önce doğrulanmalı.
- TCK bankası: 14 yerde ad eki hatası ("Kemal'ın/Kemal'ı" 13, "Ahmet'nin" 1); bankadaki [123/A] öncüllü sorusunun
  I. öncülü içtima öğretisine dayanıyor (anahtar tartışmalı); md 64 "şüphelinin ölümü" sorusunda iki doğru riski
  (uzlaşma şıkkı); iki madde etiketi kusuru.
- `mevzuat/anayasa.txt` md 148 yerel dökümde dipnot artığı taşıyor (veritabanı onarılmış). CMK md 82 dipnot 9'da "iptal"
  sözcüğü eksik. Tur 19 kusurlarından #462, #486, #268, #216 sürüyor.
