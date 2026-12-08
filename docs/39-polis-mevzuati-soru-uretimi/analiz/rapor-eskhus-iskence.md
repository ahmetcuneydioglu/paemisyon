# ESKHUS ve İşkenceye Karşı Sözleşme: sınav ve kaynak analizi (tur 21, grup E)

Doc 39, 3 Ara 2026. Analist raporu; soru içermez. Kaynaklar:
- `mevzuat/eskhus.txt` (Başlangıç + md 1–31; RG 11/8/2003) ve `mevzuat/iskence.txt` (Başlangıç + md 1–33; RG 10/8/1988);
  `eskhus-notlar.txt`, `iskence-notlar.txt` (künye satırı her maddede aynı; belgeye özgü madde notu YOK);
- komşu banka: `ih-ders-sorulari.txt` (591 soru; grep ile hedefli), `eskhus-diger-konu-sorulari.txt` (21),
  `eskhus-cakisma-sorulari.txt` (3), `iskence-diger-konu-sorulari.txt` (0), `iskence-cakisma-sorulari.txt` (0),
  `eskhus-mevcut-sorular.txt` (0), `iskence-mevcut-sorular.txt` (0);
- ayna kanunlar: `5237.txt` md 13, 94–96 + `5237-mevcut-sorular.txt` (işkence/eziyet ile ilgili ~25 soru);
  `5271.txt` md 147–148 + `5271-mevcut-sorular.txt` (md 148: 7 soru); `6458.txt` md 4 + mevcut; `yakalama.txt` md 8 +
  mevcut; `mshus.txt` md 4, 7, 22 (grup D'nin belgesi; yalnız ayna kontrolü için);
- `analiz/resmi-polis-mevzuati.txt` ve `resmi-idare-personel.txt`: iki belgeye dair resmî sınav sorusu **yok** (grep:
  "İşkenceye Karşı", "Ekonomik, Sosyal ve Kültürel", "zalimane" → 0).

Özgün metin: ohchr.org sayfaları otomatik istemciye kapalı (Cloudflare/403). Bunun yerine BM Antlaşmalar Serisi'nin
(treaties.un.org) resmî nüshaları indirildi: CAT = UNTS vol. 1465, No. 24841; ICESCR = UNTS vol. 993, No. 14531
(scratchpad `analist-e/indirilen/`, `pdftotext` ile metne çevrildi). Karşılaştırma dil farkı yüzünden betikle değil,
madde madde elle yapıldı: yuva açılan her madde ve riskli bilinen bütün maddeler (CAT md 1–19, 33; ESKHUS md 2, 4, 7, 8,
10, 13, 14, 31) satır satır okundu. Kalan son hükümler (imza, onay, değişiklik, fesih) yalnız göz gezdirilerek kontrol
edildi; zaten yuva açılmıyor.

**İşaretler.** Açı: **K** kavram/kapsam · **Ş** şart · **İ** istisna · **M** merci/kişi · **Sn** sonuç · **A** iki yakın
hükmü (ya da iki belgeyi) ayırt etme · **V** vaka. Değer **Y/O/D**. **◆** kolluğun görevine doğrudan değen hüküm.
**[K→K]** koşul → kural sorusuna uygun. **⚑ metinde yok** (ne doğru şık ne açıklama dayanağı). **ayna**: aynı hükmün
başka belgede (MSHUS, AİHS, Anayasa, TCK, CMK) neredeyse aynen bulunması.

---

## 0. Özet tablo

| Belge | Resmî soru | Kendi konusunda | `ih-ders` içinde ilgili | Ölçülen küme | Boş küme | Dürüst yuva | Beklenen KABUL |
|---|---|---|---|---|---|---|---|
| İşkenceye Karşı Sözleşme (CAT) | 0 | 0 | 9 doğrudan ([110], [180], [183], [184], [185], [342], [350], [351], [573]) + AİHS/CPT ve kuşak soruları (~10, sınır) | **Komite ve denetim yolları** (md 17, 19, 20, 21, 28; ihtiyari protokol, Alt Komite) | **Esas hükümler md 1–16'nın tamamı** | 9 (+3 yedek) | 4–6 |
| ESKHUS | 0 | 0 | 11 (kimlik, "ikiz sözleşme", kuşak, Komite, Türkiye taraf mı) + MSHUS hak kataloğu sorularında ESKHUS hakları yanlış şık ([181], [347]) | **Belge kimliği, kuşak, CESCR Komitesi, hak kataloğu ayrımı** | md 2/3, 4, 8 (sınırlama ve kısıtlama), 10/3, 13/2, 14 | 4 (+3 yedek) | 1–3 |

- **İşkence Sözleşmesi bankada ters dolu.** Dokuz doğrudan sorunun hepsi Komite'ye ve denetim usulüne ait (üye sayısı,
  görev süresi, gizli oy, md 28 çekincesi, rapor dönemi, devletlerarası şikâyette 3 ay / 6 ay / 12 ay, soruşturmanın
  gizliliği, denetim yollarının sayımı). Sözleşme'nin kolluğa dokunan esas hükümleri (tanım, mutlak yasak, iade yasağı,
  eğitim, sorgu kurallarının gözden geçirilmesi, re'sen soruşturma, şikâyetçinin korunması, tazminat, delil yasağı,
  işkenceye varmayan kötü muamele) **hiç ölçülmemiş.** Yuvaların hepsi bu boşlukta açılır; Komite kümesi kapalıdır.
- **Ayna tehlikesi işkencede iç hukuktan gelir.** TCK md 94–96 ve CMK md 148 bankada yoğun ölçülmüş (TCK 94'te fail
  sıfatı, nitelikli hâller, zamanaşımı, şikâyet; CMK 148'de rıza olsa da delil olmaz, yasak usuller listesi). Yeni soru
  bu bilgilerle çözülmemeli; tersine en değerli yuvalar Sözleşme ile iç hukukun **ayrıldığı** noktalarda açılır
  (md 15 istisnası ↔ CMK 148/3; md 1'de görevlinin muvafakati ↔ TCK 94/1 fail sıfatı).
- **ESKHUS'un PAEM değeri düşük; kolluk bağı tek hükümde güçlü:** md 8/2 (silahlı kuvvetler, polis ve devlet yönetimi
  mensuplarının sendika ve grev haklarına yasal kısıtlama). Gerisi genel sınırlama (md 4), yabancılar (2/3), eğitim
  basamakları (13/2) gibi orta değerli, belgeye özgü ayrımlardır. Hak kataloğu sorusu ("hangisi ESKHUS'ta yer alır")
  bankada MSHUS yönünden iki kez ölçüldüğü ve kuşak sorularıyla aynı bilgiyi yokladığı için açılmaz.
- **Metin.** İşkence Sözleşmesi'nin 1988 Türkçe çevirisi **md 1 tanımında kusurlu** (kast unsuru, "yıldırma veya
  zorlama" amacı ve görevlinin bizzat uygulaması düşmüş; amaçlar birbirine karışmış), md 15'te bir kayıt, md 16'da bir
  terim ve md 19/4'te anlam ters çevrilmiş; md 33'te İspanyolca düşmüş. ESKHUS çevirisi (2003) genel olarak doğru;
  iki küçük kayma var (7/a-i, 14). Ayrıntı "Metnin durumu"nda; yuvalar bu noktalardan uzak tutuldu.
- **Dürüst sayım.** CAT'te 9 yuva (iki parti), ESKHUS'ta 4 yuva (tek parti). Tur 20'nin kabul oranı (%38) ve buradaki
  sağduyu riski (işkence yasağının "elbette" cevapları) düşünülürse beklenen KABUL toplamda **5–9**.

**◆ Kolluğa doğrudan değen hükümler (CAT)**

| Hüküm | Kolluk bağı | Bankada | Kullanım |
|---|---|---|---|
| md 1/1 | işkence tanımı; görevlinin teşviki, rızası, muvafakati | ölçülmemiş (TCK 94 tanımı ayrı ölçülmüş) | iskence-p1 #2 (yalnız aktör unsuru) |
| md 2/2–3 | olağanüstü hâl ve üst emri gerekçe olmaz | ölçülmemiş; AİHS askıya alınamaz haklar [118] | yazılmaz (sağduyu); yalnız çeldirici/bağlam |
| md 3 | iade, sınır dışı, geri gönderme yasağı | ölçülmemiş; 6458 md 4 de ölçülmemiş | iskence-p1 #5 |
| md 6/3 | tutulan yabancının temsilciyle haberleşmesi | ölçülmemiş; Yakalama Yön. md 8 ölçülmüş (yazılı itiraz) | iskence-p2 #2 |
| md 10 | kolluk ve sağlık personelinin eğitimi; görev talimatları | ölçülmemiş | iskence-p2 #3 |
| md 11 | sorgu kuralları ve gözaltı düzenlemelerinin gözden geçirilmesi | ölçülmemiş | iskence-p1 #4 |
| md 12 | ciddi sebep varsa derhal ve tarafsız soruşturma | ölçülmemiş; TCK 94 sorusunda "şikâyet üzerine" yanlış şık | iskence-p1 #3 |
| md 13 | şikâyet hakkı; şikâyetçinin ve tanığın korunması | ölçülmemiş | iskence-p2 #4 (yedek sırası) |
| md 14 | tazminat ve rehabilitasyon | ölçülmemiş | iskence-p2 #1 |
| md 15 | işkenceyle alınan ifade delil olmaz; istisnası | ölçülmemiş; CMK 148/3 (rıza) 4 kez | iskence-p1 #1 |
| md 16 | işkenceye varmayan kötü muamele; 10–13'ün uygulanması | ölçülmemiş | iskence-p1 #6 |

---

## Metnin durumu (BAĞLAYICI)

**Kaynak.** Banka metinleri RG'deki resmî Türkçe çevirilerdir (notlar: CAT RG 10/8/1988, 88/13023 BKK eki, 3441 sayılı
uygun bulma Kanunu; ESKHUS RG 11/8/2003, 2003/5923 BKK eki). Bu belgeler için mevzuat.gov.tr geçerli kaynak değildir;
karşılaştırma ölçütü İngilizce özgün metindir (UNTS). Her iki sözleşmenin esas hükümleri imzadan bu yana
**değişmemiştir.** Bugünkü uygulamanın metinden ayrıldığı yerler yalnız denetim organlarıdır (aşağıda "ilk hâl").

### İşkenceye Karşı Sözleşme — çeviri farkları

| Hüküm | İngilizce özgün | Banka (RG çevirisi) | Sonuç |
|---|---|---|---|
| **md 1/1 (kast)** | "is *intentionally* inflicted" | kast unsuru yok | ⚑ Kast sorulmaz; "kasten" ne doğru şıkta ne çeldiricide. |
| **md 1/1 (amaçlar)** | bilgi/itiraf elde etme; cezalandırma; **yıldırma veya zorlama**; ayrımcılığa dayalı herhangi bir sebep | "cezalandırmak amacıyla bilgi veya itiraf elde etmek için" (iki amaç birleşmiş); **yıldırma/zorlama yok** | **Amaç listesi hiçbir biçimde sorulmaz.** "Aşağıdakilerden hangisi tanımdaki amaçlardan değildir" sorusu Türkçe metne göre "yıldırma" cevabını verir, özgün metne göre yanlıştır. |
| **md 1/1 (aktör)** | inflicted **by** or at the instigation of or with the consent or acquiescence of a public official… | "kamu görevlisinin … teşviki veya rızası veya muvafakatıyla uygulanan"; **"tarafından" yok** | Görevlinin acıyı **bizzat** verdiği vaka md 1'e dayandırılmaz (Türkçe metin literal okunursa kapsam dışı kalır). Yalnız "özel kişi + görevlinin teşviki/rızası/muvafakati" yönü iki metinde de aynıdır (iskence-p1 #2 bu yöndedir). |
| md 1/1 son cümle | lawful sanctions | "yasal müeyyidelerin uygulanmasından doğan …" | Uyumlu. |
| md 7/1 | "in the cases contemplated in article 5" | "5. maddedeki halleri teemmül ettikten sonra" | Hafif kayma; anlamı bozmaz. md 7 yedektir; kök bu ifadeyi kullanmaz. |
| md 12 | "reasonable ground to believe" | "inanmak için **ciddi** sebepler" | Eşik çeviride yükselmiş. **Eşik sorulmaz**; md 12 yuvası eşikten değil, soruşturmanın niteliğinden ve şikâyetten bağımsızlığından kurulur. Kök "makul/ciddi" sözcüğünü tartışma konusu yapmaz. |
| **md 15** | "except against a person accused of torture **as evidence that the statement was made**" | "işkence yapmakla itham olunan kişi aleyhinde delil olarak kullanılması hariç" | İstisnanın **amaç kaydı** düşmüş. Doğru şık ve açıklama, ifadenin içeriğinin doğruluğuna delil olacağını ima etmez; yalnız istisnanın kimin aleyhine işlediğini söyler. Açıklama bu kaydı (ifadenin alındığını ispat) ekleyebilir; özgünle uyumludur. |
| **md 16/1** | obligations of arts 10–13 apply "with the substitution for references to torture of references to other forms of cruel, inhuman or degrading treatment" | "… **diğer işkence biçimlerine** de uygulanacaktır" | Terim hatası: kötü muamele işkencenin bir "biçimi" değildir (md 16 tam tersini, "işkence derecesine varmayan" fiilleri düzenler). Kök ve şık bu ifadeyi **kullanmaz**; "işkence derecesine varmayan zalimane, insanlık dışı veya küçültücü muamele veya ceza" denir. |
| md 16/2 | "the provisions of this Convention" | "Bu Anlaşma hükümleri" | Terim kayması; anlam aynı. |
| md 17/1 | Committee against Torture | "İşkencenin Önlenmesi Komitesi" | Ad hatası; Avrupa CPT'si ve BM Alt Komitesi (SPT) ile karışır. Komite kümesi zaten kapalı. Bankadaki sorular "İşkenceye Karşı Komite" diyor (doğru ad). |
| **md 19/4** | Committee "may … decide to **include** any comments … in its annual report" | "… yorumlarında **dahil edilmemesine** karar verebilir" | **Anlam ters.** Soru konusu olmaz (Komite kümesi kapalı); şüpheli metin noktası. |
| md 19/1 | ilk rapor bir yıl içinde; "thereafter" dört yılda bir tamamlayıcı rapor | iki cümle tek cümlede karışık | Bankada [184] ölçülmüş; sorulmaz. |
| **md 33/1** | Arabic, Chinese, English, French, Russian **and Spanish** | "İngilizce, Arapça, Çince, Fransızca ve Rusça" | **İspanyolca düşmüş** (altı dilden beşi). Sorulmaz; şüpheli metin noktası. |
| Başlangıç | Charter of the United Nations | bir yerde "Anlaşması", bir yerde "Andlaşması" | Yazım tutarsızlığı; bilgi. |

**İlk hâl / bugün farklı uygulanan (CAT).**
- md 17/7 ve 18/5 (Komite giderlerinin taraf devletlerce karşılanması): Taraf Devletler 1992'de bu iki fıkrayı
  değiştirip giderleri BM bütçesine aktaran bir değişiklik kabul etti; değişikliğin yürürlüğe girip girmediği bu turda
  resmî kaynakla **doğrulanamadı** (bildiğim kadarıyla gerekli üçte iki kabul sağlanmadı, Komite fiilen BM bütçesinden
  finanse ediliyor). İki fıkra **şüphelidir**; yuva açılmaz, çeldirici de olmaz.
- md 20 soruşturması, md 21–22 şikâyetleri: metin bugün de aynı; ancak bankada dolu.
- Türkiye'nin md 21–22 beyanları ve md 30/1 çekincesi künye notunda yazılı; **soru konusu değildir** (21-ek tuzak 3).

### ESKHUS — çeviri farkları

| Hüküm | İngilizce özgün | Banka | Sonuç |
|---|---|---|---|
| md 7(a)(i) | equal remuneration for **work of equal value** … equal pay for equal work | "eşit işlere … eşit ödeme" | "Eşit değerde iş" kavramı düşmüş. md 7(a)(i) sorulmaz. |
| md 14 | undertakes, within two years, to **work out and adopt** a detailed plan of action | "eylem planını … **uygulamak** ve kabul etmekle" | Fiil kaymış (hazırlamak → uygulamak). md 14 sorulmaz (sayı ezberi ve çeviri). |
| md 10 giriş | "recognize that: 1. …" | "kabul ederler: 1. … kabul ederler." | Yinelenen yüklem; anlam aynı. |
| Başlangıç | Universal Declaration of Human Rights | "İnsan Hakları Evrensel **Bildirisi**" | Ad farkı; kökte yerleşik ad ("Beyanname") kullanılır, Başlangıç sorulmaz. |
| md 2/1, 2/3, 4, 8, 10/3, 13/2 | — | — | Özgünle uyumlu (yuva maddeleri; satır satır kontrol edildi). |
| md 31 | Chinese, English, French, Russian and Spanish | aynı beş dil | Uyumlu (ESKHUS'ta Arapça yoktur; CAT'tekiyle karıştırılmamalı). |

**İlk hâl / bugün farklı uygulanan (ESKHUS) — BAĞLAYICI.**
- md 16–22: denetimi metin **Ekonomik ve Sosyal Konsey**'e ve **İnsan Hakları Komisyonu**'na verir. Bugün raporları
  ESK kararıyla (1985) kurulmuş **Ekonomik, Sosyal ve Kültürel Haklar Komitesi** inceler; İnsan Hakları Komisyonu 2006'da
  yerini İnsan Hakları Konseyi'ne bırakmıştır; bireysel başvuru 2008 tarihli İhtiyari Protokol'dedir ve metinde yoktur.
  Bu maddelerden hiçbiri doğru şık, çeldirici ya da açıklama dayanağı olmaz (21-ek tuzak 2'nin mantığı).
- md 13/3–4: Türkiye'nin çekincesi var (künye notu). Metne göre doğru olan bir önerme Türkiye bakımından
  uygulanmıyor olabilir; **sorulmaz**.
- Esas hükümlerde (md 1–15) değişiklik yoktur.

---

## §1 Resmî sorular

Yok. PAEM İnsan Hakları bloğunda (10 soru) bu iki belgeye özgü çıkmış soru bulunmuyor; bankadaki 20 ilgili sorunun
hepsi kitap/deneme kökenli. Sınav davranışı bu yüzden komşu kümeden çıkarılır: banka (a) belge kimliğini ve kuşağını,
(b) Komite'yi ve denetim usulünü, (c) AİHS'te askıya alınamayan hakları soruyor. Kolluk sınavı açısından boşlukta kalan
ve değerli olan, kolluk amirinin uygulayacağı yükümlülüklerdir (CAT md 3, 10–16).

---

## §2 Komşu bankada ölçülenler (yeniden sorulmaz)

### İşkenceye Karşı Sözleşme

| Hüküm / küme | Açı | Nerede | Karar |
|---|---|---|---|
| md 17 Komite: üye sayısı, 4 yıl, gizli oy; md 28 soruşturma yetkisini tanımama beyanı | S, K | [573] (yanlış önerme: üye sayısı; E şıkkı md 28) | sorulmaz |
| md 19 devlet raporları: bir yıl, dört yılda bir, Genel Sekreter dağıtır, Komite inceler | S, M | [184] | sorulmaz |
| md 21 devletlerarası şikâyet: yazılı başvuru, 3 ay, 6 ay, her iki devlet, rapor süresi | S | [185] | sorulmaz |
| md 20 soruşturma: inandırıcı bilgi, gizli soruşturma, yıllık raporda özet | Ş | [351] | sorulmaz |
| Denetim yollarının sayımı (rapor, devletlerarası, bireysel, soruşturma) | K | [350] | sorulmaz; md 22 kabul edilebilirlik ayrıntısı boş ama düşük değerli |
| Komite'nin BM komiteleri arasında yeri | K | [180] | sorulmaz |
| İhtiyari Protokol: Alt Komite, ulusal önleme mekanizması (TİHEK) | K, M | [110], [183], [446] | ⚑ metinde yok; sorulmaz |
| "İşkenceye karşı tutuklama merkezlerini ziyaret" sözleşmeye dayalı usul | K | [342] | ⚑ (protokol/CPT); sorulmaz |
| Avrupa CPT (üye, süre, ziyaret, rapor, kolaylıklar) | — | [411]–[415], [499], [50], [73] | başka belge; çeldirici olarak da **kullanılmaz** (CPT ziyareti ile md 20 ziyareti karıştırılır) |
| AİHS'te işkence yasağının askıya alınamazlığı | K | [118], [28] | md 2/2 sorusu bu bilgiyle çözülür → md 2/2 sorulmaz |
| İşkence yasağı birinci kuşak hak | K | [164], [391] | öğreti; sorulmaz |
| **TCK md 94** fail sıfatı (kamu görevlisi; sorgulamaya yetkili olması gerekmez), iştirak, nitelikli hâller, zamanaşımı işlemez, şikâyet aranmaz, eziyetle fark | K, Ş | `5237-mevcut` ~12 soru | md 1 sorusu TCK 94'ün "fail kamu görevlisidir" bilgisiyle **doğruya** gitmemeli (iskence-p1 #2'de bu bilgi çeldiricidir) |
| **TCK md 13** işkencenin yabancı ülkede işlenmesinde Türk kanunu | K | `5237-mevcut` 4 soru | md 5/2 (evrensel yetki) sorulmaz; md 5/1-c yalnız yedek |
| **CMK md 148/3** yasak usulle alınan ifade, rıza olsa da delil olmaz; 148/1 yasak usuller; 148/4 kollukta müdafisiz ifade | Ş, K | `5271-mevcut` 7 soru | md 15'in kuralı (delil olmaz) CMK ile çözülür → **yalnız istisnası** sorulur |
| Yakalama Yön. md 8: yabancının konsolosluğuna haber (yazılı karşı çıkmazsa) | Ş | `yakalama-mevcut` 1 soru | md 6/3 sorusunda "yazılı karşı çıkma" şartı çeldirici olabilir; değeri doğru şık olmaz |
| 6458 md 55 (işkence emaresi varsa sınır dışı kararı alınmaz) | İ | `6458-mevcut` 1 soru (doğru önerme) | md 3/1'in "hangi işlemler yasak" yönü 6458 ile kısmen basılı → md 3 yuvası 3/2'den kurulur |

### ESKHUS

| Hüküm / küme | Açı | Nerede | Karar |
|---|---|---|---|
| ESKHUS ile MSHUS "ikiz sözleşmeler" | K | [91], [233] | sorulmaz |
| ESKHUS hakları = ikinci kuşak; eğitim, sosyal güvenlik, grev, sendika örnekleri | K | [100], [395], [396], [398], [521], [551], [264], [250], [256], [389], [390] | öğreti; sorulmaz. Bu sorular "eğitim/sosyal güvenlik/grev ikinci kuşaktır" bilgisini yaygınlaştırıyor: hak kataloğu sorusu kestirmeyle çözülür |
| MSHUS'ta yer almayan hak: sosyal güvenlik, eğitim (ESKHUS hakları yanlış öğe) | A | [181], [347] | Hak kataloğu ayrımı **dolu**; "hangisi ESKHUS'ta düzenlenmiştir/düzenlenmemiştir" yazılmaz |
| ESK Haklar Komitesi (18 üye, 4 yıl, ESK seçer, MSHUS ile kurulmadı) | K | [348], [343], [345] | ⚑ (ESK kararı, metin dışı) ve dolu; sorulmaz |
| Türkiye taraf mı | K | [121] | onay/tarih; sorulmaz |
| İHEB bağlayıcı değil | K | [504] | grup D'nin alanı |
| Sendika/grev hakkının statüsü (negatif/pozitif/aktif) | K | [250], [256], [387]–[390] | öğreti; md 8 sorusu statüden kurulmaz |
| md 8/2 (polis, silahlı kuvvetler, devlet yönetimi) | M, İ | **ölçülmemiş** (AİHS md 11/2 ve MSHUS md 22/2 de ölçülmemiş) | eskhus-p1 #1 |
| md 4, 2/3, 10/3, 13/2 | — | **ölçülmemiş** | yuva/yedek |

---

## §3 Değer tablosu (yalnız aday maddeler)

### İşkenceye Karşı Sözleşme

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap / risk | Karar |
|---|---|---|---|---|---|---|---|
| 1/1 aktör | Y | K, A, V | ◆ | evet | boş (TCK 94 ayrı) | TCK 94 bilgisi yanlışa götürür (lehte); çeviri kusuru yalnız "bizzat uygulama" yönünde | p1 #2 |
| 1/1 amaç, kast | — | — | | | boş | **çeviri kusurlu** | yasak |
| 1/1 son cümle | O | K | | evet | boş | sağduyu ("cezaevinde yatmak işkence değildir") | yedek; tek başına zayıf |
| 1/2, 16/2 | D | K | | | boş | "daha geniş koruma saklıdır" sağduyu | yazılmaz |
| 2/1 | D | K | | | boş | genel | yazılmaz |
| 2/2 | O | İ | ◆ | | AİHS [118] aynı bilgi | sağduyu + AİHS | yazılmaz |
| 2/3 | Y | İ | ◆ | | boş | sağduyu; TCK 24/3 ve Anayasa 137 ("suç teşkil eden emir yerine getirilmez") | tek başına yazılmaz; çeldirici bağlamı |
| 3/1 | Y | K | ◆ | | 6458 md 55 kısmen | "iade yasak" sağduyu | 3/2 ile birlikte |
| 3/2 | Y | Ş | ◆ | evet | boş | göreli düşük | p1 #5 |
| 4/1 | O | K | | | TCK 94/4 (iştirak) | TCK bilgisi cevabı verir | yedek |
| 5/1-c | O | Ş, A | | evet | TCK 13 komşu (farklı açı) | "uygun görmesi hâlinde" kaydı ezber | p2 yedek |
| 5/2 | O | K | | | TCK 13 dolu | TCK bilgisi | yazılmaz |
| 6/1–2, 6/4 | D | Ş | | | boş | uluslararası usul | yazılmaz |
| 6/3 | O | M | ◆ | evet | Yakalama md 8 komşu | "kendi devletinin temsilcisi" sezgisi vatansız için yanlışa götürür (lehte) | p2 #2 |
| 7/1 | O | Sn | | evet | boş | "ya iade et ya yargıla" sezgisi | yedek |
| 7/2–3, 8, 9 | D | — | | | boş | adli yardım/iade teknik | yazılmaz |
| 10/1 | Y | K, M | ◆ | | boş | "polise eğitim" sağduyu; liste ezberi | p2 #3 |
| 10/2 | Y | Sn | ◆ | | boş | — | p2 #3'ün alternatif açısı |
| 11 | Y | K | ◆ | | boş | "gözden geçirme" sözcüğü sezilebilir | p1 #4 |
| 12 | Y | Ş, Sn | ◆ | evet | TCK 94 "şikâyet aranmaz" yanlış şık olarak | eşik sorulmaz (çeviri) | p1 #3 |
| 13 | Y | M, K | ◆ | evet | boş | "mağdur korunur" sezgisi tanığı unutturur (lehte) | p2 #4 |
| 14/1 | O | M, Sn | | evet | boş | "mirasçılar" sezgisi yanlışa götürür (lehte) | p2 #1 |
| 14/2 | D | K | | | boş | saklı tutma | yazılmaz |
| 15 | Y | İ, A | ◆ | evet | CMK 148/3 dolu (kural) | CMK bilgisi yanlışa götürür (lehte); en güçlü yuva | p1 #1 |
| 16/1 | O | K, A | ◆ | evet | boş | çeviri terimi; "özellikle" sözcüğü | p1 #6 (kök kilidi şart) |
| 17–24 | D | — | | | **dolu** | — | yazılmaz |
| 22/2, 22/5 | D | Ş | | | [350] yalnız varlık | Komite usulü; kolluk bağı yok | yazılmaz |
| 25–33 | D | — | | | [573] md 28 | son hükümler | yazılmaz |

### ESKHUS

| md | Değer | Açı | ◆ | [K→K] | Bankada | Varsayılan cevap / risk | Karar |
|---|---|---|---|---|---|---|---|
| 1, 3, 5 | D | K | | | MSHUS aynası | ayna; self-determinasyon öğretisi | yazılmaz |
| 2/1 | O | K, A | | | kuşak öğretisi | "ikinci kuşak = aşamalı" öğretisi cevabı verir | yedek |
| 2/2 | D | K | | | — | ayrımcılık listesi, ayna | yazılmaz |
| 2/3 | O | Ş, K | | evet | boş | "gelişmekte olan ülke" ibaresi sezilebilir | p1 #4 |
| 4 | O | Ş, A | | | boş | MSHUS md 4 (askıya alma) ve Anayasa md 13 ile karıştırma (lehte) | p1 #3 |
| 6, 7, 9, 11, 12, 15 | D | K | | | kuşak öğretisi | katalog ezberi; 7(a)(i) çeviri kusuru | yazılmaz |
| 8/1-a, 8/1-c | O | K, A | | | boş | MSHUS 22/2 ve AİHS 11/2 listeleri | p1 #2 |
| 8/1-d | O | Ş | | | grev kuşak sorularında | "yasalara uygun kullanılmak kaydıyla" sağduyu | yazılmaz |
| **8/2** | **Y** | M, İ, A | ◆ | evet | boş | MSHUS 22/2 bilgisi yanlışa götürür (lehte) | p1 #1 |
| 8/3 | D | K | | | — | ILO atfı; ayna (MSHUS 22/3) | yazılmaz |
| 10/1–2 | D | K | | | — | sağduyu | yazılmaz |
| 10/3 | O | M, Sn | ◆ kısmen (çocuk işçiliği) | evet | boş | sayı şıkları arasında tek nitel şık kalırsa kestirme | yedek |
| 13/1 | D | K | | | — | amaç listesi | yazılmaz |
| 13/2 | O | K, A | | | İHEB md 26 (grup D), Anayasa md 42 | "ilköğretim zorunlu ve parasız" herkesçe bilinir → yalnız orta/yüksek öğretim ayrımı | yedek |
| 13/3–4 | — | — | | | — | **Türkiye çekincesi** | yasak |
| 14 | D | S | | | — | sayı ezberi; çeviri kayması | yazılmaz |
| 16–22 | — | — | | | [348] | **bugün farklı uygulanan** | yasak |
| 23–31 | D | — | | | — | son hükümler, sayı/onay ezberi | yazılmaz |

---

## §5 Ayırt etme malzemesi

**İç hukuk ↔ Sözleşme (işkence).**

| Konu | İç hukuk (bankada ölçülmüş) | İşkenceye Karşı Sözleşme | Soruda kullanım |
|---|---|---|---|
| Fail | TCK 94/1: fail kamu görevlisi; 94/4: iştirak edenler de | md 1: görevlinin **teşviki, rızası veya muvafakatiyle** uygulanan fiil de tanıma girer | p1 #2 vakası |
| Amaç | TCK 94: amaç aranmaz | md 1: amaç unsuru var (ama çeviri kusurlu) | **kullanılmaz** |
| İşkenceyle alınan ifade | CMK 148/3: rıza olsa da delil olmaz (istisnasız); Anayasa 38/6 | md 15: kural + **bir istisna** | p1 #1 |
| Soruşturmanın başlaması | TCK 94: şikâyete bağlı değil (bankada yanlış şık) | md 12: ciddi sebep varsa derhal ve tarafsız soruşturma; md 13: şikâyet hakkı | p1 #3, p2 #4 |
| Yabancı yakalananın haberleşmesi | Yakalama Yön. md 8: büyükelçilik/konsolosluğa haber, yazılı karşı çıkmazsa | md 6/3: uyruğundaki devletin en yakın temsilcisi; vatansız için başka ölçüt | p2 #2 |
| Geri gönderme | 6458 md 4: işkence + insanlık dışı muamele + zulüm sebepleri | md 3: yalnız işkence tehlikesi; esaslı sebep; 3/2 değerlendirme ölçütü | p1 #5 (6458 adıyla şık yazılmaz; kök Sözleşme'ye kilitli) |
| Kötü muamele | TCK 96 eziyet (herkes fail olabilir) | md 16: işkenceye varmayan kötü muamele; kamu görevlisi bağı; 10–13'ün uygulanması | p1 #6 |

**Sözleşmeler arası (ESKHUS).**

| Konu | MSHUS (grup D) | AİHS | ESKHUS |
|---|---|---|---|
| Kısıtlanabilecek kişi grupları (örgütlenme) | md 22/2: silahlı kuvvetler, polis | md 11/2: silahlı kuvvetler, kolluk, devlet idaresi | md 8/2: silahlı kuvvetler, polis, devlet yönetimi — **ve hak kümesi grevi de içerir** |
| Örgütlenmede sınırlama sebepleri | md 22/2: ulusal güvenlik, kamu güvenliği, kamu düzeni, kamu sağlığı, genel ahlak, başkalarının hakları | md 11/2: benzer geniş liste | md 8/1-a, c: **yalnız** ulusal güvenlik, kamu düzeni, başkalarının hak ve özgürlükleri |
| Genel sınırlama | hak hak sınırlama + md 4 askıya alma | md 15 askıya alma | md 4: yasayla, hakların niteliğiyle bağdaştığı ölçüde, yalnız demokratik toplumda genel refahı artırma amacıyla |
| Yabancılar | — | — | md 2/3: gelişmekte olan ülkeler, yalnız ekonomik haklar |

**Ters ayırt etme riski** (bilmeyen aday şu sezgilerle doğruyu bulur):
- "işkenceyle alınan ifade hiçbir durumda kullanılamaz" (CMK) → p1 #1'de **yanlışa** götürür: iyi;
- "işkenceyi kamu görevlisi yapar" (TCK) → p1 #2'de yanlışa götürür: iyi;
- "işkence iddiasında devlet derhal soruşturur" → p1 #3'te doğruya götürür: risk; çeldiriciler aynı ciddiyette olmalı;
- "mağdur ölürse mirasçılar alır" → p2 #1'de yanlışa götürür: iyi;
- "polis sendika kuramaz/grev yapamaz" (Türk iç hukuku, 4688) → p1 #1 (ESKHUS) için **⚑ metin dışı**; şık "yasaktır" demez,
  "yasal kısıtlama getirilmesine engel değildir" düzeyinde kalır.

---

## §6 Kaçınılacaklar (BAĞLAYICI)

- **Çeviri kusuru:** CAT md 1'de amaç listesi, kast, görevlinin bizzat uygulaması; md 12'nin eşiği ("ciddi/makul
  sebep"); md 16'daki "diğer işkence biçimleri" terimi; md 19/4; md 33 dil sayısı. ESKHUS md 7(a)(i) ve md 14.
- **Bugün farklı uygulanan / metin dışı:** ESKHUS md 16–22 (ESK, İnsan Hakları Komisyonu; bugünkü CESCR, İnsan
  Hakları Konseyi, İhtiyari Protokol); CAT md 17/7 ve 18/5 (1992 değişikliği, durumu doğrulanamadı); CAT İhtiyari
  Protokolü, Alt Komite, ulusal önleme mekanizması, Avrupa CPT'si; Komite'nin genel yorumları ve içtihadı.
- **Çekince, beyan, onay, tarih:** Türkiye'nin CAT md 21–22 beyanları ve md 30/1 çekincesi, ESKHUS beyanları ve 13/3–4
  çekincesi; onay sayısı (CAT 20, ESKHUS 35), yürürlük süreleri (30 gün, 3 ay), fesih (bir yıl), kabul ve RG tarihleri.
  ESKHUS md 13/3–4 hiçbir biçimde sorulmaz.
- **Bankada dolu:** CAT Komitesi ve dört denetim yolu (md 17–24, 28); ESKHUS'un kimliği, kuşağı, "ikiz" niteliği,
  Komite'si; hak kataloğu ayrımı (MSHUS'ta olmayan hak); TCK 94–96 (fail, nitelikli hâller, zamanaşımı, şikâyet), TCK 13;
  CMK 148 (rıza, yasak usuller, savcının yeniden ifade alması, müdafisiz kolluk ifadesi); Yakalama Yön. md 8'in şartı.
  Bu değerler yeni soruda doğru şık olmaz; açıklama onları değeriyle yazmaz.
- **Sağduyu:** CAT md 2/2 ve 2/3 tek başına ("savaşta/emirle işkence yapılabilir mi"); md 1/1 son cümle tek başına;
  md 4/1; ESKHUS md 6, 7, 9, 10/1–2, 11, 12, 15 katalogları; md 8/1-d.
- **Ayna:** ESKHUS md 1, 3, 5, 8/3 (MSHUS md 1, 3, 5, 22/3); CAT md 2/2 (AİHS md 15, MSHUS md 4); 13/2-a (Anayasa md 42).
- **Öğreti:** kuşak, statü (negatif/pozitif/aktif), "ikinci kuşak haklar aşamalı gerçekleştirilir" yorumu, devletin
  "saygı-koruma-yerine getirme" yükümlülükleri, jus cogens, evrensel yetki kavramı, "non-refoulement" adı.
- **Biçim:** ızgara ya da eşleştirme (madde → hak); "aşağıdakilerden hangisi ESKHUS'ta / CAT'te düzenlenmiştir" kataloğu;
  iki belgeyi aynı soruda karşılaştıran kök (kök tek belgeye kilitlenir, öbür belge yalnız çeldirici kaynağıdır).

---

## §7 Parti önerisi

Sayılar TAVANDIR. Yuva kestirmesiz kurulamıyorsa boş kalır; yedekten doldurmak zorunlu değildir. Yuva satırları cevabı
yazmaz; doğru şık üreticinin metinden bulacağı unsurdur.

### `iskence-p1` kolluk çekirdeği (tavan 6; önerilen 5–6)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ md 15 istisna cümlesi (↔ CMK 148/3–4, Anayasa 38/6) | İ, A [K→K]. Koşul kökte: bir ifadenin işkence yapılarak alındığı tespit edilmiştir. Sorulan: Sözleşme'ye göre bu ifadenin delil olarak kullanılabileceği tek durum. | zor | CMK 148/3 ("hiçbir durumda", "rıza ile verilmiş olsa da" → ters çevrilmiş: "şüphelinin rızası varsa"); CMK 148/4 ("hâkim huzurunda doğrulanırsa"); md 7/2 türü ("delil ölçüleri gevşetilmeden"); "yalnız lehe delil olarak" | "Hiçbir durumda kullanılamaz" şıkkı **yazılmaz**: kök "kullanılabileceği durum" diye kurulursa bu şık sağduyuyla düşer, yazılırsa tartışma çıkar (Türkçe metin istisna içerir). Doğru şık özgün metnin "ifadenin alındığına dair" kaydıyla çelişmeyecek sözle yazılır (Metnin durumu md 15). | `5271-mevcut` md 148 dört soru (rıza) |
| 2 | ◆ md 1/1 aktör unsuru (↔ TCK 94/1, 94/4, 96) | K, V [K→K]. Kısa vaka (≤250 krkt, unvanlı): ağır acıyı veren kamu görevlisi değildir; bir kamu görevlisinin bu fiile ilişkin tutumu kökte verilir (teşvik, rıza ya da muvafakatten biri). Sorulan: fiilin Sözleşme'deki tanım bakımından niteliği. | orta/zor | TCK 94/1 sezgisi (fail görevli olmadıkça tanım dışı); TCK 96 (eziyet; Sözleşme kavramı değil → yalnız "Sözleşme kapsamı dışında kalır, iç hukuka bırakılmıştır" gibi yazılır); md 16 ("işkence derecesine varmayan muamele"); md 1/1 son cümle ("yasal yaptırım") | **Görevlinin acıyı bizzat verdiği vaka kurulmaz** (çeviri kusuru). Vakadaki amaç tek ve iki metinde ortak olanlardan seçilir (bilgi veya itiraf elde etme); "yıldırma", "zorlama", "kasten" yazılmaz. "Ağır" acı unsuru kökte açıkça verilir, yoksa md 16 ile ikinci doğru doğar. | `5237-mevcut` md 94 "yanlıştır" ve "özgü suç" soruları |
| 3 | ◆ md 12 (↔ md 13, TCK 94 şikâyet) | Ş, Sn [K→K]. Koşul kökte: işkence yapıldığına inanmak için sebep vardır, ancak kimse şikâyette bulunmamıştır. Sorulan: Taraf Devletin yükümlülüğü. | orta | md 13 ("şikâyet üzerine incelenir"); md 22/5-b ("iç hukuk yollarının tüketilmesi"); md 20/1 ("Komite'nin daveti üzerine"); md 6/2 ("ön soruşturma", yalnız tutulan kişi hakkında) | Eşik sözcüğü ("ciddi/makul") köke aynen ve tartışmasız biçimde yazılır, şıkta değişken olmaz. Doğru şıkkın iki niteliği (zaman ve tarafsızlık) çeldiricilerde de benzer ağırlıkla bulunmalı; "derhal ve tarafsız" tek başına ideal ses verir. | TCK 94 "muhakeme" sorusu (E şıkkı) |
| 4 | ◆ md 11 (↔ md 10/2, 19/1) | K. Doğrudan: tutulan kişilerin sorgulama kuralları, talimatları, yöntemleri ve uygulamaları ile gözaltı düzenlemeleri bakımından Taraf Devletin yükümlülüğü. | orta | md 19/1 ("dört yılda bir Komite'ye rapor"; değer açıklamaya yazılmaz); md 20 ("Komite'nin onayına/incelemesine sunma"); md 10/2 ("görev talimatlarına yasak hükmünün eklenmesi" — **yakın**, iki doğru riski); "kamuoyuna açıklama" | md 10/2 şıkkı yazılırsa iki doğru doğabilir (o da bir yükümlülüktür): kök yükümlülüğün **niteliğini** sorar ("… hakkında ne yapmakla yükümlüdür" + nesne kökte), 10/2 şık olarak yazılmaz. p2 #3 ile şık takımı ortak olmaz. | [184] (rapor dönemi) |
| 5 | ◆ md 3/2 (↔ 3/1, 6458 md 4) | Ş [K→K]. Koşul kökte: yetkili merciler bir kişinin iade edileceği devlette işkence tehlikesi bulunup bulunmadığını değerlendirmektedir. Sorulan: Sözleşme'nin bu değerlendirmede açıkça göz önünde tutulmasını istediği husus. | orta/zor | kişinin suç geçmişi, iade talebinin bir antlaşmaya dayanması (md 8/2), vatandaşlık bağı, kişinin sığınma başvurusu (⚑ — yalnız yanlış şık; Sözleşme'de yok ve yanlışlığı kesin olmalı) | "Tüm ilgili hususlar" kaydı yüzünden çeldirici "dikkate alınmaz" denemez; kök "açıkça anılan" diye kilitlenir. 6458 md 4'ün sebepleri (ırk, din, siyasi fikir) şık olursa "açıkça anılmamış" olması kesin olmalı. | `6458-mevcut` md 55 (A şıkkı) |
| 6 | ◆ md 16/1 ikinci cümle (↔ md 3, 14, 15, 4) | K, A [K→K]. Koşul kökte: işkence derecesine varmayan zalimane, insanlık dışı veya küçültücü muamele veya ceza. Sorulan: Sözleşme'nin bu fiillere de uygulanacağını **açıkça** belirttiği yükümlülük. | zor | md 3 (geri gönderme; en güçlü), md 15 (delil yasağı), md 14 (tazminat), md 4 (ceza kanununda suç sayma), md 5 (yetki) | "Özellikle" sözcüğü listeyi sınırlamaz: kök "açıkça belirttiği" demezse çeldiriciler kesin yanlış olmaz. Doğru şık md 10–13'ten **biri**; ikinci bir 10–13 yükümlülüğü şıkta yer almaz. "Diğer işkence biçimleri" yazılmaz. | — |

**Yedek (sırayla):**
- md 1/1 son cümle: yasal yaptırımların doğasından ya da uygulanmasından doğan acı (koşul → kural; sağduyu riski
  yüksek, yalnız güçlü çeldiriciyle).
- md 7/1: iade etmeyen devletin yükümlülüğü (çeldirici md 6/1 tutma, md 8/2 iade için hukuki temel). Kök çeviri
  ifadesini ("teemmül") kullanmaz.
- md 4/1: teşebbüs ve suç ortaklığı (TCK 94/4 bilgisi cevabı verir; zayıf).

**Dışarıda:** md 1/1 amaç ve kast, 1/2, 2, 5/2–3, 6/1–2, 6/4, 7/2–3, 8, 9, 14/2, 16/2, 17–33.

### `iskence-p2` mağdur ve tutulan kişi (tavan 4; önerilen 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | md 14/1 ikinci cümle (↔ 14/1 ilk cümle, 14/2) | M [K→K]. Koşul kökte: mağdur işkence sonucu ölmüştür. Sorulan: Sözleşme'ye göre tazminat almaya yetkili olanlar. | orta | "yasal mirasçılar" (en güçlü), "eşi ve çocukları", "birinci derece kan hısımları", "Taraf Devletin belirleyeceği kişiler" (14/2 türü) | Doğru şık metnin sözcüğünü ("muhtaçlar") aynen taşırsa yankı ve eski dil göze batar; anlamca eşdeğer ve doğal bir ifade seçilir. "Mirasçılar" ile doğru şık iç içe küme sayılabilir mi gözcü bakar. | — |
| 2 | ◆ md 6/3 (↔ Yakalama Yön. md 8) | M, Ş [K→K]. Koşul kökte: işkence suçunu işlediği iddia edilen **vatansız** bir kişi, Sözleşme'nin 6. maddesi uyarınca tutulmuştur (kökte madde numarası yazılmaz: "Sözleşme uyarınca tutulan"). Sorulan: haberleşmesine yardım edilecek temsilci. | orta | doğduğu devletin temsilcisi; son vatandaşı olduğu devletin; BM Genel Sekreteri; suçun işlendiği devletin; "yazılı olarak karşı çıkmazsa konsolosluğa haber" (Yakalama md 8; yalnız şık olarak değil, kökte vatansızlık bunu dışlar) | Kişi vatansız değilse cevap sağduyudur; vatansızlık kökte açık olmalı. Kapsam yalnız md 6/1 uyarınca tutulanlardır; kök "herhangi bir gözaltı" demez. | `yakalama-mevcut` md 8 |
| 3 | ◆ md 10 (↔ md 11) | K, M. Doğrudan ya da olumsuz kök: işkence yasağına ilişkin eğitim ve bilginin eğitim programlarına dahil edilmesi gereken kişiler; **ya da** 10/2: yasağın bu kişilerin görev ve yetkilerine dair kurallara/talimatlara dahil edilmesi. Üretici tek açı seçer. | orta | olumsuz kökte yanlış öğe metinde hiç anılmayan ve hiçbir okumayla "tutma, sorgulama veya muameleyle ilgilenebilecek kişi" sayılamayacak bir grup olmalı | Liste ezberi; "avukat", "hâkim", "savcı" yanlış öğe **yazılmaz** (kamu görevlisi ya da "ilgilenebilecek diğer şahıs" sayılabilir → iki okuma). "Sivil veya askerî" ayrımı doğru önermelerde korunur. p1 #4 ile aynı şık takımı kullanılmaz. | — |
| 4 | ◆ md 13 ikinci cümle (↔ md 12) | M [K→K]. Koşul kökte: bir kişi işkenceye maruz kaldığını iddia ederek şikâyette bulunmuştur. Sorulan: şikâyet ya da verilen ifade sonucunda kötü muamele veya yıldırmaya karşı korunması için önlem alınacak kişiler. | orta | "yalnız şikâyetçi"; "şikâyetçi ve müdafii"; "şikâyetçi ve aile üyeleri"; "tanıklar ve bilirkişiler" | p1 #3 (md 12) ile aynı partide değil; ikisi birlikte yazılırsa açıklamalar birbirinin cevabını vermesin. Bileşik şıkta ızgara kuralı (her öğe ≥2 şıkta). | — |

**Yedek:**
- md 5/1-c: yetki sebeplerinden hangisi Taraf Devletin takdirine bırakılmıştır (çeldiriciler 5/1-a ülke, gemi/uçak;
  5/1-b fail uyruğu; 5/2 bulunma + iade etmeme). TCK 13 bilgisi bu açıyı vermez; ama PAEM değeri O.

**Parti arası temas.** p1 #3 (md 12) ↔ p2 #4 (md 13): şıkları birbirinin doğrusunu taşımaz. p1 #4 (md 11) ↔ p2 #3
(md 10): biri yazıldıysa öbürünün şıkkında o yükümlülük yer almaz. p1 #6 (md 16) şık olarak md 10–13'ten birini
doğru tutar: p1 #3, p1 #4, p2 #3, p2 #4'ün cevaplarıyla kesişir; md 16'nın doğru şıkkı bu dört yuvanın **kökünde**
geçen yükümlülüklerden biri olmamalı ya da md 16 sorusu en sona bırakılıp kesişme gözcüye işaretlenmeli.

### `eskhus-p1` (tavan 4; önerilen 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Çeldirici kaynağı | Bilinen risk | Bankadaki en yakın soru |
|---|---|---|---|---|---|---|
| 1 | ◆ md 8/2 (↔ MSHUS md 22/2, AİHS md 11/2) | M, A [K→K]. Kök: Sözleşme'nin 8. maddesindeki hakların (sendika kurma, faaliyet, **grev**) kullanılmasına yasal kısıtlama getirilmesine engel olmadığı kişi grupları. Bileşik şık takımı (grup kümeleri) ya da "hangi grup açıkça anılmıştır". | orta/zor | MSHUS 22/2 kümesi (en güçlü); "bütün kamu görevlileri"; "yalnız silahlı kuvvetler"; "yargı mensupları" (**yazılmaz**: "devlet yönetimi"ne girip girmediği iki okumalı) | Türk iç hukukundaki polis sendika/grev yasağı (⚑) kökte ve açıklamada anılmaz; doğru şık "yasaklanır" demez. Grup D'nin MSHUS md 22/2 yuvasıyla **aynı şık takımı** kurulmaz (aşağıda temas). Bileşik şıkta ızgara kuralı. | — |
| 2 | md 8/1-a ve c sınırlama sebepleri (↔ MSHUS 22/2, AİHS 11/2, ESKHUS md 4) | K, A. Olumsuz kök: sendika kurma ya da sendikanın özgürce faaliyeti hakkına getirilebilecek sınırlamanın sebepleri arasında **sayılmayan**. | zor | Doğru önermeler 8/1-a'dan; yanlış öğe MSHUS 22/2'de olup ESKHUS 8'de olmayan **tek** sebep (diğeri şıkta yer almaz) | md 4'teki "genel refah" yanlış öğe yapılmaz (Sözleşme'de geçer; kök 8. maddeye kilitlenmezse ikinci okuma). Partinin tek olumsuz kökü. #1 ile aynı partide: #1'in şıkları sebep, #2'ninkiler grup taşımaz. | — |
| 3 | md 4 (↔ MSHUS md 4, Anayasa md 13) | Ş, A. Kök: Sözleşme'de tanınan hakların Devletçe sınırlanabilmesinin genel şartları; doğru şık md 4'ün unsurlarını birlikte taşır **ya da** olumsuz kökte yabancı öğe MSHUS md 4'ten (olağanüstü durumun resmen ilan edilmesi) gelir. #2 olumsuzsa bu doğrudan kurulur. | orta/zor | MSHUS md 4 (resmî ilan, durumun gerektirdiği ölçü); Anayasa md 13 (özüne dokunmama, ölçülülük; ⚑ Sözleşme'de yok → yalnız yanlış şıkta ve yanlışlığı kesin); md 8/1-a sebepleri | "Genel refah" ibaresi tek şıkta kalırsa göze batar; ölçülen unsur amaçtır, öteki unsurlar kökte verilebilir. md 8 sebepleriyle iki doğru doğmaması için kök "genel hüküm" ya da "Sözleşme'nin bütün hakları bakımından" der. | [502] (Anayasa md 13, farklı belge) |
| 4 | md 2/3 | Ş, K [K→K]. Kök: Sözleşme'nin yabancılara güvence altına alınacak haklar bakımından tanıdığı takdir yetkisi; sorulan unsur (kim / hangi haklar) üreticinin seçimi, tek unsur. | orta | "bütün Taraf Devletler"; "ekonomik, sosyal ve kültürel hakların tümü"; "yalnız olağanüstü hâlde"; "karşılıklılık şartıyla" | Kök "gelişmekte olan" ibaresini verirse cevap "hangi haklar" olur; vermezse "kim" olur — ikisi birlikte sorulmaz. Doğru şık metnin sözcüğünü yankılamamalı. | AİHS [27] (karşılıklılık; farklı belge) |

**Yedek (sırayla):**
- md 13/2 (b)–(c): orta ve yüksek öğretimin erişim ölçütleri (çeldirici İHEB md 26 "liyakat"; grup D ile temas
  kontrolü). (a) bendi (ilköğretim zorunlu ve parasız) doğru şık olmaz.
- md 10/3 son cümle: çocukların ücretli çalıştırılmasına ilişkin yaş sınırlarını kimin koyacağı. Sayı şıkları
  arasına tek nitel şık konmaz; bütün şıklar nitel kurulur.
- md 2/1: yükümlülüğün niteliği (aşamalı, mevcut kaynakların azamisi; çeldirici MSHUS md 2 "derhal"). Kuşak öğretisi
  cevabı verdiği için en zayıf.

**Dışarıda:** md 1, 2/2, 3, 5, 6, 7, 8/1-b, 8/1-d, 8/3, 9, 10/1–2, 11, 12, 13/1, 13/2-a, 13/2-d–e, 13/3–4, 14–31.

**Grup D ile temas (BAĞLAYICI).** MSHUS md 22/2 ve md 4 grup D'nin belgesidir; o grup bu hükümlerde yuva açarsa
eskhus-p1 #1/#3 ile **aynı ölçüm** olur. Orkestratör iki raporu yan yana koyup çakışan çiftten birini düşürmeli.
Öneri: kolluk sorusu ESKHUS md 8/2'den kurulsun (grev hakkını ve devlet yönetimini de kapsadığı için ayırt edicidir);
MSHUS 22/2 yalnız çeldirici kaynağı olsun. İHEB md 26 ↔ ESKHUS md 13/2 için de aynı kural.

---

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Kök:** "İşkenceye Karşı Sözleşme'ye göre," / "Ekonomik, Sosyal ve Kültürel Haklara İlişkin Uluslararası
   Sözleşme'ye göre," ile açılır (21-ek). Madde numarası yazılmaz. İki belgeyi kökte karşılaştırma yok.
2. **Terim:** bugünkü yerleşik terimler: "işkence derecesine varmayan zalimane, insanlık dışı veya küçültücü muamele
   veya ceza", "İşkenceye Karşı Komite" (yalnız gerekiyorsa; Komite kümesi kapalı), "İnsan Hakları Evrensel
   Beyannamesi". Çevirinin eski sözcükleri (muvafakat, teemmül, müeyyide, ızdırap) gerekiyorsa parantezle anılır.
3. **Çeviri kusurlu yerler:** CAT md 1 (amaç, kast, bizzat uygulama), md 12 eşiği, md 16 "işkence biçimleri",
   md 19/4, md 33; ESKHUS 7(a)(i), 14 — kök, şık ve açıklamaya girmez.
4. **İç hukuk:** TCK, CMK, 6458, Yakalama Yön. değerleri çeldirici olabilir; açıklama onları **varlığıyla** anar,
   değeriyle yazmaz. Türk iç hukukunda polis sendika/grev rejimi (⚑) hiçbir yerde yazılmaz.
5. **Sağduyu kalkanı:** işkence yasağı sorularında "yasak/haklı gösterilemez" yönündeki şık sağduyuyla bulunur;
   doğru şık hiçbir soruda "işkence hiçbir koşulda …" kalıbında olmaz. Her soruda en az bir çeldirici iç hukuktaki
   gerçek kuraldan ya da Sözleşme'nin komşu maddesinden gelir.
6. **Olumsuz kök:** iskence-p1 ve p2'de toplam en çok bir; eskhus-p1'de en çok bir.
7. **Vaka:** en çok iki (iskence-p1 #2 ve gerekirse p2 #2); 1–2 cümle, unvanlı, isimsiz.
8. **Doğru şık harfi:** `ih-ders` dağılımı A107 B140 C127 D108 E109 (B hafif fazla); yeni sorularda B'den kaçınılır.
9. **Beş şık;** dört şıklı yazılmaz (`ih-ders`'te 64 dört şıklı soru var; örnek alınmaz).

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (çeviri kusuru, ESKHUS md 16–22, çekince, onay/tarih, Komite, TCK/CMK'da ölçülmüş değer
   doğru şıkta)?
2. CAT md 1 sorusunda acıyı görevlinin **bizzat** verdiği okuma, ya da amaç/kast unsuru var mı? Vakada acının
   "ağır"lığı açık mı (md 16 ile ikinci doğru)?
3. md 15 sorusunda doğru şık, özgün metnin "ifadenin alındığına dair delil" kaydıyla çelişiyor mu?
4. md 16 sorusunda kök "açıkça" kilitli mi; ikinci bir md 10–13 yükümlülüğü şıkta mı?
5. md 3/2 ve md 10 sorularında yanlış öğenin yanlışlığı kesin mi ("tüm ilgili hususlar", "diğer şahıslar" iki okuma)?
6. ESKHUS md 8 sorularında MSHUS 22/2 ile iki doğru, "devlet yönetimi" kapsamı tartışması, iç hukuk sızıntısı var mı?
   Grup D'nin MSHUS yuvasıyla aynı şık takımı mı?
7. Kör çözüm: "işkence asla", "derhal ve tarafsız", "mirasçılar", "konsolosluk" sezgileriyle bulunan soru var mı?
8. Kalite gözcüsü `-benzer.txt`'te `ih-ders` [118], [184], [185], [350], [351], [573] ve `5271-mevcut` md 148,
   `5237-mevcut` md 94 sorularına ayrıca bakar.

---

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni — `mevzuat/iskence.txt` (RG 10/8/1988 resmî çeviri; "yazım ve baskı basıldığı gibi korunmuştur")**
1. **md 1/1 tanım kusurlu:** "kasten" yok; "yıldırma veya zorlama" amacı yok; "cezalandırmak" ile "bilgi/itiraf elde
   etmek" tek amaç gibi birleşmiş; görevlinin acıyı **bizzat** vermesi ("by") düşmüş. Ders, konu özeti ya da bilgi
   kartı bu metne dayanıyorsa tanım eksik anlatılıyor olabilir; kontrol edilmeli.
2. **md 19/4 anlam ters:** özgünde Komite yorumlarını yıllık rapora "dahil etmeye" karar verebilir; çeviride "dahil
   edilmemesine".
3. **md 33/1 İspanyolca eksik:** özgünde altı eşit geçerli dil; çeviride beş.
4. md 16/1 "diğer işkence biçimlerine" (özgünde "işkence yerine diğer kötü muamele biçimlerinin konularak").
5. md 15 istisnasının amaç kaydı ("ifadenin alındığına dair delil olarak") düşmüş.
6. md 17/1 Komite'nin adı "İşkencenin Önlenmesi Komitesi" (özgünde Committee against Torture; bankadaki sorular
   "İşkenceye Karşı Komite" diyor; CPT ile karışır).
7. md 12 "reasonable ground" → "ciddi sebepler" (eşik yükselmiş).
8. md 7/1 "teemmül ettikten sonra" (özgünde "5. maddede öngörülen hâllerde").
9. md 17/7 ve 18/5: 1992 değişikliğinin yürürlük durumu **doğrulanamadı**.
10. Başlangıçta "Anlaşması"/"Andlaşması" tutarsızlığı; md 16/2 "Bu Anlaşma".

**Banka metni — `mevzuat/eskhus.txt` (RG 11/8/2003)**
1. md 7(a)(i) "eşit değerde iş" kavramı düşmüş ("eşit işlere").
2. md 14 "hazırlamak ve kabul etmek" → "uygulamak ve kabul etmek".
3. md 10 girişinde yüklem iki kez ("kabul ederler").
4. md 16–22 bugün farklı işliyor (CESCR, İnsan Hakları Konseyi); metinle değil uygulamayla ilgili not — bu maddelere
   dayanan özet/kart varsa güncel durumu yansıtmayabilir.

**Bankadaki sorular (`ih-ders-sorulari.txt`, bilgi)**

| Soru | Bulgu | Öneri |
|---|---|---|
| [348] ESK Haklar Komitesi "18 üye, 4 yıl, ESK seçer, yılda en az iki kez Cenevre" | Komite Sözleşme'yle değil ESK kararıyla kuruldu; doğru şık (E) doğru. Öteki önermeler metin dışı (⚑) ve güncellik denetimi yapılmadı. | bilgi |
| [184] D/E ve [351] E "yaptırım olarak kamuoyuna açıklama" | Doğru (Sözleşme'de böyle bir yaptırım yok); md 19/4 çevirisi ters olduğu için açıklama metne dayanıyorsa yanıltıcı olabilir. | açıklama kontrolü |
| [573] D "Komite yılda iki kez Cenevre'de toplanır" | Metinde yok (md 18/4 "çalışma kurallarında öngörülen zamanlarda"); yanlış şık değil, doğru önerme olarak duruyor → metin dışı bilgi. | bilgi |
| [185] E "6 ay içinde rapor" (doğru cevap: yanlış önerme) | Metin 12 ay der; tutarlı. | dokunulmaz |
| [180], [343], [348], [350], [573] vb. | Komite adı bankada "İşkenceye Karşı Komite"; banka metni "İşkencenin Önlenmesi Komitesi" der. | bilgi |
| `ih-ders` genelinde 64 dört şıklı soru | beş şık kuralı | hatırlatma |
