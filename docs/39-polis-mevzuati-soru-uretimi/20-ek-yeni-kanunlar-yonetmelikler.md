# Ek — Tur 20: bankaya sonradan alınan polis mevzuatı (3 Ara 2026)

Kullanıcı kararı (3 Ara 2026): "Önce 3. adımla başlayalım, burası soruya doyunca 4. tura başlayalım." Sıra: (3) Polis
Mevzuatı dersine sonradan alınan, kendi konusunda HİÇ sorusu olmayan sekiz metin → (4) uluslararası insan hakları
belgeleri (ayrı ek). Düzen: **YALIN** (kullanıcı seçti; `ajan-tuketim-butcesi`). `CLAUDE.md` istisna paragrafına
3 Ara 2026 tarihiyle işlendi.

## Kapsam (kendi konusunda 0 soru; madde sayısı)

| Grup | Dosya adı (`mevzuat/<ad>.txt`) | Metin | Madde |
|---|---|---|---|
| A | `4207` | 4207 Tütün Ürünlerinin Zararlarının Önlenmesi ve Kontrolü Hakkında Kanun | 15 |
| A | `4250` | 4250 İspirto ve İspirtolu İçkiler İnhisarı Kanunu | 50 |
| A | `7258` | 7258 Futbol ve Diğer Spor Müsabakalarında Bahis ve Şans Oyunları Düzenlenmesi Hakkında Kanun | 13 |
| B | `5199` | 5199 Hayvanları Koruma Kanunu | 40 |
| B | `2920` | 2920 Türk Sivil Havacılık Kanunu | 154 |
| C | `ogh-yon` | Özel Güvenlik Hizmetlerine Dair Kanunun Uygulanmasına İlişkin Yönetmelik (ÖGH Yön.) | 57 |
| C | `rutbe-yon` | Emniyet Rütbe Terfileri ve Değerlendirme Kurulları Yönetmeliği | 46 |
| C | `5233-yon` | Terör ve Terörle Mücadeleden Doğan Zararların Karşılanması Hakkında Yönetmelik | 32 |

Her metin için hazır dosyalar (`mevzuat/`): `<ad>.txt` (tek hukuki kaynak), `<ad>-mevcut-sorular.txt` (boş: kendi
konusunda soru yok), `<ad>-diger-konu-sorulari.txt` (başka konuda bu metni adıyla anan sorular),
`<ad>-cakisma-sorulari.txt` (başka konuda aynı kavramı ölçen sorular), `<ad>-notlar.txt` (madde başına yürürlük/AYM/
Danıştay notları; banka metnine işlenmemiş bilgi — ör. Rütbe Yön. md 10/1 ve 11/ğ dayanağı AYM'ce kısmen iptal; "konsolide
metin" ibaresi her satırdadır; AYM/dayanak notu aynı satıra bitişiktir — grep -v ile ATMA, `grep -i "dayanak\|AYM\|iptal\|yürürl"`
ile ara). 3 Ara 2026'da `5233-mevcut-sorular.txt` (boştu) ve `5188-mevcut-sorular.txt` (bayattı) yenilendi. Kendi konusu boştur ama KOMŞU banka boş değildir:
- **ÖGH Yön.** ↔ 5188 (`5188-mevcut-sorular.txt`, `5188-diger-konu-sorulari.txt`); yönetmelik hükmü kanunu
  tekrarlıyorsa yuva 5188 sorusu sayılır ve bankada ölçülmüşse açılmaz.
- **Rütbe Terfi Yön.** ↔ 3201 md 55 (`3201-mevcut-sorular.txt`; çakışma dosyasında 36 soru 3201'den). Kanundaki terfi
  kuralını tekrarlayan hüküm 3201 sorusudur; yuva yalnız yönetmeliğe özgü usulde (kurul işleyişi, değerlendirme
  ölçütleri, puanlama, itiraz) açılır.
- **5233 Yön.** ↔ 5233 Kanunu (`5233-mevcut-sorular.txt`; 13-ek'teki 5233 yuvaları).
- **4250 ve 2920'nin çakışma dosyaları geniştir** (sözcük süzgeci "alkollü içki", "havalimanı" Genel Kültür ve 5326
  sorularını da çekti); grep ile hedefli oku.

## Kullanıcı talebi (BAĞLAYICI; 23 Kas 2026'da yinelendi, 3 Ara 2026'da "o promptu hatırla" diye anıldı)
- Bankadaki çıkmış ve resmî kurum sınavı soruları kalite, zorluk, kök, şık yapısı, çeldirici kalitesi, dil ve ölçme
  bakımından referans alınır. Hedef: gerçek kurum sınavında çıkabilecek kalitede, profesyonel soru.
- Ezber değil; bilgi, yorumlama ve muhakeme ölçülür.
- Çeldiriciler güçlü, mantıklı ve birbirine yakındır; doğru cevap kolayca tahmin edilemez.
- Kök açık, anlaşılır ve kurum sınavlarının akademik dilindedir.
- Zorluk gerçek sınavlarla dengeli örtüşür.
- Mevcut sorular kopyalanmaz; aynı kalite ve sınav mantığında özgün soru yazılır.
- Güncel metin esas alınır; doğru cevap ve hukuki dayanağı doğrulanır.
- Her sorunun tek, kesin ve tartışmasız doğru cevabı vardır.
- **Sayı değil kalite.** Her soru bankaya yazılmadan önce içerik, cevap doğruluğu, çeldirici kalitesi ve mevcut
  sorularla benzerlik bakımından denetlenir.

Ayrıca `03-kalite-onceligi.md` (komisyon testi, sınav değeri < 3 RED, kanun kısa adla, öncüllü soru ≤ ~500 karakter ve
partinin en fazla 1/5'i) ve `09-sinav-kalitesi-gozcusu.md` sonundaki BÜTÜN "Orkestratör kuralları" bölümleri.

## Bu turun özel tuzakları
1. **PAEM bağı zayıf metinler.** 2920 ve 4250'nin büyük kısmı ticaret, ruhsat, tekel ve havacılık işletmesidir;
   kolluk amirinin bilmesi gereken hüküm azdır. Yuva yalnız kolluğun uyguladığı yasak, yetki, denetim, el koyma, süre,
   makam ve yaptırımda açılır. Boş grup dürüst bir sonuçtur.
2. **Para tutarı yasak.** İdari para cezaları yeniden değerlemeyle her yıl değişir; TL tutarı ne doğru şık ne çeldirici
   olur (5326 kuralı). Yaptırımın TÜRÜ (idari para cezası / adli para cezası / hapis / müsadere), MERCİİ ve ÖLÇÜSÜ
   (ör. "her bir ... için", "iki katı") sorulabilir.
3. **Yakın tarihli değişiklikler.** 5199 2021 (7332) ve 2024 (7527, sahipsiz hayvanlar) değişiklikleri ve bunlara açılan
   AYM davaları; 4207'de 2024–2025 değişiklikleri; 7258'de suç tiplerinin TCK ve 5326 ile ilişkisi; Rütbe Terfi Yön.'de
   3201 md 55'teki son değişiklikler. Banka metninde DİPNOT YOKTUR (iptal, ertelenmiş iptal, Danıştay iptali, ileri
   tarihli yürürlük görünmez — `mevzuat-dipnot-kaybi`). Analist resmî metinle karşılaştırmadan yuva açmaz.
4. **Kurum adları.** Metinlerde eski kurum adları kalabilir (Bakanlar Kurulu, TAPDK, Başbakanlık, Sağlık Bakanlığı
   birimleri). Eski ad doğru şık olmaz; bugünkü yetkili merci metinden açıkça çıkmıyorsa yuva açılmaz.

## Ajan rolleri (yalın düzen; her ajanın tek görevi)

| Rol | Sayı | Görev | Çıktı |
|---|---|---|---|
| Analist | grup başına 1 | metin güncelliği, banka ölçümü, yuva önerisi; soru YAZMAZ | `analiz/rapor-<grup>.md` |
| Üretici | grup başına 1 | yalnız analistin yuvalarından soru | `aday/<ad>-p<N>.json` |
| Betik | — | `doc39-parti-kontrol`, `doc39-benzer-ara`, `kor-dosya.py` | `denetim/<parti>-benzer.txt`, `kor/` |
| Birleşik gözcü | grup başına 1 | mevzuat + kalite + dil; ONAY / ROTUS / RED | `denetim/tur20-<grup>-gozcu.json` |
| Taze kör çözücü (sınav gözcüsü) | grup başına 1 | cevapsız çözüm + sınav puanları | `denetim/kor-tur20-<grup>.json` |

Karar kuralı (tur 19 yalın denetimi): gözcü RED → RED; kör çözücü salt şık + sağduyuyla doğru şıkka ≥ %40 güvenle
gittiyse → RED; sınav değeri, ayırt edicilik ya da doğallıktan biri < 3 → RED; gözcü ROTUS → rötuşu ÜRETİCİ yapar
(SendMessage), rötuş anahtarı ya da şık yapısını değiştirdiyse tek soruluk ek kör kontrol. Karar dosyası
`denetim/<parti>-karar.json`; yazma `doc39-bankaya-yaz.ts` (`in_review`).

## Analist brifi (BAĞLAYICI — üç analist bu bölümü uygular)

Görev: kendi grubun için `analiz/rapor-<grup>.md` yaz (`rapor-tutun-ispirto-bahis.md`, `rapor-hayvan-havacilik.md`,
`rapor-ogh-rutbe-5233-yon.md`). Soru YAZMA; yuva (hüküm + ölçülecek açı) öner.

Oku (sırayla): bu ek · `analiz/rapor-5326-kabahatler.md` (biçim ve derinlik örneği; başlık düzeni aynen izlenir) ·
`analiz/rapor-polis-mevzuati.md` §2–§9 · `mevzuat/<ad>.txt` · `mevzuat/<ad>-diger-konu-sorulari.txt` ve
`-cakisma-sorulari.txt` (grep ile hedefli) · komşu kanun dökümleri (yukarıda) · `analiz/resmi-polis-mevzuati.txt`
(resmî sınav soruları; PAEM'in polis mevzuatını nasıl sorduğu; grep ile).
**Büyük dosyayı baştan sona okuma; grep ile hedefli oku.** (Tüketim kuralı.)

Raporun zorunlu bölümleri:
- **§0 Özet**: komşu bankadaki ilgili soru sayısı, PAEM'in bu metne nasıl bakabileceği (hangi madde kümeleri, hangi
  açı), dürüst yuva sayımı ve beklenen KABUL.
- **Metnin durumu (BAĞLAYICI)**: banka metnini mevzuat.gov.tr'deki güncel konsolide metinle karşılaştır (en azından yuva
  önerdiğin her madde için; indirip betikle karşılaştırmak tercih edilir, betik ve indirilenler scratchpad'de kalır).
  Son üç yılda değişen, iptal edilen ya da yürürlüğü bekleyen her hükmü listele; şüpheli hükümde yuva AÇMA.
  Erişim: tam metin ucu `https://www.mevzuat.gov.tr/anasayfa/MevzuatFihristDetayIframe?MevzuatTur=<tür>&MevzuatNo=<no>&MevzuatTertip=5`
  (kanun türü 1, yönetmelik türü 7 ya da 3; Rütbe Terfi Yön. türü 3, no 20157685). Dipnotlar orada görünür; Danıştay
  iptalleri mevzuat.gov.tr'de olmayabilir (bulamadığını "doğrulanamadı" diye yaz). `<ad>-notlar.txt`'i de oku.
- **§2 Komşu bankada ölçülenler**: yuva açmayı düşündüğün her hüküm için komşu bankadaki soruların ölçtüğü açı.
- **§3 Değer tablosu**: yalnız aday maddeler. Değer Y/O/D. PAEM ölçeği: kolluk amirinin bilmesi gereken hüküm (yasak,
  denetim yetkisi, el koyma, süre, makam, istisna, yaptırım türü ve merci) yüksek değerlidir; ticari/teknik ayrıntı,
  para tutarı, geçici madde, yürürlük maddesi, yönetmelik çıkarma yetkisi düşük değerlidir, yuva açılmaz.
- **§6 Kaçınılacaklar (BAĞLAYICI)**: tartışmalı, eskimeye açık, sağduyuyla çözülen, iki seçenekli hükümler; komşu
  bankada dolu kümeler.
- **§7 Parti önerisi**: parti adı (`<ad>-p1`, …), her parti için yuva listesi (madde/fıkra + açı + neden değerli +
  önerilen çeldirici kaynağı), tavan. Parti başına en çok 6 yuva. **Yuva satırında CEVABI YAZMA** (sınav gözcüsü
  kirlenir); hükmün yerini ve açısını yaz.
- **§8 Metne özgü kurallar** (üretici) ve **gözcü kontrol listesi**.
- **Şüpheli metin noktaları**: banka metninde bulduğun kusurlar (soru konusu olmaz; kullanıcıya bildirilir).

Kurallar: veritabanına YAZMA; depoda yalnız kendi rapor dosyanı oluştur. Ara dosyalar scratchpad'e. Emin olmadığın
hükmü "şüpheli" yaz, yuva açma. Yuva sayısını şişirme: on iyi yuva otuz zayıf yuvadan değerlidir. Rapor Türkçe.

## Birleşik gözcü brifi (BAĞLAYICI — grup başına bir gözcü; mevzuat + kalite + dil)

Oku: bu ek · `02-denetci-brief.md` · `03-kalite-onceligi.md` · `09-sinav-kalitesi-gozcusu.md` "Orkestratör kuralları" ·
grubun analist raporu (§6, §8, gözcü kontrol listesi, "Metnin durumu") · `aday/<parti>.json` · `denetim/<parti>-benzer.txt`
(bütün bankada en benzer sorular; mükerrer kararı senindir) · metin ve komşu dökümler (grep ile hedefli).
Her soru için:
- **Mevzuat:** her şıkkı madde lafzıyla tek tek doğrula; doğru şık metinde, çeldiricilerin hiçbiri metne göre doğru
  değil; eskimiş merci, dipnot artığı, AYM/Danıştay iptali, ileri tarihli yürürlük yok; öğretiye ya da metinde olmayan
  olguya dayanmıyor.
- **Kalite:** "komisyon bu hükmü bu açıdan sorar mı" (`sinavDegeri` 1–5; < 3 RED); bankada (komşu dahil) aynı ölçüm
  var mı; çeldiriciler gerçek değer havuzundan mı; parti içi/partiler arası sızıntı.
- **Dil:** iki doğru, belirsiz kök, kök yankısı, birbirinin tersi şık, meta şık, en uzun doğru şık, açıklama sızıntısı.
Karar: `ONAY` · `ROTUS` (anahtarı değiştirmeyen, somut, dar düzeltme — tam yeni metniyle yaz) · `RED`. Sınır kararı RED'dir.
Çıktı: `denetim/tur20-<grup>-gozcu.json` — dizi, satır başına
`{"id","karar","sinavDegeri","zorluk","gerekce","rotus"}` (rotus yalnız ROTUS'ta: alan → yeni metin).
Veritabanına yazma; depoda yalnız bu dosyayı oluştur.

## Kör çözücü brifi (BAĞLAYICI — grup başına TAZE bir ajan; sınav gözcüsü)

Bu metinleri daha önce okumamış bir ajandır. Okuma sırası: önce `09-sinav-kalitesi-gozcusu.md` (iki aşama ve puanlar),
`stil-cikmis.txt` (grep ile örnekle) → `kor/<parti>.json` (cevapsız) ile çözüm → çözüm kaydedildikten SONRA metin
(`mevzuat/<ad>.txt`). `aday/` dosyalarını, analist raporlarını, `denetim/` dosyalarını, tur eklerinin yuva satırlarını
AÇMAZ (anahtarı ve yuvayı görür). Her soru için:
- `a` — **bilgiyle çözüm** (metne bakmadan, hazırlıklı aday gibi): `{"sik","guven"(0–100),"tanidik":"evet|hayır"}`
- `b` — **salt şık + sağduyu** (madde bilgisini bilinçli olarak kullanmadan; şık uzunluğu, kelime yankısı, tek farklı
  kategori, varsayılan merci, iki uç + orta yol, en kapsamlı şık…): `{"sik","guven","kestirme","canli"(canlı şık sayısı)}`
- `metin` — metni okuduktan sonra doğru bulduğun şık ve tek cümle gerekçe; iki doğru ya da cevapsızlık şüphesi varsa yaz.
- `puan` — `{"sinavDegeri","ayirtEdicilik","dogallik"}` (1–5; 09 brifindeki ölçüler).
Çıktı: `denetim/kor-tur20-<grup>.json` — dizi, satır başına `{"id","a","b","metin","puan","not"}`.

Karar kuralı (orkestratör; betikle): gözcü RED → RED. `b.sik` = anahtar ve `b.guven` ≥ 40 → RED. `metin` ≠ anahtar →
RED (iki okuma rapora). `puan`ın herhangi biri < 3 → RED. Gözcü ROTUS → rötuşu üretici yapar; rötuş doğru şıkkı ya da şık
yapısını değiştirdiyse tek soruluk ek kör kontrol.

## Partiler ve sonuç (3 Ara 2026)

Üç analist 63 yuva önerdi → üç üretici 41 aday yazdı (yuvaların bir kısmını kestirme/sağduyu gerekçesiyle bıraktı:
`aday/tur20-[abc]-birakilan.md`) → birleşik gözcü + taze kör çözücü (grup başına) → **24 KABUL `in_review`**, 17 RED.
Rötuşları üretici uyguladı; şık ya da kök değişen üç soru (4250-p1-01, 5199-p1-03, rutbe-yon-p1-01) taze bir ajanla ek
kör kontrolden geçti (`denetim/kor-tur20-ek.json`, üçü temiz). Kayıt: `denetim/tur20-[abc]-gozcu.json`,
`denetim/kor-tur20-[abc].json`, `denetim/<parti>-karar.json`. Karar betiği scratchpad'deydi (kural yukarıda).

| Parti | KABUL (madde: bankadaki id) | RED |
|---|---|---|
| `4207-p1` | 01 (md 5: `7b6eacff`), 02 (md 2: `7a162236`) | 03 (5326 md 41 sorusu aynı merciyi basıyor; sağduyu) |
| `4250-p1` | 01 (md 7: `65804504`, rötuş + ek kör), 05 (md 9: `618310d5`) | 02 (tek farklı kategori), 03 (sınav değeri 2), 04 (PVSK'daki aynı süre bankada basılı) |
| `7258-p1` | 02 (md 5: `b4955f79`), 03 (md 5: `53cfb5af`) | 01 (salt şık %40: varsayılan merci) |
| `5199-p1` | 01, 02, 03 (28/A: `4558f52d`, `3864e671`, `08a5c94b` rötuş + ek kör), 04 (md 11: `108fd071`) | — |
| `5199-p2` | — | 01 (17/1: hiyerarşi varsayılanı; ayırt edicilik 2) |
| `2920-p1` | 01 (md 102: `8c57675f`, açıklama rötuşu), 02 (md 40: `6df18199`), 03 (md 9: `7b3dce50`), 04 (md 141: `cbf9cfe9`), 05 (md 144: `cc4c98f0`, açıklama rötuşu) | — |
| `ogh-yon-p1` | 01 (md 9: `192982d5`), 02 (md 10: `96219b96`), 03 (md 12: `2643dc52`) | 04 (bankadaki Arama Yön. md 23 kökü basıyor), 05 (ikiz şık + yankı), 06 (salt şık %40) |
| `ogh-yon-p2` | 01 (md 25: `2488f607`), 02 (md 29: `9d07549f`), 03 (md 30: `68acbfe0`) | 04 (5188 md 5 ilkesi; sınav değeri 2) |
| `rutbe-yon-p1` | 01 (md 20: `72491f5d`, kök kilidi + ek kör), 03 (md 22: `67c67e97`) | 02 (kök doğru şıkkı yankılıyor) |
| `rutbe-yon-p2` | 04 (md 38: `84664fb5`) | 01, 02, 03 (orta yol / ızgara / ortak öbek kestirmeleri; ayırt edicilik 2) |
| `5233-yon-p1` | — | 01 (Kanun md 6 ile gerilim), 02 (md 6/3 ile ikinci okuma; kolluk bağı yok), 03 (liste ezberi) |

Yayın kararı için notlar:
- `96219b96` (ÖGH md 10): ölçülen değer 5188 md 5'te de aynen yazılı (kör çözücü notu); yönetmeliğe özgü değil.
- `cc4c98f0` (2920 md 144): gözcü açıklamada "on beş gün 2920'de yok" demişti; süre md 57'de bitişik "onbeş" yazımıyla
  geçiyor (üretici doğru buldu, açıklama buna göre).
- Rütbe sorularının kökü yönetmeliğin resmî adının kısa biçimini kullanır ("Rütbe Terfileri ve Değerlendirme
  Kurullarının Çalışma Usul ve Esaslarına İlişkin Yönetmelik'e göre"); bankadaki konu adı resmî ad değil.
- `65804504` (4250 md 7) 7584 sayılı Kanunla (yürürlük 20/6/2026) değişen düzeni ölçer; banka metninde değişiklik notu yok.

Orkestratör dersi: Rütbe Yön. için üreticiye bankadaki (resmî olmayan) konu adını verdim; analist raporundaki resmî
ad kontrol edilmeden kök adı verilmez. Varsayılan merci (mülki amir, genel kolluk) ve "iki uç + orta yol" bu turda da
en sık RED sebebiydi (11 RED'in 8'i C grubunda; yönetmelik usulü kör çözücüye kestirme açıyor).

Banka/metin kusurları (düzeltilmedi; kullanıcıya bildirildi):
- 7258: AYM 7/12/2023 E.2021/125 K.2023/213 kararı md 1–4, 2/2–6, Ek 2, Geçici 1–3'ü kaldıran KHK 703 hükmünü iptal etti
  (yürürlük 5/6/2025); resmî metin hâlâ "Mülga" gösteriyor, bankada iz yok.
- `rutbe-yon.txt`: md 5, 9, 17, 20, 22, 27, 40'ta gövdeye karışmış dipnot artığı. Konu adı resmî ad değil.
- 5199: dört yerde "(l)" bendi "(1)" yazılmış (resmî metinde de). 2920 md 144'teki 2023 AYM iptali (E.2023/83 K.2023/74;
  mülga 144/4) `-notlar`'da yok.
- 5233 Yön.: 7/a ve 8/1 "mirasçılar" dayanağı AYM 2025/151 ile iptal (yürürlük 10/9/2026); md 10/1 ve 8/4 Kanun md 6
  ile gerilimli; 21/4 ve 31 "Bakanlar Kurulu".
- 4250: md 24–40 1918 sayılı Kanuna atıf ve 1942 lira cezaları; 6/11 ↔ 2918 Ek 12 ve ↔ 6222 md 12 çatışması.
- Yayındaki 5188 sorusu `06f9bd3f`, E şıkkı: "Özel Güvenlik Denetleme Başbakanlığı" (Başkanlığı olmalı; çeldirici).
- 5326 konusundaki İHA ve "market, 18 yaş" soruları kökte "2026 uygulamasına göre" diyor (2027'de eskir; yanlış konu).

Kalan kapsam: analistlerin yedek yuvaları (A'da 7, B'de birkaç) yazılmadı; 5233 Yön. ve 4250'nin büyük kısmı tükendi.
Yedek dalgası önceki turlarda düşük verimliydi (22 yuva → 2 KABUL).

Tüketim: 17 ajan çağrısı (3 analist, 3 üretici + rötuş devamları, 3 gözcü, 4 kör çözücü) ≈ 2,9 milyon token; kabul
edilen soru başına ~0,12 milyon.
