# Ek — polis mevzuatı dışına genişleme: Anayasa, TCK, CMK, İdare Hukuku kanunları (24 Kas 2026)

Kullanıcı kararı (24 Kas 2026): izinli polis mevzuatında türetim tükendiği için istisna şu sırayla genişletilir:
(1) Anayasa, TCK, CMK, İdare Hukuku; (2) bankaya yeni alınan kanunlar (4207, 4250, 5199, 7258, 2920);
(3) uluslararası insan hakları belgeleri; (4) İnkılap Tarihi ve Silah Bilgisi. Bu ek yalnız (1)'i açar; `CLAUDE.md`
istisna paragrafına 24 Kas 2026 tarihiyle işlendi. Sıradaki kalemler kendi ekleriyle açılır.

Kapsam: T.C. Anayasası · 5237 TCK · 5271 CMK · İdare Hukuku dersinin bankadaki kanunları (2577, 2575, 2576, 5442,
5302, 5393, 5018). Anayasa dersine bağlı yan kanunlar (İçtüzük, 2820, 2839, 6271, 6216, 6085, 5275…) bu ekte YOKTUR.

## Bu turu öncekilerden ayıran üç şey

1. **Banka dolu, çoğu ÇIKMIŞ soru.** Anayasa 818, TCK 912, CMK 699 soru. Türetim yalnız bankada ölçülmemiş ya da az
   ölçülmüş hükümde yapılır. Çıkmış sorunun ölçtüğünü yeniden ölçen, onun cevabını veren ya da ondan cevap alan soru
   yazılmaz. Boş parti geçerli ve dürüst bir sonuçtur; tavanlar kota değildir.
2. **Madde etiketi eksik.** `mevzuat/<ad>-madde-kapsam.txt` madde başına soru sayar, ama Anayasa'da 162, TCK'da 116,
   CMK'da 109 sorunun madde etiketi yoktur. "0 soru" görünen madde kesin boş DEĞİLDİR: analist yuvayı açmadan önce
   `-mevcut-sorular.txt` içinde hükmün anahtar sözcükleriyle arar.
3. **Öğreti yasağı.** Dayanak yalnız bankadaki resmî madde metnidir. Öğreti (suç teorisi, idari işlemin unsurları,
   hizmet kusuru…), içtihat ve madde gerekçesi ne doğru şık ne açıklama dayanağı olur. Vaka sorusu serbesttir, ama
   vakanın çözümü madde lafzından tek adımda çıkmalı; öğretide tartışmalı nitelendirme (ör. olası kast / bilinçli
   taksir sınır vakası, içtima tartışmaları) soru konusu olmaz.

Kalite ölçütü (kullanıcının bağlayıcı istemi): çıkmış sorular düzeyinde; ezber değil bilgi-yorum-muhakeme; güçlü,
mantıklı, birbirine yakın çeldiriciler; açık kök; tek, kesin, tartışmasız doğru cevap; güncel metin; bankadaki hiçbir
sorunun tekrarı değil. "Sadece soru sayısını artırmaya odaklanma."

## Ortak bağlayıcı kaynaklar
- `01-uretici-brief.md`, `02-denetci-brief.md`, `03-kalite-onceligi.md`, `05-ikinci-tur.md`.
- `09-sinav-kalitesi-gozcusu.md` ve sonundaki BÜTÜN "Orkestratör kuralları" bölümleri.
- `analiz/rapor-polis-mevzuati.md` §2–§9 (kök, şık, dil, yapay zekâ izi ölçüleri), `stil-cikmis.txt`.
- Yedek dalgası dersleri (`17-ek`, `18-ek`, `rapor/durum.md`).

## Analist brifi (BAĞLAYICI — sekiz analist bu bölümü uygular)

Görev: kendi kapsamın için `analiz/rapor-<ad>.md` yaz. Soru YAZMA; yuva (hüküm + ölçülecek açı) öner.

Oku (sırayla): bu ek · `analiz/rapor-5326-kabahatler.md` (biçim ve derinlik örneği; başlık düzeni aynen izlenir) ·
`analiz/rapor-polis-mevzuati.md` §2–§9 · `mevzuat/<ad>.txt` · `mevzuat/<ad>-madde-kapsam.txt` ·
`mevzuat/<ad>-mevcut-sorular.txt` (büyük dosya; grep ile hedefli oku, başından sonuna okuma) ·
`analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt` (resmî sınav soruları; PAEM'in bu dersi nasıl sorduğu).

Raporun zorunlu bölümleri:
- **§0 Özet**: bankadaki soru sayısı, PAEM'in bu kanunu nasıl sorduğu (hangi madde kümeleri, hangi açı), dürüst yuva
  sayımı ve beklenen KABUL.
- **Metnin durumu (BAĞLAYICI)**: banka metnini mevzuat.gov.tr'deki güncel konsolide metinle karşılaştır (en azından
  yuva önerdiğin her madde için; indirip betikle karşılaştırmak tercih edilir, betik ve indirilenler scratchpad'de
  kalır). Bankada DİPNOT YOKTUR: AYM iptalleri, ertelenmiş iptaller, Danıştay iptalleri, yürürlüğü ileri tarihli
  hükümler görünmez. Bilinen takvim: CMK md 82 (18/12/2026), md 134 (25/2/2027), md 226 (16/4/2027). Son üç yılda
  değişen, iptal edilen ya da yürürlüğü bekleyen her hükmü listele; şüpheli olan hükümde yuva AÇMA.
- **§2 Bankada ölçülenler**: yuva açmayı düşündüğün her madde için bankadaki soruların ölçtüğü açıyı yaz (yeniden
  sorulmaz). Madde etiketsiz sorular için anahtar sözcükle ara.
- **§3 Değer tablosu**: yalnız aday maddeler (sorusuz ya da 1–2 sorulu ve sınav değeri taşıyan). Değer Y/O/D; açı
  işaretleri 5326 raporundaki gibi. PAEM ölçeği: kolluk amirinin bilmesi gereken hüküm yüksek değerlidir; teşkilat
  ayrıntısı, para tutarı, geçici madde, yürürlük maddesi, nadir suç tipi düşük değerlidir ve yuva açılmaz.
- **§6 Kaçınılacaklar (BAĞLAYICI)**: öğretiye kayan, tartışmalı, eskimeye açık, sağduyuyla çözülen, iki seçenekli
  hükümler; bankada dolu madde kümeleri.
- **§7 Parti önerisi**: parti adı (`<ad>-p1`, …), her parti için yuva listesi (madde/fıkra + açı + neden boş + önerilen
  çeldirici kaynağı), tavan. Parti başına en çok 6 yuva. Yuva satırında CEVABI YAZMA (sınav gözcüsü kirlenir); hükmün
  yerini ve açısını yaz.
- **§8 Kanuna özgü kurallar** (üretici) ve **gözcü kontrol listesi**.
- **Şüpheli metin noktaları**: banka metninde bulduğun kusurlar (soru konusu olmaz; kullanıcıya bildirilir).

Kurallar: veritabanına YAZMA; depoda yalnız kendi rapor dosyanı oluştur. Ara dosyalar scratchpad'e. Emin olmadığın
hükmü "şüpheli" yaz, yuva açma. Yuva sayısını şişirme: on iyi yuva otuz zayıf yuvadan değerlidir. Rapor Türkçe.

## Partiler (24 Kas 2026; sekiz analist raporundan)

Yuva listesi, tavan, kanuna özgü kurallar ve gözcü kontrol listesi ilgili raporun §6–§8'indedir ve BAĞLAYICIDIR; burada
yinelenmez (yuva satırında cevap yazılmaz kuralı). Toplam 22 parti, yaklaşık 110 yuva; analistlerin beklediği KABUL 55–75.

| Dalga | Rapor | Partiler (yuva) |
|---|---|---|
| 1 | `analiz/rapor-cmk-1-171.md` | `5271a-p1` (5), `5271a-p2` (5), `5271a-p3` (4) |
| 1 | `analiz/rapor-cmk-172-sonrasi.md` | `5271b-p1` (6), `5271b-p2` (5), `5271b-p3` (5) |
| 1 | `analiz/rapor-mulki-mahalli-idare.md` | `5442-p1` (6), `5442-p2` (4) |
| 2 | `analiz/rapor-tck-genel.md` | `5237g-p1` (4), `5237g-p2` (5), `5237g-p3` (6) |
| 2 | `analiz/rapor-tck-ozel.md` | `5237o-p1` (6), `5237o-p2` (5), `5237o-p3` (5), `5237o-p4` (5), `5237o-p5` (5) |
| 3 | `analiz/rapor-anayasa.md` | `anayasa-p1` (3), `anayasa-p2` (3) |
| 3 | `analiz/rapor-idari-yargi.md` | `2577-p1` (6), `2577-p2` (5), `2576-p1` (1); `2575` boş |
| 3 | `analiz/rapor-mulki-mahalli-idare.md` | `5302-p1` (2), `5393-p1` (5) |
| 3 | `analiz/rapor-5018.md` | `5018-p1` (5) |

Dalga 1 önce yürür: hat polis mevzuatı dışında ilk kez çalışıyor; dersleri sonraki dalgalara taşınır.

### Orkestratör kararları
- **2577 md 28/1 son cümle (7588) yuvası AÇILMAZ.** Aynı fıkraya eklenen benzer cümleler AYM'ce iki kez iptal edildi;
  eskimeye açık hüküm. Kullanıcı açıkça isterse açılır. `2577-p2` beş yuvayla yürür.
- **CMK 236/5–6:** kök TCK madde numarası anmaz; mağdur grubu suçun ADIYLA tanımlanır. Ad kanun lafzından tek anlamlı
  çıkmıyorsa yuva boş kalır.
- **Vaka oranı:** TCK özel hükümlerde parti başına en çok iki vaka (bankanın o dersteki oranı); öbür partilerde genel ölçü.
- **Çakışma tabanı genişledi:** `mevzuat/idare-hukuku-mevcut-sorular.txt` (İdare Hukuku'nun 446 maddesiz sorusu) idare
  partilerinde zorunlu okumadır. Bütün partilerde üretimden sonra `doc39-benzer-ara` bütün bankaya karşı çalışır.
- **Kök biçimi:** "T.C. Anayasası'na göre", "5237 sayılı TCK'ya göre", "5271 sayılı CMK'ya göre", "2577 sayılı İYUK'a
  göre", "5442 sayılı Kanun'a göre" (5302, 5393, 5018, 2576 aynı kalıp). Etiket: "Mevzuat türetimi — <kısa ad> md <no>".
- **Bu turun özel tuzağı (dipnotsuz banka):** her raporun "Metnin durumu" bölümündeki iptal, ertelenmiş iptal ve yeni
  değişiklik listesi üretici ve gözcü istemlerinin her birinde anılır. İptal edilmiş, ertelenmiş ya da analistin "şüpheli"
  dediği hükme dayanan soru, şık ya da açıklama yazılmaz. Değişen hükmün ESKİ lafzı çeldirici olmaz (resmî sayfa eski
  metni vermiyor; doğrulanamaz).

## Sonuç

### Dalga 1 — CMK + 5442 (24 Kas 2026)
40 yuva → 35 aday → birinci tur 12 KABUL / 18 REVIZYON / 5 RED → ikinci tur **18 KABUL** (in_review), 17 düştü
(4'ünü üretici revizyonda kestirmesiz kuramayıp çıkardı). Yuva başına verim %45.

| Parti | KABUL (madde) | Düşen |
|---|---|---|
| `5271a-p1` | 01 (91/4), 03 (129/2–3) | 02 (117/3: kök gerekçeyi yazınca istisna mantıkla çıktı), 04 (128/A/4: tek eksenli kurulamadı); yuva 131 boş (iki doğru) |
| `5271a-p2` | 01 (76/2–3), 03 (52/2) | 02 (159: varsayılan merci), 04 (48: iki seçenekli hüküm + savunulabilir ikinci doğru); yuva 139/4 boş (bankada basılı) |
| `5271a-p3` | 02 (156/1-a), 03 (154/2) | 01 (161/5: bankada aynı cümlenin öbür yarısı + PVSK Ek 9 ve 298 md 174 komşuları), 04 (169/7: meslekî sağduyu) |
| `5271b-p1` | 04 (253/19), 05 (253/7) | 01 (174/1-e: yaş eşiği 5395 bankasında, iade varsayılanı kırılamadı), 02 (253/3: yayındaki #462 ile çatışan çeldirici), 03 (253/3 son cümle: iki seçenekli istisna), 06 (172/3: salt süre, kolluk bağı zayıf) |
| `5271b-p2` | 01 (231/14), 02 (231/10, taksirli suç vakası), 03 (231/7), 04 (250/4) | 05 (250/9: mahkeme içi usul, varsayılan cevap) |
| `5271b-p3` | 02 (236/7–8), 03 (332/2) | 01 (Ek 1: iki konum için metinde yeterli gerçek değer yok); yuva 236/5–6 boş (suç adıyla tanımlanamadı), 331/4 boş (bankada md 39 etiketiyle ölçülmüş) |
| `5442-p1` | 02 (11/D komuta), 04 (32/D) | 01 (11/D çap–süre: sağduyu), 03 (11/H: p2-01 ile iki yönlü sızıntı), 05 (32/E: 31/B ikinci doğru + sağduyu), 06 (md 23: kurum içi işleyiş) |
| `5442-p2` | 01 (11/I), 02 (11/J dördüncü bent) | 03 (md 59: kurum içi işleyiş); yuva Ek 1 boş (varsayılan merci) |

Bankadaki id'ler: CMK `d47a0d5e` (91), `5696f9ce` (129), `90c6eecd` (76), `0f0398e5` (52), `7f6a8fa6` (156), `7ccabc87` (154),
`a377b3ee` ve `dc729f3d` (253), `9ce1fde0`, `81059db1`, `7920a832` (231), `1c8bcdf8` (250), `a5e75f1e` (236), `a1e4d18b` (332);
5442 `54502d1a`, `5de6cb8d`, `a1e8ef55` (11), `b0637fca` (32).

Yayın kararı için notlar: `b0637fca` (32/D) lafzen jandarmayı da kapsar; 2803 md 25 karşısında uygulanırlık doğrulanamadı
(kök "5442 sayılı Kanun'a göre" ile kilitli). `7ccabc87` (154/2) ve `7920a832` (231/7) alt sınırda ONAY aldı.
`a1e8ef55`/`5de6cb8d` (11/J, 11/I) hakkında AYM kararı bulunmadı, kesin doğrulanamadı. 5442-p1-02/-01 konusu, yayındaki 2935
sayılı Kanun sorusuyla (`5c492262`) ve 5442 11/I sorusu 32/D sorusuyla art arda sunulmamalı.

Yeniden açılabilecek yuvalar: 253/3 (hakaret; #462 düzeltildikten sonra, kilidi ipucu vermeyen kökle), 174/1-e ve Ek 1
(kolluk açısından değerli, bu turda kestirmesiz kurulamadı).

### Dalga 2 — TCK (24 Kas 2026; YALIN denetim)
41 yuva → 32 aday → **19 KABUL** (in_review), 13 RED. Dalga 1 dersleri üreticide işledi: 9 yuva üretimde bırakıldı.

Denetim kullanıcı kararıyla yalın yürütüldü (tüketim: dalga 1 soru başına ~0,5 milyon token tuttu): tek tur; bir birleşik
gözcü (mevzuat + kalite + dil; ONAY / ROTUS / RED) ve bir taze kör çözücü. Sınav kalitesi kararı betikle verildi: gözcü
geçirmiş olsa da kör çözücü salt şık + sağduyuyla doğru şıkka %40 ve üstü güvenle gittiyse RED. Dört bağımsız rol ve
ikinci tur YOKTUR; bu sorular dalga 1'e göre daha az gözden geçti, yayın incelemesinde bu bilinmelidir.
Kayıt: `denetim/tur19-d2-gozcu.json`, `denetim/kor-tur19-d2.json`, `denetim/5237[go]-p*-karar.json`.

| Parti | KABUL (madde: bankadaki id) | RED |
|---|---|---|
| `5237g-p1` | 03 (12/2: `3eaa6d13`, rötuş), 04 (14: `2fb9ef03`) | 01 (md 10: bankadaki sorunun aynası), 02 (11/2: süre başlangıcı ezberi) |
| `5237g-p2` | 01 (31/4: `8d1da63f`), 02 (31/3: `f915a217`) | 03 (35/2: salt aralık); yuva 32/2 ve 57/2 boş |
| `5237g-p3` | 02 (67/4: `92919381`) | 01 (51/1-a), 03 (68/1): salt süre; 04 (68/5: kök cevabı çağırıyor); 05 (75/6: kör çözücü varsayılan sonuçla buldu, bilgiyle çözümü anahtardan ayrıştı); yuva 73/7 boş |
| `5237o-p1` | 01 (256: `3f9af622`), 02 (278–279: `b5bca2e4`, rötuş), 03 (266: `f9df3ae2`), 04 (295: `514eead2`), 05 (285/5: `e5647886`) | yuva 258/2 boş |
| `5237o-p2` | 01 (268: `aae5d840`) | 02 (283/3), 03 (265/3–4): kör çözücü dar çiftte sağduyuyla buldu; yuva 292–294 ve 264 boş |
| `5237o-p3` | 04 (110: `f5816764`) | 01 (166: kök yankısı, kör çözücü buldu), 02 (152/1-g: bent ezberi), 03 (146: sağduyu); yuva 139 boş |
| `5237o-p4` | 01 (223/5: `ead9ca86`), 02 (170/1: `9a9bb401`), 03 (233/4: `9b355697`, rötuş), 04 (155/3: `ea1c9cdc`) | yuva 158/4 boş |
| `5237o-p5` | 01 (228: `4c505cad`), 02 (229: `3e84ea8b`), 04 (294/6: `0ee801cf`) | 03 (234/2: kör çözücü sağduyuyla buldu); yuva 203 boş |

Yayın kararı için notlar: `8d1da63f` (31/4) üç aylık fıkra; resmî metinde AYM şerhi yok, derdest dava doğrulanamadı.
`9b355697` (233/4) fıkradaki "ve" bağlacının iki okumasında da tek cevaplı kuruldu. `b5bca2e4` iki maddeye dayanır
(278/1, 279/1); madde etiketi 278. `0ee801cf` (294/6) reddedilen 283/3 sorusuyla aynı şık ızgarasını taşıyordu; o soru girmedi.

Yeniden açılabilecek yuvalar: 146 (vaka kurgusuyla), 166↔165, 283/3, 75/6 son cümle (anahtar ayrıca doğrulanarak).
Bankada md 8–10 kümesinde "yeniden yargılanır" cevabı en az dört soruda yineleniyor; bu kümede yuva açılmaz.

### Dalga 3 — Anayasa, idari yargı, 5302, 5393 (24–25 Kas 2026; YALIN denetim)
25 yuva → 14 aday → **6 KABUL** (in_review), 8 RED. Üç üretici (kanun başına bir ajan), tek birleşik gözcü, tek kör
çözücü; karar kuralı dalga 2 ile aynı. 5018 YAZILMADI (analist: PAEM sormuyor, "parti yazılmasa banka bir şey kaybetmez").
Kayıt: `denetim/tur19-d3-gozcu.json`, `denetim/kor-tur19-d3.json`, `denetim/<parti>-karar.json`.

| Parti | KABUL (madde: bankadaki id) | RED / boş |
|---|---|---|
| `anayasa-p1` | — | 01 (md 23: bankanın bileşimi, `8deac0d9` ve `15b9f2d1`), 02 (md 39: gözcü ONAY, kör çözücü salt şıkla %45 buldu); yuva 19/2 boş |
| `anayasa-p2` | 01 (md 28 son fıkra: `d6598313`, rötuş) | 02 (md 28 zapt: varsayılan cevap, tek farklı üslup); yuva 83/2 boş |
| `2577-p1` | 01 (md 12: `97ae4372`), 02 (md 13: `9ada802e`), 03 (md 7/4: `d6d62627`), 04 (md 15/5: `0f76b2ea`) | 05 (18/3: mahkeme içi usul); yuva 7/3 boş |
| `2577-p2` | — | 01 (45/4: kanun yolu ayrıntısı, kör çözücü %50); yuva 28/4 (bankada basılı), 45/5, 49/1-a, 20/A boş; 28/1 açılmadı |
| `2576-p1` | — | 01 (7/1: olumsuz çıkarım, dört aylık hüküm, liste ezberi) |
| `5393-p1` | 02 (md 57/4: `7ae6efa0`) | 01 (51/2: gözcü ONAY, kör çözücü ikiz kalıpla %40 buldu), 03 (md 81: kurum içi işleyiş); yuva 45/1, 75/c boş |
| `5302-p1` | — | iki yuva da boş (varsayılan merci; 5393 md 29 aynası bankada basılı) |

Yayın notları: `7ae6efa0` (5393 md 57/4) KHK 674 kökenli hüküm; AYM denetimi ayrıca doğrulanamadı. `97ae4372` (2577 md 12)
kökü maddenin "icra sebebiyle doğan zarar" kolunu dışlamıyor; ikinci doğru yok, açıklama ayırıyor. `0f76b2ea` (15/5) alt sınırda.

Yeniden açılabilecek: Anayasa md 39 (şık takımı "kamu yararı" tek şıkta kalmayacak biçimde), 5393 md 51/2 (ikiz kalıp kırılarak).

### Tur 19 toplamı
106 yuva (5018 hariç) → 81 aday → **43 KABUL in_review**: CMK 14, TCK 19, 5442 4, 2577 4, Anayasa 1, 5393 1.
Dalga 1 dört rol + iki tur; dalga 2 ve 3 yalın denetim. İzinli kapsamda kalan: 5018 (5 yuva, düşük değer), 2575 (boş).
Açık iş: analist ve gözcülerin bildirdiği banka/metin kusurlarının derlenmesi (her raporun "Şüpheli metin noktaları").
