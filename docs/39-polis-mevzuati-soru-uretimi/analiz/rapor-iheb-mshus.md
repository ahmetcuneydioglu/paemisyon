# İnsan Hakları Evrensel Beyannamesi (İHEB) ve Medeni ve Siyasi Haklara İlişkin Uluslararası Sözleşme (MSHUS): sınav ve kaynak analizi

Doc 39, tur 21, grup D, 3 Ara 2026. Analist raporu; soru yazılmadı, yuva önerildi. Kaynaklar:
- `mevzuat/iheb.txt` (31 başlık: Başlangıç + md 1–30) ve `mevzuat/mshus.txt` (54 başlık: Başlangıç + md 1–53);
- `iheb-mevcut-sorular.txt` (0), `iheb-diger-konu-sorulari.txt` (25), `iheb-cakisma-sorulari.txt` (0), `iheb-notlar.txt` (her satır aynı künye; maddeye özgü not YOK);
- `mshus-mevcut-sorular.txt` (0), `mshus-diger-konu-sorulari.txt` (13), `mshus-cakisma-sorulari.txt` (0), `mshus-notlar.txt` (her satır aynı künye + "üç beyan ve 27. maddeye bir çekince"; maddeye özgü not YOK);
- **asıl komşu banka** `ih-ders-sorulari.txt` (591 soru; blok ayrıştırıcıyla anahtar sözcük araması: scratchpad `analist-d/ara.py`);
- ayna taban: `anayasa-mevcut-sorular.txt` (md 15, 33, 34, 38 grep ile);
- `analiz/resmi-polis-mevzuati.txt`, `resmi-idare-personel.txt`, `stil-cikmis.txt`: "Evrensel Beyanname", "Medeni ve Siyas", "Kişisel ve Siyasal" **0 isabet** (resmî sınav korpusunda bu iki belge hiç yok).

Özgün metinler: İHEB İngilizce resmî metni un.org'dan indirildi (`analist-d/udhr.txt`). MSHUS için ohchr.org Cloudflare/403 verdi; BM Antlaşmalar Serisi'nin onaylı nüshası (treaties.un.org, Ch_IV_04.pdf, beş dilli taranmış PDF) indirildi, İngilizce sayfalar (s. 5–22) macOS Vision ile OCR'lendi (`analist-d/iccpr-ocr.txt`). Banka metniyle karşılaştırma madde madde, gözle yapıldı (OCR gürültüsü nedeniyle betikle sözcük karşılaştırması yapılmadı). Kök, şık, dil ve YZ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

## 0. Özet tablo

| Belge | Resmî doğrudan soru | Bankada (konu) | Diğer konu: ilgili / sınır / ilgisiz | `ih-ders` içinde belgeyi anan | Asıl ayna taban |
|---|---|---|---|---|---|
| İHEB | 0 | 0 | 25'in 1'i madde içeriği (md 1 metni; Genel Kültür), 24'ü tarih/organ/bağlayıcılık | 26 soru: hepsi tarih, kabul eden/hazırlayan organ, bağlayıcılık, "Başlangıç ve 30 madde", "tüm hak kategorileri"; **madde içeriğini ölçen 0** | MSHUS (aynı haklar), AİHS soruları (yalnız kurum/tarih) |
| MSHUS | 0 | 0 | 13'ün tamamı öğreti (kuşaklar, ikiz sözleşmeler, sözleşme dışı koruma) | ≈14 soru: ikiz sözleşmeler [91], hak kataloğu [181] [347], Komite'yi kuran belge [345], **Komite: 18 üye, 4 yıl, seçen organ, kişisel sıfat [346]**, Türkiye taraf mı [121]; **madde içeriğini ölçen 0** | AİHS: askıya alınamayanlar [118], zorla çalıştırma istisnaları [525], adil yargılanma/tercüman [533], özgürlük kısıtlama hâlleri [545]; Anayasa md 15 (çok soru), 33, 34 |

**İHEB**
- **PAEM ve banka bu belgeyi yalnız tarih ve kurum olarak soruyor.** 26 sorunun hiçbiri bir maddenin içeriğini ölçmüyor (tek istisna md 1 metninin hangi belgeye ait olduğu). Madde içeriği bankada boştur; ama içeriğin çoğu MSHUS'ta daha ayrıntılı tekrarlanır (ayna). Yuva yalnız İHEB'e özgü hükümde açılır: iltica ve istisnası (md 14), sınırlama amaçları (md 29/2).
- **Kolluk bağı zayıf-orta.** Bildirge bağlayıcı değildir; PAEM İnsan Hakları bloğu (10 soru) bu belgeyi madde düzeyinde hiç sormadı. Değer, belgeler arası ayırt etmede (İHEB ↔ MSHUS ↔ AİHS).
- **Dürüst sayım: 2 yuva + 1 isteğe bağlı** (`iheb-p1`). **Beklenen KABUL 1–2.** Parti boş da kalabilir.
- **Metin.** 1949 resmî çevirisi (RG 27/5/1949). İngilizce özgünle karşılaştırmada iki eksik (Başlangıç'ın dördüncü paragrafı, md 16/1'in ikinci cümlesi) ve iki anlam kayması (md 13/1, md 21/2) bulundu. Bu dört noktada yuva yok.

**MSHUS**
- **Banka MSHUS'un madde içeriğine hiç dokunmamış**; yalnız hak kataloğu ([181], [347]) ve Komite'nin yapısı ([346]) ölçülmüş. Kolluğa değen ve belgeye özgü (AİHS'te ve Anayasa'da aynı biçimde olmayan) hükümler boştur:
  - olağanüstü hâlde askıya alınamayan haklar listesindeki fark (4/2: md 11, 16, 18 AİHS'te yok; Anayasa 15/2'deki masumiyet MSHUS listesinde yok);
  - askıya almanın bildirim yolu (4/3);
  - özgürlüğünden yoksun bırakılanlara davranış (md 10; AİHS'te karşılığı yok);
  - yabancının sınır dışı edilmesinde usul güvenceleri ve ulusal güvenlik istisnasının kapsamı (md 13);
  - kendi aleyhine tanıklığa ve itirafa zorlanmama (14/3-g; AİHS'te lafzen yok);
  - dernek hakkında silahlı kuvvetler ve polis kaydı (22/2; AİHS 11/2'den farkı);
  - rıza dışı tıbbi deney yasağı (md 7), lehe ceza kuralı (15/1; İHEB 11/2 ve AİHS 7'de yok), nefret savunusunun yasaklanması (20/2).
- **PAEM'in bakışı (kestirim).** Resmî korpusta MSHUS yok; banka öğreti ağırlıklı. PAEM İnsan Hakları sorusu çoğunlukla "hangi belge / hangi organ / hangi hak" düzeyindedir. Madde düzeyinde bir soru ancak kolluk işlemine değen hükümde ve belgeler arası farkla değer kazanır.
- **Dürüst sayım: 10 yuva** (p1 5, p2 5; p2 #5 isteğe bağlı). **Beklenen KABUL 4–6.**
- **Metin.** 2003 resmî çevirisi (RG 21/7/2003). Değişiklik yok (Sözleşme metni 1966'dan beri aynı; ek protokoller bankada yok). Çeviri farkları: 4/1 ("strictly", "solely" düşmüş), 9/2–9/4 (arrest/detention → tutuklama/gözaltı karışıklığı), 14/1 son cümle (matrimonial disputes **or** guardianship → "çocukların vesayetine ilişkin evlilikle ilgili uyuşmazlıklar"), md 38 ("open committee" düşmüş), 40/4 ("general comments" → "görüşler"). Bu hükümlerde yuva yok ya da kök çeviri farkından etkilenmeyecek biçimde kilitlenir (§6).

## Metnin durumu (BAĞLAYICI)

mevzuat.gov.tr bu belgeler için geçerli kaynak değildir (21-ek). Karşılaştırma resmî İngilizce özgünle yapıldı. İki belgede de yürürlükte değişiklik, iptal ya da yürürlüğü bekleyen hüküm yoktur: İHEB bir Genel Kurul bildirisidir; MSHUS'un 51. madde değişiklik usulü hiç işletilmedi. "Son üç yılda değişen hüküm" listesi **boştur**. Risk ilk hâl değil **çeviri**dir.

### İHEB (RG 27/5/1949 çevirisi ↔ A/RES/217 A (III) İngilizce)

| Yer | Banka (resmî çeviri) | İngilizce özgün | Etki |
|---|---|---|---|
| Başlangıç | 6 "-mesine/-masına" paragrafı | 7 "Whereas" paragrafı; **4.'sü ("Whereas it is essential to promote the development of friendly relations between nations") çeviride yok** | Başlangıç soru konusu olmaz |
| md 16/1 | yalnız birinci cümle | ikinci cümle: "They are entitled to equal rights as to marriage, during marriage and at its dissolution." **çeviride yok** | 16/1'de yuva yok; "eşlerin eşit hakları" İHEB'e dayandırılmaz (MSHUS 23/4'te var) |
| md 13/1 | "her hangi bir Devletin arazisi dâhilinde" | "within the borders of **each** state" (kişinin bulunduğu devlet) | anlam genişlemiş; yuva yok |
| md 21/2 | "kamu **hizmetlerinden** eşitlikte **faydalanmak**" | "equal **access to public service**" (kamu hizmetine girme) | anlam kaymış; yuva yok (MSHUS 25/c doğru çevrilmiş) |
| md 14/2 | "âdi bir cürme … gerçekten müstenit kovuşturmalar" | "prosecutions genuinely arising from **non-political** crimes" | "âdi" = siyasi olmayan; anlam doğru. Kök/şık bugünkü dille "siyasi nitelik taşımayan (adi) suç" yazar |
| md 26/2 | "hoşgörürlük" | "tolerance" | dizgi hatası (RG'de de öyle olabilir; doğrulanamadı) |
| Diğer | 1949 dili (cemiyet, muslihane, nasafet, derpiş, tekmil) | — | Anlam farkı yok; kök ve şık bugünkü terimle yazılır |

- Başlangıç ve 16/1 eksiklerinin RG nüshasının kendisinde mi, aktarımda mı doğduğu **doğrulanamadı** (`iheb-notlar.txt` "yazım, basıldığı gibi korunmuştur" diyor; RG görüntüsü bu klasörde yok).

### MSHUS (RG 21/7/2003 çevirisi ↔ UNTS 999, Ch. IV-4 onaylı İngilizce nüsha)

| Yer | Banka (resmî çeviri) | İngilizce özgün | Etki |
|---|---|---|---|
| 4/1 | "durumun gerektirdiği ölçüde"; "ırk, renk, … toplumsal kökene dayalı bir ayrımcılık içermemesi" | "to the extent **strictly** required"; "discrimination **solely** on the ground of …" | 4/1 yedekte; açılırsa "yalnız/sırf" ve "kesinlikle" şıkka girmez |
| 9/2 | "**Tutuklanan** herkese, **tutuklandığı anda**, tutuklanma nedenleri ve … iddialar **derhal** bildirilecektir." | "Anyone who is **arrested** shall be informed, **at the time of arrest**, of the reasons … and shall be **promptly** informed of any charges" | arrest = yakalama; iki ayrı zaman tek "derhal"a inmiş. **9/2 yuva olmaz** |
| 9/3 ikinci cümle | "Yargılanmayı bekleyen kişilerin **gözaltında** tutulmaları genel kural olmayacaktır" | "detained in custody" (tutukluluk) | Türk hukukundaki gözaltı ile karışır. **Yuva olmaz** |
| 9/4 | "**tutuklamanın** yasallığı … **yakalamanın** yasal olmaması halinde" | "lawfulness of his **detention** … if the **detention** is not lawful" | aynı terim iki farklı sözcükle; yuva olmaz |
| 14/1 son cümle | "duruşmalar çocukların vesayetine ilişkin evlilikle ilgili uyuşmazlıklar hakkında olmadıkça" | "the proceedings concern matrimonial disputes **or** the guardianship of children" | iki ayrı istisna tek istisnaya inmiş; 14/1 aleniyet istisnası yuva olmaz |
| md 38 | "Komite önünde and içer" | "solemn declaration **in open committee**" | düşük değer; yuva yok |
| 40/4 | "uygun göreceği görüşleri" | "such **general comments** as it may consider appropriate" | Komite içtihadı/genel yorum zaten yasak |
| Başlangıç | "İnsan Hakları Evrensel **Bildirisi**", "BM **Şartı**", md 1/3 "BM **Yasası**" | — | Kökte belge adları bugünkü yerleşik adla yazılır (İHEB, BM Andlaşması) |

- 4/2, 6, 7, 8, 10, 11, 13, 14/2–14/7, 15, 16, 18, 19, 20, 21, 22, 24, 25, 26, 28–35, 39–42 çeviri özgünle anlamca örtüşüyor (OCR üzerinden gözle; yuva maddelerinin hepsi satır satır okundu).
- **Türkiye'nin çekince ve beyanları** (`mshus-notlar.txt`: üç beyan, md 27'ye çekince) metinde yok; soru konusu olmaz (21-ek tuzak 3). md 27 bütünüyle dışarıda.
- **Seçmeli Protokoller** (bireysel başvuru, ölüm cezasının kaldırılması) bankada yok; ölçülmez. MSHUS'ta bireysel başvuru **yoktur**; "Komite'ye bireysel başvuru" ifadesi şıkta doğru gibi kullanılamaz.

## §1 Resmî sorular

Resmî korpusta (PAEM, Misyon, İçişleri, GYS; `resmi-*.txt`, `stil-cikmis.txt`) İHEB ve MSHUS adıyla geçen soru **yok**. Kalite ölçütü, AİHS ve Anayasa resmî sorularının kalıbıdır (`rapor-polis-mevzuati.md` §2–§7; `rapor-anayasa.md`).

## §2 Komşu bankada ölçülenler (yeniden sorulmaz)

| Küme | Banka soruları | Ölçülen açı | Bu turda etkisi |
|---|---|---|---|
| İHEB tarihi ve organları | [89] [178] [179] [229] [233] [334]–[339] [377] [378] [504] [579]; GK md 1 metni | kabul tarihi/organı, hazırlayan organ, bağlayıcılık, ikiz sözleşmelerle bağlayıcılık, Türkiye'de yayım yılı, "Başlangıç ve 30 madde", tüm hak kategorileri | **tükenmiş**; tarih, organ, madde sayısı sorulmaz (zaten öğreti/tarih yasağı) |
| İHEB ↔ AİHS | [17] [22] [24] [126] | AİHS'in temel belgesi, yargısal mekanizma farkı | tükenmiş |
| MSHUS hak kataloğu | [181] (sosyal güvenlik yok), [347] (eğitim yok; **"borç nedeniyle hapis yasağı" doğru öğe olarak şıkta**) | "hangisi MSHUS'ta yer almaz" | **katalog sorusu yazılmaz**; md 11'in varlığı bilinir kabul edilir |
| MSHUS Komitesi | [345] (kuran belge), [346] (18 üye, 4 yıl, seçen organ — Genel Kurul yanlış, kişisel sıfat; "yılda üç toplantı" metin dışı) | md 28, 29, 30/4, 32 | **md 28–32 tükenmiş**; Komite üye sayısı, süre, seçim yeri yuva olmaz |
| İkiz sözleşmeler, Türkiye taraf mı | [91] [121] [233] | öğreti/onay | yasak |
| AİHS askıya alınamayanlar | [118] (işkence, kanunsuz ceza olmaz; **zorla çalıştırma askıya alınabilir**) | AİHS 15/2 | MSHUS 4/2'de "zorla çalıştırma" şıkkı yazılmaz (bankadan cevap alır; ayrıca MSHUS'ta da 8/3 askıya alınabilir: ikinci doğru) |
| AİHS zorla çalıştırma istisnaları | [525] | AİHS 4/3 | MSHUS 8/3(c) **ayna; yuva yok** |
| AİHS adil yargılanma güvenceleri | [533] (tercüman parasız), [503] (unsurlar) | AİHS 6/3 | MSHUS 14/3 (a,b,d,e,f) **ayna; yuva yok**; yalnız 14/3(g) ve (c) belgeye özgü |
| AİHS özgürlük kısıtlama hâlleri | [545] | AİHS 5/1 | MSHUS 9/1 ayna; yuva yok |
| AİHS ölüm cezası protokolleri | [30] [31] | Protokol 6, 13 | MSHUS 6'da protokol bilgisi kullanılmaz |
| Anayasa md 15 | `anayasa-mevcut-sorular` çok soru (ör. satır 1351, 2981, 6023) | çekirdek haklar | MSHUS 4/2 sorusu Anayasa listesini tekrarlamaz; **fark** (masumiyet Anayasa 15/2'de var, MSHUS 4/2'de yok) çeldirici olarak kullanılır |
| Anayasa md 33, 34 | satır 3106 (E: silahlı kuvvetler, kolluk ve memurlara sınırlama), 1529, 3138 (toplantı sınırlama sebepleri) | dernek/toplantı | MSHUS 22/2 yuvası yalnız MSHUS'a özgü farkla kurulur (§7); MSHUS 21 sınırlama sebepleri **yuva olmaz** |

Aranıp 0 isabet verenler (boş küme): "aynı fiil / yeniden yargılanma", "temyiz / daha yüksek yargı", "hafif ceza / lehe", "tıbbi / bilimsel deney", "itiraf / aleyhine tanıklık", "sınır dışı" (madde içeriği olarak), "polis teşkilatı" (MSHUS bağlamında), "Genel Sekreter aracılığıyla bildirim", "zorla kaybetme".

## §3 Değer tablosu (yalnız aday maddeler)

Değer: Y yüksek (kolluk işlemi, özgürlükten yoksunluk, olağanüstü hâl, yabancı, ceza muhakemesi), O orta, D düşük (yuva yok).

### İHEB

| Madde | Hüküm | Değer | Bankada | Not |
|---|---|---|---|---|
| 14/1–2 | iltica hakkı ve ileri sürülemeyeceği hâller | O–Y | yok | İHEB'e özgü (MSHUS'ta iltica hakkı yok); kolluk: yabancılar |
| 29/2 | hak ve hürriyetlere sınırlamanın amaçları | O | yok | sınırlama amaçlarında "ulusal güvenlik" yok, "genel refah" var: ayırt edici |
| 15/2 | vatandaşlıktan ve vatandaşlığı değiştirme hakkından keyfî yoksun bırakma yasağı | O | yok | MSHUS'ta yalnız çocuğun vatandaşlık kazanma hakkı (24/3) |
| 26/1 | eğitimin parasız ve mecburi olduğu kademe, yüksek öğretim | D–O | kategori olarak var | "ilk" ↔ "temel" iki okumalı (§6); yedek |
| 21/3 | seçimlerin nitelikleri | D | yok | MSHUS 25/b aynası |
| 9, 10, 11, 12, 13, 17, 19, 20 | — | D | — | MSHUS'ta daha ayrıntılı ayna; sağduyu |
| 16/1, 21/2, 13/1, Başlangıç | — | — | — | çeviri sorunu; yuva yok |

### MSHUS

| Madde | Hüküm | Değer | Bankada | Not |
|---|---|---|---|---|
| 4/2 | yükümlülüklerden ayrılınamayan maddeler (6, 7, 8/1–2, 11, 15, 16, 18) | Y | AİHS [118], Anayasa 15 | fark ölçülür |
| 4/3 | askıya almanın bildirimi: yol, muhatap, zaman | Y | yok | AİHS 15/3'ten farklı merci |
| 4/1 | şartlar ve ayrımcılık yasağı nedenleri | O | yok | çeviri ("sırf") → yedek |
| 6/5 | ölüm cezası: yaş ve gebelik | O | yok | Türkiye'de ölüm cezası yok; yalnız yedek / küme önermesi |
| md 7 | rıza dışı tıbbi/bilimsel deney | Y | yok | AİHS 3'te yok |
| md 10 | özgürlüğünden yoksun bırakılanlara davranış; sanık–hükümlü, küçük–yetişkin ayrımı; cezaevinin amacı | Y | yok | AİHS'te karşılığı yok; nezarethane/tutukevi |
| md 13 | yasal olarak bulunan yabancının sınır dışı edilmesi | Y | yok | ulusal güvenlik istisnasının kapsamı muhakeme ister |
| 14/3(g) | kendi aleyhine tanıklığa/itirafa zorlanmama | Y | yok | AİHS 6'da lafzen yok |
| 14/6 | adli hata tazminatı ve kusur istisnası | O | yok | yedek |
| 15/1 son cümle | sonradan öngörülen hafif ceza | O–Y | yok | İHEB 11/2 ve AİHS 7'de yok |
| 18/3 | din/inancı açıklama özgürlüğüne kısıtlama amaçları | O | yok | "ulusal güvenlik" yok; İHEB 29/2 ile aynı cevap: yedek |
| 20/2 | ulusal, ırksal, dinsel nefretin savunusunun yasaklanması | O | yok | TCK 216 ile karıştırılır (çeldirici) |
| 22/2 son cümle | dernek hakkında silahlı kuvvetler ve polis kaydı | Y | Anayasa 33 (dolaylı) | AİHS 11/2 ↔ MSHUS 21/22 farkı |
| 41/1 | devletler arası başvurunun kabul şartı (karşılıklı bildirim) | O–D | yok | 21-ek'in andığı "devletler arası başvuru şartı" farkı; isteğe bağlı |
| 40/1 | rapor yükümlülüğü zamanı | D–O | İşkence Komitesi raporu [184] | yedek; E grubu ile temas |
| 9 | özgürlük ve güvenlik | — | AİHS [545] | çeviri sorunu + ayna: yuva yok |
| 28–39, 42–53 | Komite yapısı, uzlaştırma, imza, yürürlük, diller | D | [346] kısmen | yuva yok |

## §5 Ayırt etme malzemesi (çeldirici kaynakları; metinden)

- **Askıya alınamayanlar.** MSHUS 4/2: yaşam (6), işkence + rıza dışı deney (7), kölelik ve kulluk (8/1–2), sözleşme borcu nedeniyle hapis (11), kanunsuz suç ve ceza (15), kişi olarak tanınma (16), düşünce-vicdan-din (18). AİHS 15/2 (bankada): yaşam (hukuka uygun savaş fiilleri hariç), 3, 4/1, 7. Anayasa 15/2 (bankada): yaşam, maddi-manevi bütünlük, din-vicdan-düşünce açıklamaya zorlanmama, suç ve cezaların geriye yürümemesi, **suçluluğu mahkeme kararıyla saptanıncaya kadar suçlu sayılmama**. → MSHUS'ta olmayan ama Anayasa'da olan: masumiyet; MSHUS'ta olup AİHS'te olmayan: 11, 16, 18.
- **Bildirim mercileri.** MSHUS 4/3: BM Genel Sekreteri aracılığıyla diğer Taraf Devletlere, derhal; sona erişte aynı yolla. MSHUS'taki öteki gerçek merciler: İnsan Hakları Komitesi (md 28), Ekonomik ve Sosyal Konsey (40/4, md 45), BM Genel Kurulu (md 35, 45), Komite Başkanı (33, 42/7). AİHS 15/3 (metin dışı ama bankadaki AİHS soruları bağlamında bilinen): Avrupa Konseyi Genel Sekreteri.
- **Sınır dışı güvenceleri (md 13).** Koşulsuz: "yasalara uygun olarak verilmiş bir karar". Ulusal güvenlik istisnasına tabi: neden ileri sürme, yetkili makamca yeniden gözden geçirilme, bu amaçla temsil edilme. Metinde olmayan (çeldirici): kararın mahkemece verilmesi, idari yargıya başvuru, toplu sınır dışı yasağı.
- **Sınırlama amaçları.** MSHUS 12/3, 19/3, 21, 22/2: ulusal güvenlik + kamu düzeni + kamu sağlığı + genel ahlak + başkalarının hakları (21 ve 22'de "kamu güvenliği" de). 18/3: kamu güvenliği, düzeni, sağlığı, ahlakı, başkalarının temel hak ve özgürlükleri (**ulusal güvenlik yok**). İHEB 29/2: başkalarının hak ve hürriyetleri, ahlak, nizam (kamu düzeni), **genel refah** (ulusal güvenlik yok).
- **Dernek kaydı.** MSHUS 22/2: "silahlı kuvvetler ya da polis teşkilatı mensupları" ve yalnız dernek/sendika hakkı (21 toplantıda kayıt yok). AİHS 11/2: toplantı + dernek; "silahlı kuvvetler, kolluk kuvvetleri veya Devlet idaresi mensupları". Anayasa 33: "Silahlı Kuvvetler ve kolluk kuvvetleri mensuplarına ve görevlerinin gerektirdiği ölçüde kamu görevlilerine".
- **Nefret savunusu.** MSHUS 20/2: ulusal, ırksal, dinsel. MSHUS 2/1 ayrımcılık nedenleri: ırk, renk, cinsiyet, dil, din, siyasal ya da başka fikir, ulusal ya da toplumsal köken, mülkiyet, doğum. TCK 216 (banka): sosyal sınıf, ırk, din, mezhep, bölgesel fark (yalnız çeldirici; "mezhep" iç içe olduğu için yazılmaz).
- **Lehe ceza.** Yalnız MSHUS 15/1 son cümle. İHEB 11/2 ve MSHUS 15/1'in ilk iki cümlesi ortak: işlendiği zamanda ulusal/uluslararası hukuka göre suç olmayan fiilden mahkûmiyet yasağı; daha ağır ceza yasağı. Masumiyet her ikisinde (İHEB 11/1, MSHUS 14/2).
- **İltica istisnası (İHEB 14/2).** Siyasi nitelik taşımayan (adi) suçtan gerçekten kaynaklanan kovuşturma; BM amaç ve ilkelerine aykırı eylemler. Metin dışı çeldiriciler: ulusal güvenlik tehlikesi (1951 Cenevre 33/2 — bankada yok, sezgisel), kitlesel göç, yasa dışı giriş, iade talebi.

## §6 Kaçınılacaklar (BAĞLAYICI)

- **Öğreti, tarih, onay, çekince, Komite içtihadı:** kuşak hakları, ikiz sözleşmeler, bağlayıcılık, kabul/onay/yürürlük tarihleri, Türkiye'nin üç beyanı ve md 27 çekincesi, Seçmeli Protokoller (bireysel başvuru, ölüm cezası), Komite'nin genel yorumları ve "görüşleri", Komite'nin yılda kaç kez toplandığı.
- **Tükenmiş (§2):** İHEB tarihi/organı/madde sayısı; MSHUS hak kataloğu ("hangisi Sözleşme'de yer almaz"); Komite üye sayısı, süresi, seçimi, kişisel sıfat (md 28–32); MSHUS 8/3(c) zorla çalıştırma istisnaları; 14/3 (a, b, d, e, f) güvenceleri; 9/1 özgürlük.
- **Çeviri sorunu (Metnin durumu):** İHEB Başlangıç, 16/1, 13/1, 21/2; MSHUS 9/2, 9/3 ikinci cümle, 9/4, 14/1 son cümle, md 38, 40/4. Bu hükümler doğru şık, çeldirici ya da açıklama dayanağı olmaz. 4/1'de "sırf/yalnız" ve "kesinlikle" yazılmaz.
- **İki okumalı / ikinci doğru:**
  - 4/2 sorusunda "zorla çalıştırma yasağı" (8/3 askıya alınabilir; [118] ile aynı ölçüm) ve "düşünce/ifade özgürlüğü" (18 düşünce özgürlüğünü kapsar, 19 askıya alınabilir) şıkkı yazılmaz.
  - md 7 sorusunda "olağanüstü hâlde de yasaktır" şıkkı yazılmaz (4/2 ile doğru sayılır).
  - md 13'te "itiraz/yeniden gözden geçirme hakkı" mahkeme denetimiyle eşlenmez; metin "yetkili makam ya da özel olarak atanmış kişi" der.
  - 41/1'de iç hukuk yollarının tüketilmesi (41/1-c) ve altı ay içinde çözülememe (41/1-b) da şarttır: bu ikisi çeldirici olarak yazılamaz (ikinci doğru).
  - İHEB 26/1: "ilk" ↔ "temel" eğitim; Türk okuru temel eğitimi zorunlu eğitim sanar. Yuva yedekte, açılırsa "temel eğitim" şıkkı yazılmaz.
  - 20/2'de "mezhepsel" şıkkı yazılmaz (dinsel ⊃ mezhepsel).
- **Sağduyu:** İHEB md 3, 4, 5, 6, 9, 12, 17; MSHUS 6/1, 8/1–2, md 16, 17, 23, 26 tek başına.
- **Kolluk bağı yok / örgüt içi:** md 28–39, 42–53 (Komite seçimi, maaş, toplantı yeri, yeter sayı, uzlaştırma komisyonu, imza, yürürlük, diller); 22/3 (ILO 1948); md 1 (self-determinasyon; bankada kuşak sorusu var), md 27 (çekince).
- **Ölüm cezası:** 6/2–6/6 tek başına ana yuva olmaz (Türkiye'de yok; PAEM değeri düşük). 6/5 yalnız md 10 kümesinde doğru önerme ya da yedek olarak.
- **Belge adı:** kökte "Medeni ve Siyasi Haklara İlişkin Uluslararası Sözleşme'ye göre" / "İnsan Hakları Evrensel Beyannamesi'ne göre". Bankadaki "Kişisel ve Siyasal Haklar Sözleşmesi" ya da metindeki "Bildiri" adı kullanılmaz. Madde numarası kökte yazılmaz.
- **1949 dili:** "cemiyet, muslihane, nasafet, âdi cürüm, nizam" şıkka girmez; bugünkü terim (toplum, barışçıl, hakkaniyet, siyasi nitelik taşımayan suç, kamu düzeni) kullanılır.

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir (24 Kas kural 9). ◆ = belgeye özgü fark.

### `mshus-p1` özgürlükten yoksunluk, olağanüstü hâl, yabancı (tavan 5; önerilen 5)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 4/2 (↔ AİHS 15/2, Anayasa 15/2) | A, olumsuz kök: olağanüstü durumda bile Sözleşme'den doğan yükümlülüklerden ayrılınamayan haklar arasında **yer almayan**. Doğru önermeler 6, 7, 11, 16, 18'den (kanun cümlesinin kısaltılmışı). | zor | Yanlış önerme: Anayasa 15/2'de güvenceli olup MSHUS 4/2'de sayılmayan hak (§5). Doğru önermelerde AİHS'te olmayan 11 ve 16 bilinçli kullanılır (AİHS bilgisiyle eleyen aday yanılır). | **Zorla çalıştırma ve düşünce/ifade şıkkı yasak** (§6). Yaşam hakkı şıkkına AİHS'teki "savaş fiilleri" kaydı eklenmez. Doğru önermelerin hepsi "hak" biçiminde, aynı kalıpta; yanlış önerme tek farklı kategori olmasın. | [118] (AİHS; farklı ölçüm), Anayasa 15 soruları |
| 2 | ◆ md 13 (yalnız ulusal güvenlik istisnasının kapsamı) | Ş/Sn [K→K]: koşul kökte (ülkede yasal olarak bulunan yabancı; ulusal güvenlik bakımından zorunlu nedenler bulunmaktadır). Sorulan: bu hâlde bile vazgeçilemeyen güvence. | zor | md 13'ün istisnaya tabi üç güvencesi (gerçek değer, en güçlü); metin dışı "kararın mahkemece verilmesi" (kolluk/6458 alışkanlığı) | Doğru şık en kısa ya da en genel olmasın; dört metin güvencesi aynı uzunlukta yazılır. "Yasal olarak bulunan" kökte açık (yasa dışı giren yabancıya uygulanmaz). 6458 ve AİHS Protokol 4/7 açıklamada anılmaz. | yok |
| 3 | ◆ md 10 (10/1, 10/2-a, 10/2-b, 10/3) | Olumsuz kök: özgürlüğünden yoksun bırakılan kişilere ilişkin **yanlış** önerme. Kökte tırnaklı başlık önerilir ("özgürlüğünden yoksun bırakılanlara davranış" ile ilgili …). | orta | Yanlış önerme tek unsur değiştirilerek: 10/2-a'daki istisnanın ("istisnai durumlar dışında") yerine metin dışı bir şart (ör. talep, yer müsaitliği) ya da 10/3'teki "asıl amaç"ın yerine başka bir amaç | 9/3 ikinci cümle (gözaltı/tutukluluk çevirisi) önerme olarak **kullanılmaz**. Önermeler kısa; mutlak ifade yalnız metinde varsa. 6/5 ile 14/4 burada kullanılmaz (yedek küme). | yok (AİHS'te karşılığı yok) |
| 4 | ◆ 14/3 (g) (↔ 14/3 diğer bentler; AİHS 6/3) | M/doğrudan: bir suçla itham edilen kişiye Sözleşme'de tanınan asgari güvencelerden **biri**. | orta | Metinde olmayan, kolluk adayının bildiği güvenceler: susma hakkının yakalamada hatırlatılması (CMK 147), yakınlara haber verilmesi (Anayasa 19/son, CMK 95), gözaltında hekim muayenesi, yerleşim yerindeki mahkemede yargılanma | Çeldiricilerin hiçbiri 14/3 (a–f)'nin bir bendini karşılamamalı: tercüman, avukat, tanık sorgulama, savunmaya hazırlık süresi, gecikmesiz yargılanma **şıkka girmez** (iki doğru; ayrıca [533] ile aynı ölçüm). "Susma hakkının hatırlatılması" ile doğru şık yakın: gözcü iki okuma denetler. | [533] (farklı bent) |
| 5 | ◆ 22/2 son cümle (↔ md 21; AİHS 11/2) | A: Sözleşme'de silahlı kuvvetler ya da polis teşkilatı mensuplarının kullanımına yasal sınırlamalar konulabileceği **açıkça öngörülen** hak. | orta | barışçı toplantı hakkı (AİHS 11/2 aynası; en güçlü), oy kullanma ve seçilme (25), düşünce açıklama (19), din ve inancını ortaya koyma (18) | Anayasa 33 aynası nedeniyle ayırt edicilik orta; fark toplantı hakkındadır. Kökte "kolluk" değil metnin sözcüğü ("polis teşkilatı"). Doğru şık "sendika dahil dernek kurma" biçiminde uzarsa en uzun şık olur: kısa yazılır. Alternatif açı (yalnız biri): kayıt konulabilecek kişi grupları — iç içe küme (silahlı kuvvetler ⊂ … ⊂ kamu görevlileri) "orta yol" kestirmesi açar; **önerilmez**. | Anayasa satır 3106 (E şıkkı; Anayasa 33) |

**Dışarıda:** md 9 (bütünü), 8/3, 14/1, 14/3 (a–f), 12, 21 sınırlama sebepleri.

### `mshus-p2` belgeye özgü maddi hükümler ve usul (tavan 5; önerilen 4 + 1 isteğe bağlı)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 4/3 | M: Sözleşme'den doğan yükümlülüklerden ayrılan Taraf Devlet, uygulamadığı hükümleri ve nedenlerini hangi yolla ve kime bildirir. | orta | İnsan Hakları Komitesi (Sözleşme'nin kendi organı; en güçlü), Ekonomik ve Sosyal Konsey (40/4), BM Genel Kurulu (md 45), Avrupa Konseyi Genel Sekreteri (AİHS alışkanlığı) | BM Genel Sekreteri metinde çok geçer (varsayılan merci kestirmesi): kör çözücü b-modu buraya gidiyorsa RED. Doğru şık hem yolu hem muhatabı taşır; çeldiriciler de aynı "X aracılığıyla Y'ye" kalıbında yazılır (ızgara kuralı: her değer ≥ 2 şıkta). "Derhal" kökte yazılmaz. p1 #1 ile aynı partide değil (bilinçli). | yok |
| 2 | ◆ md 7 ikinci cümle | Doğrudan: Sözleşme'nin işkence ve kötü muamele yasağını düzenleyen hükmünde, yasağa ek olarak **özellikle** düzenlenen husus. | orta | İşkenceye Karşı Sözleşme'de bulunup MSHUS md 7'de bulunmayan hükümler: işkencenin tanımı, kolluk personelinin eğitimi, işkenceyle alınan ifadenin delil olamaması, işkence suçunun evrensel yargı yetkisi | **E grubu ile temas:** çeldiriciler İşkence Söz. hükümleridir; E grubunun doğru şıklarıyla aynı cümle kurulmaz (orkestratör partiler arası sızıntıyı denetler). "Olağanüstü hâlde de geçerli" şıkkı yasak (§6). | yok |
| 3 | ◆ 15/1 son cümle (↔ İHEB 11/2, MSHUS 15/1 ilk iki cümle, 14/2) | F: suç ve cezaların kanuniliğine ilişkin olarak MSHUS'ta yer alıp İHEB'de yer almayan kural. İki belge kökte tam adla anılır. | zor | İki belgede ortak olan dört kural (§5): fiil zamanında suç olmayan fiilden mahkûmiyet yasağı, daha ağır ceza yasağı, uluslararası hukuka göre suç sayılan fiilin kapsanması, masumiyet | Doğru kural bilinen bir ilkedir (TCK 7/2); kör çözücü b-modunda "sanık lehine" sezgisiyle ≥ %40 ise RED. Çeldiricilerin hepsi gerçekten iki belgede de olmalı (gözcü 11/1, 11/2 ↔ 14/2, 15/1 lafzını karşılaştırır). 15/2 ("uluslar topluluğunun genel hukuk ilkeleri") İHEB'de yok: **çeldirici olarak yazılmaz** (ikinci doğru). | yok |
| 4 | ◆ 20/2 | Doğrudan: Sözleşme'ye göre ayrımcılık, düşmanlık ya da şiddete kışkırtma niteliğindeki savunusu yasalarla yasaklanması gereken nefret türlerinden **biri**. | orta | sosyal sınıf, bölgesel (TCK 216), siyasal (2/1), cinsiyete dayalı (2/1 ve 26) | Doğru şık üç metin değerinden yalnız biri olur; öteki ikisi şıkka girmez. "Mezhepsel" yasak. Kökte "savaş propagandası" anılmaz (20/1 yan yuva; kök uzar). | yok |
| 5 | ◆ 41/1 ilk üç cümle (isteğe bağlı) | Ş: bir Taraf Devletin, başka bir Taraf Devletin yükümlülüklerini yerine getirmediği iddiasıyla yaptığı başvurunun Komite'ce kabul edilip incelenebilmesi için gereken bildirim şartı. | zor | BM Genel Kurulu'nun izni, Güvenlik Konseyi kararı, Ekonomik ve Sosyal Konsey görüşü, başvurunun Genel Sekreter'e belirli bir sürede yapılması | **İç hukuk yollarının tüketilmesi ve altı ay şartı çeldirici olamaz** (41/1-b, c; ikinci doğru). Kök "hangi şart **aranır**" değil "aşağıdakilerden hangisi aranır" kurulursa yalnız bildirim şıkkı metne uyar. Kolluk bağı zayıf; sınav değeri 3'ün altında kalırsa yazılmaz. | [346] (Komite yapısı; farklı) |

**Yedek (sırayla; p1 ya da p2'de boş kalan yerine, birlikte değil):**
- 18/3: din ve inancı ortaya koyma özgürlüğüne getirilebilecek kısıtlamaların amaçları (olumsuz kök; yanlış öğe ulusal güvenlik). **İHEB 29/2 (iheb-p1 #2) ile aynı cevap: ikisinden yalnız biri yazılır**; varsayılan İHEB 29/2'dir.
- 4/1: yükümlülüklerden ayrılan tedbirin içermemesi gereken ayrımcılık nedenleri (2/1 listesiyle fark: siyasal fikir, ulusal köken, mülkiyet, doğum 4/1'de yok). "Sırf" çeviri farkı nedeniyle şıklarda nitelik sözcüğü yok. p1 #1 ile aynı partiye girmez.
- Küçükler kümesi (10/2-b, 10/3 ikinci cümle, 14/4, 6/5, 24/2): olumsuz kök; yanlış önerme metin dışı bir yaş eşiği ya da mutlak yasak (ör. küçük hakkında hiçbir koşulda özgürlüğü kısıtlayıcı tedbir uygulanamaz). p1 #3 ile aynı partiye girmez (10/2-b ortak).
- 14/6: adli hata tazminatının şartları ve kusur istisnası (Ş [K→K]). CMK 141–142 açıklamada anılmaz.
- 40/1: rapor yükümlülüğünün zamanı (ilk rapor ve sonrası). Çeldirici "dört yılda bir" İşkence Söz. md 19 değeridir (bankada [184]); E grubuyla temas.

### `iheb-p1` Beyanname'ye özgü hükümler (tavan 3; önerilen 2 + 1 isteğe bağlı)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ 14/2 (↔ 14/1) | İ: zulüm karşısında başka ülkelere sığınma hakkının ileri sürülemeyeceği hâl. | orta | ulusal güvenliğin tehlikeye düşmesi (1951 Cenevre sezgisi; en güçlü), kitlesel göç, ülkeye yasa dışı yollarla girilmiş olması, vatandaşı olduğu devletin iade talebi | Doğru şık iki metin unsurundan yalnız birini taşır (öteki şıkka girmez). "Siyasi suç kovuşturması" şıkkı **yazılmaz** (doğru şıkkın tersi; birbirinin tersi şık). "Âdi cürüm" yerine "siyasi nitelik taşımayan (adi) suç". | yok |
| 2 | ◆ 29/2 (↔ MSHUS 12/3, 19/3, 21, 22/2) | A, olumsuz kök: Beyanname'ye göre hak ve hürriyetlerin kullanılmasına kanunla getirilebilecek sınırlamaların amaçları arasında **yer almayan**. | orta | Yanlış öğe: MSHUS sınırlama maddelerinin ortak değeri olup 29/2'de bulunmayan amaç (§5). Doğru öğeler 29/2'nin dört amacı (bugünkü terimle: başkalarının hak ve özgürlüklerinin tanınması ve saygı görmesi, genel ahlak, kamu düzeni, genel refah). | "Genel refah" sezgiye aykırı doğru öğedir: lehte. Öğeler aynı uzunlukta. **MSHUS 18/3 yedeğiyle aynı cevap**: birlikte yazılmaz. | yok |
| 3 | 15/2 (isteğe bağlı) | Doğrudan: Beyanname'ye göre hiç kimsenin keyfî olarak yoksun bırakılamayacağı açıkça belirtilen hak(lar) — vatandaşlık ekseninde. | orta | MSHUS 24/3 (yalnız çocuğun vatandaşlık kazanma hakkı), md 13/2 (ülkesine dönme), md 17/2 (mülk) | "Keyfî" sözcüğü İHEB'de md 9, 12, 15/2, 17/2'de geçer: kök tek hakka kilitlenmezse çok doğru doğar. Kestirmesiz kurulamazsa yazılmaz. | yok |

**Yedek:** 26/1 (zorunlu eğitim kademesi; "temel eğitim" şıkkı yasak), 21/3 (seçimlerin nitelikleri; MSHUS 25/b ile birlikte yazılmaz).

**Dışarıda:** Başlangıç, md 1–13, 16–25, 27–28, 30 (sağduyu, çeviri sorunu ya da MSHUS aynası); md 1 metni bankada ölçülmüş.

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** `ih-ders-sorulari.txt`'te hükmün anahtar sözcükleriyle ara (ör. "askıya", "sınır dışı", "dernek", "itiraf", "lehe", "deney", "iltica", "sınırla"). Bir sorunun kökü ya da şıkkı yuvanın cevabını yazıyorsa yuva boş kalır.
2. **Kök belgeyi tam adla anar** ("Medeni ve Siyasi Haklara İlişkin Uluslararası Sözleşme'ye göre," / "İnsan Hakları Evrensel Beyannamesi'ne göre,"). Madde numarası yok. Belgeye özgü fark kökte kilitlidir: kök "uluslararası sözleşmelere göre" gibi genel bir ifadeyle açılmaz.
3. **Bugünkü terim.** İHEB'in 1949 dili şıkka taşınmaz (§6). MSHUS'ta metin sözcüğü korunur ("polis teşkilatı", "yükümlülüklerden ayrılan tedbir"); "askıya alma" kökte kullanılabilir ama şıkta metin sözcüğüyle eşleşmeli.
4. **Çeviri sorunlu hükümler** (9/2–9/4, 14/1 son cümle, İHEB 16/1, 21/2, 13/1, Başlangıç) hiçbir şıkta ve açıklamada yer almaz.
5. **Öğreti yok.** Açıklama yalnız madde lafzına dayanır. Kuşak, onay tarihi, çekince, Seçmeli Protokol, Komite genel yorumu, AİHM içtihadı açıklamaya girmez. AİHS ve Anayasa yalnız "aynı hakkı farklı biçimde düzenler" düzeyinde anılabilir; madde numarası verilmez.
6. **Ayna kuralı.** MSHUS sorusunun cevabı AİHS ya da Anayasa bilgisiyle tek başına bulunuyorsa soru değersizdir; çeldiricilerden en az biri ayna belgedeki farklı düzenlemenin değeri olmalı (§5).
7. **Dağılım** (en çok 13 soru): olumsuz kök en çok 3 (öneride p1 #1, #3, iheb #2); "hangisi doğrudur" 0; vaka 0–1 (yalnız p1 #2 kısa koşul cümlesi); iki belgeyi karşılaştıran kök en çok 1 (p2 #3). Doğru şık harfi dağıtılır.
8. **Kestirmesiz kuramadım** kararı geçerlidir (özellikle p1 #5, p2 #1, p2 #5, iheb #3).

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (öğreti, çekince, protokol, tükenmiş küme, çeviri sorunlu hüküm, 1949 terimi)?
2. Olumsuz köklerde (p1 #1, #3, iheb #2) yanlış önerme tek mi? p1 #1'de "zorla çalıştırma" ya da "düşünce/ifade" şıkkı var mı (ikinci doğru)? iheb #2'de "kamu düzeni" ↔ "nizam" eşdeğerliği doğru mu?
3. p1 #2: güvencelerden hangisinin ulusal güvenlik istisnasına tabi olduğu 13'ün lafzıyla (virgül ve "ve" yapısı) doğrulandı mı? "Mahkeme kararı" çeldiricisi metinde yok mu?
4. p1 #4: çeldiricilerden biri 14/3 (a–f)'nin bir bendine okunabiliyor mu (iki doğru)?
5. p2 #3: dört çeldiricinin her biri İHEB 11 ve MSHUS 14/15'te gerçekten ortak mı? 15/2 şıkta var mı?
6. p2 #5: iç hukuk yolları ya da altı ay şartı şıkta var mı?
7. Kör çözüm: "BM Genel Sekreteri varsayılanı" (p2 #1), "sanık lehine" (p2 #3), "Anayasa 33 → dernek" (p1 #5), "en kısa/genel güvence" (p1 #2), "siyasi suç tersi" (iheb #1) doğruya ≥ %40 götürüyor mu? Götürüyorsa RED.
8. Partiler arası: iheb #2 ile MSHUS 18/3 yedeği aynı anda yazılmış mı (aynı cevap)? p2 #2 çeldiricileri E grubunun (İşkence Söz.) doğru şıklarını cümle olarak taşıyor mu?
9. Kalite gözcüsü `-benzer.txt`'te [118], [181], [347], [346], [525], [533], [545] ve Anayasa md 15, 33 sorularına ayrıca bakar.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**İHEB banka metni (`iheb.txt`)**
1. **Başlangıç:** İngilizce özgünün dördüncü paragrafı ("milletler arasında dostane ilişkilerin geliştirilmesi") çeviride yok. RG nüshasının kendisinde de eksik olup olmadığı **doğrulanamadı**.
2. **md 16/1:** ikinci cümle ("evlenmede, evlilik süresince ve evliliğin sona ermesinde eşit haklar") yok. Kart, özet ya da derste İHEB 16'ya bu cümle dayandırılıyorsa kaynak hatalıdır.
3. **md 21/2:** "kamu hizmetlerinden eşitlikte faydalanmak" — özgün "kamu hizmetine eşit erişim (girme)". Anlam kayması.
4. **md 13/1:** "her hangi bir Devletin arazisi dâhilinde" — özgün "her devletin sınırları içinde". Anlam genişlemesi.
5. **md 26/2:** "hoşgörürlük" dizgi hatası (RG'de de öyle olabilir).
6. `iheb-notlar.txt` her satırda aynı künyeyi taşır; 31 başlık "Başlangıç + 30 madde"dir (bankadaki [339] "Başlangıç ve 30 maddeden oluşur" doğru şık olarak kullanılmış; tutarlı).

**MSHUS banka metni (`mshus.txt`)**
1. **9/2–9/4:** "arrest" yer yer "tutuklama", "detention in custody" "gözaltı" diye çevrilmiş; 9/4'te aynı kavram önce "tutuklama" sonra "yakalama". Türk ceza muhakemesi terimleriyle çelişir; kolluk eğitiminde yanıltıcıdır. 9/2'de iki ayrı zaman ("yakalama anında" nedenler; "derhal" suçlamalar) tek "derhal"a inmiş.
2. **14/1 son cümle:** iki ayrı aleniyet istisnası (evlilik uyuşmazlıkları; çocukların vesayeti) tek istisna gibi çevrilmiş.
3. **4/1:** "strictly" ve "solely" karşılıksız (çeviri tedbirin ölçüsünü ve ayrımcılık yasağını genişletiyor).
4. **md 38:** and içmenin "açık oturumda" yapılacağı düşmüş. **40/4:** "general comments" "görüşler" diye çevrilmiş.
5. Metin içinde belge adları tutarsız: "Birleşmiş Milletler Şartı" (Başlangıç, 46), "Birleşmiş Milletler Yasası" (1/3), "İnsan Hakları Evrensel Bildirisi" (Başlangıç). Resmî çeviri böyle; içerik etkilenmez.
6. `mshus-notlar.txt` "üç beyan ve 27. maddeye bir çekince" der; beyanların içeriği bankada yok (soru konusu da olmaz).

**Bankadaki sorular (`ih-ders-sorulari.txt`)**

| Soru | Bulgu | Öneri |
|---|---|---|
| [346] "Birleşmiş Milletler İnsan Hakları Komitesi için … yanlıştır" | D şıkkı "Komite yılda üç defa toplanır" MSHUS metninde yok (md 37/2: kendi çalışma usullerinde öngörülen zamanlarda); uygulama bilgisi, metinle doğrulanamaz. Anahtar (C: Genel Kurul seçer) metne göre doğru yanlıştır (30/4: Taraf Devletler toplantısı). | Anahtar sorunsuz; D şıkkı öğreti/uygulama. Bilgi olarak not. |
| [345], [347], [121], [181] | Belgeyi "Kişisel ve Siyasal Haklar Sözleşmesi" adıyla anıyor; resmî çeviri adı "Medeni ve Siyasi Haklara İlişkin Uluslararası Sözleşme". | Ad birliği kullanıcı kararı. |
| [229], [378] | İHEB'i "bağlayıcı hâle getiren antlaşma" kurgusu öğretidir (Beyanname bağlayıcı hâle gelmez; ikiz sözleşmeler ayrı antlaşmadır). | Bilgi olarak not; tur kapsamı dışında. |
