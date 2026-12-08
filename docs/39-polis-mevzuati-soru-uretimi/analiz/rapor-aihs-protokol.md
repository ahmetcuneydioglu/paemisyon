# AİHS ek protokolleri (1, 4, 6, 7, 12, 13, 16): sınav ve kaynak analizi

Doc 39, tur 23, grup P, 3 Ara 2026. Analist raporu; soru yazılmadı, yuva önerildi. Kaynaklar:
- `mevzuat/aihs.txt` satır 694–1277: Ek 1 No.lu Protokol (`Ek P-1`…`Ek P-6`), `P4-1`…`P4-7`, `P6-1`…`P6-9`, `P7-1`…`P7-10`, `P12-1`…`P12-6`, `P13-1`…`P13-8`, `P16-1`…`P16-11`;
- asıl komşu banka `ih-ders-sorulari.txt` (591 soru) ve `aihs-mevcut-sorular.txt` (73 soru, hepsi `[md ?]`; ih-ders'in AİHS konusu alt kümesi); blok ayrıştırıcıyla anahtar sözcük araması (scratchpad `analist-t23-p/ara.py`);
- ayna tabanlar: `anayasa-mevcut-sorular.txt` (md 10, 23, 38, 41, 67), `5271-mevcut-sorular.txt` (md 223, 272, 286, 311), `5237-mevcut-sorular.txt` (md 9; ek tarama), `6458-mevcut-sorular.txt` (sınır dışı; ek tarama), `mshus.txt` md 12, 13, 14/5–7 (tur 21 ayna metni; `mshus-mevcut-sorular.txt` boş);
- tur 21 gözcü kararları (`denetim/tur21-d-gozcu.json`): MSHUS md 13, 10, 14/3-g, 22/2 RED gerekçeleri bu grubun eleme ölçütüdür;
- resmî korpus (`stil-cikmis.txt`, `analiz/resmi-polis-mevzuati.txt`, `resmi-idare-personel.txt`): "Avrupa", "İnsan Hak" taraması → AİHS ve protokolleri **0 resmî soru** (yalnız TBMM İnsan Hakları Komisyonu anılıyor).

Özgün metin: echr.coe.int `convention_ENG` (Convention + Protokoller, 15. Protokol işlenmiş baskı) indirildi (HTTP 200, PDF 1,36 MB), `pdftotext` ile metne çevrildi (`analist-t23-p/conv_raw.txt`). Erişim sorunu yok. Karşılaştırma madde madde, gözle yapıldı. Kök, şık, dil ve YZ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

## 0. Özet

| Protokol | Bankada (protokol adıyla) | Madde içeriğini ölçen | Asıl ayna taban | Yuva |
|---|---|---|---|---|
| Ek 1 (mülkiyet, eğitim, seçim) | [5] (mülkiyet ana metinde yok), [548] (serbest seçim ek protokolde; DÖRT ŞIKLI) | 0 | Anayasa 35, 42, 67 | 1 (P1-3) |
| 4 (borç hapsi, dolaşım, sınır dışı) | 0 (MSHUS [347] "borç nedeniyle hapis" şıkkı) | 0 | Anayasa 23 (≈10 soru), 38/8 | 1 (P4-2/3) |
| 6 ve 13 (ölüm cezası) | [30] (savaş hâli hariç → 6), [31] (tamamen → 13) | 0 (numara ölçümü) | Anayasa 38 (kaldırılış yılı) | 0 |
| 7 (sınır dışı usulü, iki derece, tazminat, ne bis in idem, eşler) | 0 | 0 | CMK 286, 311, 141–144; TCK 9 (≈6 soru); MSHUS 13, 14/5–7 | 2 (P7-2/2, P7-4/3) |
| 12 (genel ayrımcılık yasağı) | 0 (6701 soruları ayrı kanun) | 0 | AİHS md 14 (G grubu) | 1 (P12-1) |
| 16 (danışma görüşü) | 0 ("danışma görüş" 0 isabet); md 47 için [65], md 36/3 için [72] | 0 | AİHS md 47–49 (M grubu) | 1 (P16-1) |

- **Banka bu kümeyi yalnız numara ve katalog düzeyinde soruyor:** hangi hak ana metinde yok ([5]), hangi hak ek protokolde ([548]), ölüm cezasını hangi protokol kaldırdı ([30], [31]), Mahkeme'yi kuran/değiştiren protokol ([8], [32], [53]), başvuru süresini dört aya indiren protokol ([1], [6], [115]), protokol sayısı ([23]). **Hiçbir soru bir protokol maddesinin lafzını ölçmüyor.** Resmî korpusta (PAEM, Misyon, İçişleri, GYS) AİHS hiç yok; PAEM İnsan Hakları bloğu (10 soru) AİHS'i kurum/organ/başvuru düzeyinde soruyor.
- **Kolluk bağı.** Yüksek: P7-2 (ceza yargılamasında kanun yolu), P7-4 (ne bis in idem; olağanüstü hâl), P4-2/3 (dolaşıma sınırlama amaçları). Orta: P12-1, P16 (AYM/Yargıtay–AİHM ilişkisi; Türkiye taraf değil, ama soru lafzı ölçer). Düşük: P1-1/2/3, P7-5, P6/P13 (Türkiye'de ölüm cezası yok, bankada tükenmiş).
- **Ayna çok güçlü.** P4-1 (Anayasa 38/8), P4-3 (Anayasa 23 son fıkra), P7-5 (Anayasa 41), P7-4/1 "aynı devlet" unsuru (TCK 9 — bankada ≈6 soru "yabancı ülkede hüküm verilse de Türkiye'de yeniden yargılanır") cevabı iç hukuktan verir: yuva yok.
- **Çeviri.** P6-3, P7-1/2, P7-3 ve P7-4/1'de anlam kayması bulundu (Metnin durumu); bu cümlelerde yuva yok. P7-1 ayrıca tur 21'de MSHUS md 13 aynasının RED gerekçesiyle (en genel güvence / hukuk devleti varsayılanı) aynı tuzağı taşıyor.
- **Dürüst sayım: 6 yuva** (`aihs-p-p1` 3, `aihs-p-p2` 3) + yedek. **Beklenen KABUL 3–4.** En riskli iki yuva P7-4/3 (md 7 benzerliği sezgisi) ve P16-1 ("mahkemeye mahkeme sorar" sezgisi); kör çözücü ≥ %40 verirse boş kalır.
- **Gruplar arası temas:** P7-4/3 ↔ G md 15/2; P4-2/3 ↔ G md 8/2, 10/2, 11/2 (çeldirici kaynağı); P12-1 ↔ G md 14; P16-1 ↔ M md 47–49.

## Metnin durumu (BAĞLAYICI)

mevzuat.gov.tr bu belge için kaynak değildir (23-ek). Karşılaştırma echr.coe.int İngilizce özgünle yapıldı. Protokol metinlerinde son üç yılda değişiklik yok: 11. Protokol (1998) sonrası madde atıfları (Sözleşme md 15, 56, 57) banka metnine işlenmiş; 16. Protokol 1 Ağu 2018'den beri yürürlükte, metni değişmedi; 15. Protokol yalnız Sözleşme ana metnini (md 35 vb.; M grubu) değiştirdi. **Risk değişiklik değil çeviridir.**

| Yer | Banka (resmî Türkçe) | İngilizce özgün | Etki |
|---|---|---|---|
| P6-3 | "Sözleşme'nin 15. maddesine dayanılarak bu Protokol'ün hükümleri **ihlal edilemez**." | "No **derogation** from the provisions of this Protocol shall be made under Article 15" | askıya alma yasağı "ihlal yasağı"na dönmüş (P13-2 doğru: "askıya alınamaz"). P6-3 hiçbir şıkta/açıklamada dayanak olmaz |
| P7-1/2 | "1. **maddenin** a, b ve c bentlerinde öngörülen haklarını **kullanmadan** sınır dışı edilebilir" | "expelled **before the exercise** of his rights under **paragraph** 1.(a), (b) and (c)" | haklar ertelenir, ortadan kalkmaz; çeviri "hiç kullanmadan" okumasına açık; "madde" ↔ "fıkra" biçim kusuru. **P7-1/2'de yuva yok** |
| P7-3 | "yeni veya yakın zamanda keşfedilmiş bir **delilin** … göstermesi **veya kişinin affedilmesi nedeniyle** cezai kararın iptal edilmesi"; "bilinmeyen delilin açıklanmamış olmasının" | "reversed, **or he has been pardoned, on the ground that** a new or newly discovered **fact** shows conclusively …"; "non-disclosure of the unknown fact **in time**" | özgünde af da yeni olguya dayanmalı; çeviride af bağımsız sebep gibi. "fact" → "delil"; "zamanında" düşmüş. **P7-3'te yuva yok** |
| P7-4/1 | "yeniden yargılanamaz veya **mahkum edilemez**" (başlık: "cezalandırılmama") | "tried or **punished** again" | punished ≠ mahkûm edilmek. 4/1'de "mahkûmiyet–cezalandırma" ayrımı şıkka girmez |
| P7-4/2 | "yeni veya yakın zamanda ortaya çıkarılan **delillerin**" | "evidence of new or newly discovered **facts**" | anlam yakın; "delil–olgu" ayrımı şıkka girmez |
| P7-4/3 | "Sözleşme'nin 15. maddesi çerçevesinde bu madde ile derpiş olunan yükümlülüklere aykırı hiçbir tedbir alınamaz." | "No derogation from this Article shall be made under Article 15" | anlamca örtüşür; "derpiş" eski dil, şıkta "öngörülen" yazılır. **Yuva açılabilir** |
| P1-1 2. paragraf | "mülkiyetin **kamu yararına** uygun olarak kullanılmasını"; "**para cezalarının** ödenmesini" | "in accordance with the **general interest**"; "**penalties**" | 1. paragrafın "public interest"iyle aynı sözcük; "penalties" daralmış. P1-1'de yuva yok (zaten içtihat alanı, §6) |
| P16-1/1 | "yorumlanması **ve** uygulanmasıyla ilgili ilke sorunları" | "interpretation **or** application" | küçük; kökte "yorumlanması veya uygulanması" yazılır |
| P16-2/3 | "kendiliğinden resen dahildir" | "shall include ex officio" | tekrar; yuva yok |
| P4-2/3 | "sağlık **ve** ahlakın" | "health **or** morals" | anlam farkı yok; şıkta ikisi ayrı öğe yazılmaz (tek öğe) |
| P4-2/3, P12-1, P1-3, P7-2, P16-1/1–2 | — | — | **satır satır örtüşüyor**; yuva maddeleri |

- P1-2, P1-3, P4-1, P4-2/1–2–4, P4-3, P4-4, P6-1/2/4, P7-1/1, P7-2, P7-5, P12-1, P13-1/2/3, P16-1, P16-3/4/5 özgünle anlamca örtüşüyor.
- **Türkiye'nin taraf olmama durumu (4, 12, 16), P1-2'ye çekincesi, P7 beyanları** metinde yok; soru konusu olmaz (23-ek tuzak 2).
- Yazım/biçim: "yürürlülüğe" (aihs.txt 1016), "sözkonusu" (1181, 1214), "suretiyle ;", "tevdiini ;" (1231, 1263) boşluklu noktalı virgül; P16 maddelerinin başlığı yok; P4-7 başlığı büyük harf ("İMZA VE ONAY"). Şık ve açıklamada düzgün yazım kullanılır.

## §1 Resmî sorular

Resmî korpusta AİHS protokolleri adıyla geçen soru **yok**. Kalite ölçütü AİHS ve Anayasa çıkmış sorularının kalıbıdır (`rapor-polis-mevzuati.md` §2–§7; `rapor-iheb-mshus.md` §1).

## §2 Bankada ölçülenler (yeniden sorulmaz)

| Küme | Banka soruları (grep kanıtı) | Ölçülen açı | Bu turda etkisi |
|---|---|---|---|
| Protokol kataloğu | [5] ("ana metinde yer almaz": mülkiyet ✔), [548] ("ek protokollerle güvence": serbest seçim ✔; 4 şıklı) | hangi hak hangi metinde | **katalog sorusu yazılmaz** ("hangisi Ek 1/4/7'de yer alır") |
| Ölüm cezası protokolleri | [30] (savaş hâli hariç → 6), [31] (tamamen → 13); Anayasa md 38 (2004'te kaldırıldı; "savaş ve terör dışında verilemez" yanlış) | numara, kapsam farkı | **P6/P13 tükenmiş**: 6 ↔ 13 ayrımı, P6-2 savaş istisnası, P13-1 |
| Değiştirici protokoller | [1] [6] [115] (15 → dört ay), [8] (14), [32] [53] (11 kurdu) | numara/tarih | kapsam dışı (bankada metni yok) |
| Protokol sayısı | [23] (16) | sayı | yasak (ezber) |
| Danışma görüşü (md 47) | [65] (Bakanlar Komitesi istemiyle görüş veren organ: Büyük Daire ✔) | md 31/b + 47 | P16-2/2 "Büyük Daire verir" **ölçülmüş sayılır**; [65]'teki "Bakanlar Komitesi istemi" P16-1 yuvasında güçlü çeldirici kaynağıdır |
| Komiser'in katılma hakkı | [72] (Daire/Büyük Daire davalarında yazılı görüş ve duruşma hakkı: İnsan Hakları Komiseri ✔; md 36/3) | md 36/3 | **P16-3 Komiser hakkı ölçülmüş sayılır**: P16-3'te yuva yok |
| Beş yargıçlı kurul | [64] D (Büyük Daire'ye gönderme kurulu) | md 43/2 | P16-2/1 "beş yargıç" yuva olmaz |
| Borç hapsi | MSHUS [347] D ("Borç nedeniyle hapis cezası yasağı" doğru öğe); Anayasa md 38 ("yalnızca sözleşmeden doğan bir yükümlülüğü yerine getirememesinden dolayı özgürlüğünden alıkonulamaz" D şıkkı) | Anayasa 38/8 | **P4-1 ayna; yuva yok** |
| Yerleşme ve seyahat | Anayasa md 23 ≈10 soru (sınırlama amaçları: suç işlenmesini önleme, sosyal ve ekonomik gelişme, sağlıklı kentleşme, kamu mallarını koruma; seyahat: suç soruşturması/kovuşturması; yurt dışına çıkma; "vatandaş yurda girme hakkından yoksun bırakılamaz") | Anayasa 23 | P4-3 **ayna; yuva yok**. P4-2/3 yuvasında Anayasa 23 değerleri şıka girmez (ikinci doğru; §6) |
| Yabancı ülkede hüküm | TCK md 9 ≈6 soru ("Türkiye'de yeniden yargılanır" ✔) | TCK 9 | P7-4/1 "aynı devletin yargı yetkisi" unsuru **cevabı TCK'dan alır; yuva olmaz** |
| Kanun yolu | CMK md 272, 286 (8 soru: kesinlik sınırları, temyiz edilemeyen BAM kararları) | iç hukuk | P7-2 ölçümü yok; CMK 286/2-d çeldirici bilgisidir (§5) |
| Yargılamanın yenilenmesi | CMK md 311, 318, 320 (≈23 soru; AİHM ihlal kararı + bir yıl) | iç hukuk | P7-4/2 yeniden açma sebepleri **ayna; yuva yok** |
| Sınır dışı | 6458 md 53, 55, 57 (6 soru) | iç hukuk | P7-1/P4-4 bankada yok, ama 6458 alışkanlığı (idari karar, yargı yolu) tur 21 MSHUS 13'ü düşürdü |
| Ayrımcılık | 6701 tanımları [166] [167] [311] [447]–[449] [578], türleri [312] [313], kapsam dışı işlemler [314] [315] | 6701 | P12-1 ölçümü yok; 6701 terimleri (doğrudan/dolaylı/çoklu ayrımcılık) P12 şıkkına girmez (metinde yok) |

Aranıp 0 isabet verenler (boş küme): "danışma görüş", "en yüksek mahkeme", "iki dereceli / üst mahkeme / temyiz" (AİHS bağlamında), "adli hata", "aynı suç / iki kez", "sınır dışı" (madde içeriği), "toplu(ca)", "ikamet / serbest dolaşım" (AİHS bağlamında), "eşler", "uluslararası hukukun genel ilkeleri", "gizli oy / makul aralık".

## §3 Değer tablosu (yalnız aday maddeler)

Değer: Y yüksek (ceza muhakemesi, olağanüstü hâl, kolluk işlemine sınır), O orta, D düşük (yuva yok). ◆ = protokole özgü fark.

| Madde | Hüküm | Değer | Bankada | Not |
|---|---|---|---|---|
| ◆ P7-2/2 | iki dereceli yargılanmanın istisnaları | Y | yok | MSHUS 14/5'te istisna yok; CMK 286/2-d ters yönde |
| ◆ P7-4/3 | ne bis in idem'e olağanüstü hâlde aykırı tedbir yasağı | Y | yok ([118] yalnız md 15/2) | G md 15 temas |
| P7-4/1 | aynı devletin yargı yetkisi | Y | TCK 9 dolu | ayna; yuva yok |
| P7-4/2 | yeniden açma sebepleri | O | CMK 311 dolu | ayna + çeviri ("delil") ; yuva yok |
| ◆ P4-2/3 | dolaşım/ikamet/terk sınırlama amaçları | Y–O | yok (Anayasa 23 farklı liste) | md 8/2, 10/2 ile fark |
| P4-2/1–2, 2/4 | usulüne uygun bulunma şartı; belli yerlerde kamu yararı | O | yok | yedek |
| P4-3 | vatandaşın sınır dışı edilmemesi, girme hakkı | O | Anayasa 23 dolu | ayna; yuva yok |
| P4-4 | yabancıların toplu sınır dışı yasağı | O | yok | tek cümle, sağduyu ("toplu" yasağı); içtihat tanımı; yuva yok |
| P4-1 | borç hapsi yasağı | D | Anayasa 38, [347] | ayna |
| ◆ P12-1 | ayrımcılık yasağının kapsamı (hukuken tanınan her hak) ve kamu makamı | O | yok | md 14 ile fark; G temas |
| ◆ P16-1/1–2 | danışma görüşü isteyebilecek merci; derdest dava şartı | O | yok | md 47 ile fark; M temas |
| P16-2/1–2, P16-3 | kurul, Büyük Daire, Komiser | D | [64] [65] [72] | ölçülmüş sayılır |
| P16-4/3, P16-5 | tebliğ, bağlayıcı olmama | D–O | yok | "bağlayıcı değil" sağduyu; 4/3 yedek (P16-1 ile sızıntı) |
| ◆ P1-3 | serbest seçimlerin metindeki nitelikleri | O | [548] (yalnız katalog) | Anayasa 67/2 ile fark |
| P1-1 | mülkiyetten yoksun bırakma koşulları | D–O | [5] (katalog) | içtihatla dolu (tazminat, adil denge); yuva yok |
| P1-2 | eğitim hakkı; ana-babanın dini ve felsefi inançları | D | katalog | kolluk bağı yok; yedek |
| P7-1/1 | yabancının sınır dışı edilmesinde usul güvenceleri | O | yok | MSHUS 13 dersi (en genel güvence kestirmesi); 1/2 çeviri; yuva yok |
| P7-3 | adli hata tazminatı | O | CMK 141–144 dolu | çeviri kayması; yuva yok |
| P7-5 | eşler arasında eşitlik | D | Anayasa 41 | ayna |
| P6, P13 | ölüm cezası | D | [30] [31] | tükenmiş |

## §5 Ayırt etme malzemesi (çeldirici kaynakları; metinden)

- **İki dereceli yargılanma.** P7-2/1: mahkûmiyet **ya da** ceza hükmünün daha yüksek bir mahkemece yeniden incelenmesi; kullanılması ve gerekçeleri yasayla düzenlenir. P7-2/2 üç istisna: (i) yasada düzenlenmiş hâliyle önem derecesi düşük suçlar, (ii) ilk derece olarak en yüksek mahkemede yargılanma, (iii) beraat kararına karşı başvuru üzerine verilen mahkûmiyet. MSHUS 14/5: aynı hak, **istisnasız**. CMK 286/2-d: "İlk defa bölge adliye mahkemesince verilen … mahkûmiyet kararları hariç" — iç hukuk ilk kez üst mahkemede verilen mahkûmiyeti temyize açık tutar; kolluk adayının iç hukuk sezgisi (iii)'ü "istisna olamaz" diye eler (lehte).
- **Askıya alınamayan hükümler.** Sözleşme 15/2: md 2 (meşru savaş fiilleri hariç), 3, 4/1, 7. Protokollerde ayrıca: P6-3, P13-2 (ölüm cezası), P7-4/3 (ne bis in idem). P7'nin öteki dört hakkında (1, 2, 3, 5) böyle bir hüküm **yok**. MSHUS 4/2 listesinde 14 (dolayısıyla 14/5 ve 14/7) yok.
- **Sınırlama amaçları (AİHS içi).** P4-2/3: ulusal güvenlik, kamu emniyeti, kamu düzeninin korunması, suç işlenmesinin önlenmesi, sağlık, ahlak, başkalarının hak ve özgürlükleri; P4-2/4: yalnız 1. fıkra hakları için, belli yerlerde, kamu yararı. md 8/2'de ek olarak **ülkenin ekonomik refahı**; md 10/2'de ek olarak **toprak bütünlüğü**, başkalarının şöhreti, gizli bilgilerin yayılmasının önlenmesi, yargı erkinin yetki ve tarafsızlığı; md 9/2 ve 11/2 P4-2/3'ün alt kümesidir. MSHUS 12/3: ulusal güvenlik, kamu düzeni, kamu sağlığı, genel ahlak, başkalarının hakları (suçun önlenmesi ve kamu emniyeti yok). Anayasa 23: yerleşmede suç işlenmesini önleme, sosyal ve ekonomik gelişme, sağlıklı ve düzenli kentleşme, kamu mallarını koruma; seyahatte suç soruşturması ve kovuşturması, suç işlenmesini önleme; yurt dışına çıkmada vatandaşlık ödevi, suç soruşturması/kovuşturması.
- **Ayrımcılık yasağı.** md 14: "Bu Sözleşme'de tanınan hak ve özgürlüklerden yararlanma"; sebepler: cinsiyet, ırk, renk, dil, din, siyasal veya diğer kanaatler, ulusal veya toplumsal köken, ulusal bir azınlığa aidiyet, servet, doğum, herhangi başka bir durum. P12-1/1: "Hukuken temin edilmiş olan tüm haklardan yararlanma"; sebep listesi md 14 ile **aynı** (ulusal azınlık, servet, doğum, diğer statü ikisinde de var). P12-1/2: hiçbir kamu makamınca ayrımcılığa maruz bırakılmama. → P12'nin metinden çıkan farkı kapsamdır (ve 1/2'nin kamu makamı cümlesi); sebep listesi fark değildir.
- **İki danışma görüşü düzeni.** md 47: isteyen **Bakanlar Komitesi** (oy çokluğuyla, 47/3); konu Sözleşme ve protokollerin yorumuna ilişkin hukuki meseleler, **hakların içeriği ve kapsamı hariç** (47/2); yetkiyi Mahkeme belirler (48); görüş Bakanlar Komitesi'ne bildirilir (49/3). P16: isteyen Taraf'ın md 10 bildirimiyle belirlediği **en yüksek mahkemeler veya yargı kurumları**; konu **hak ve özgürlüklerin** yorumlanması veya uygulanmasıyla ilgili ilke sorunları; yalnız **önlerinde derdest bir dava** çerçevesinde; gerekçe ve davanın hukuki/olgusal arka planı sunulur; kabulüne Büyük Daire'nin beş yargıçlı kurulu karar verir, ret gerekçeli; görüşü Büyük Daire verir; Komiser ve ilgili Taraf'ın yazılı görüş/duruşma hakkı, öteki Taraf ve kişiler Başkan'ın davetiyle; görüş gerekçeli, ayrık görüş hakkı, isteyen mahkemeye ve Taraf'a tebliğ, yayımlanır, **bağlayıcı değildir**.
- **Serbest seçim.** P1-3: makul aralıklarla, gizli oyla, halkın kanaatlerinin özgürce açıklanmasını sağlayacak şartlar içinde, yasama organının seçilmesinde. Anayasa 67/2 (ayna): serbest, eşit, gizli, tek dereceli, genel oy, açık sayım ve döküm; 79: yargı yönetim ve denetimi. P1-3'te **eşit, genel, tek dereceli, açık sayım ve döküm, yargı denetimi yok**.

## §6 Kaçınılacaklar (BAĞLAYICI)

- **İçtihat (EN BÜYÜK TUZAK).** P1-1'in "üç kuralı", tazminat zorunluluğu, adil denge/ölçülülük; P1-3'ten çıkarılan genel/eşit oy, aday olma hakkı, seçim sistemi takdir payı; P1-2'nin yorumu; P4-4'te "toplu sınır dışı"nın tanımı; P7-4'te "aynı suç" (idem) ölçütü ve idari yaptırımların "ceza" sayılması; P7-2'de "önem derecesi düşük"ün kapsamı; P12'de dolaylı ayrımcılık ve pozitif tedbir; P16'da kurulun kabul ölçütleri. Ne doğru şık ne çeldirici ne açıklama dayanağı olur.
- **Onay durumu:** "Türkiye bakımından", Türkiye'nin 4/12/16'ya taraf olmaması, P1-2 çekincesi, P7 beyanları, imza/onay/yürürlük tarihleri, P16'nın Türkiye'de yürürlükte olmaması.
- **Tükenmiş (§2):** protokol numarası ve katalog soruları; P6/P13 (6 ↔ 13 ayrımı, savaş istisnası, ölüm cezası); P16-2/2 Büyük Daire, P16-2/1 beş yargıç, P16-3 Komiser.
- **Çeviri sorunlu (Metnin durumu):** P6-3, P7-1/2, P7-3, P7-4/1 ("mahkûm edilemez"/"cezalandırılamaz" ayrımı), P7-4/2 ("delil"/"olgu"), P1-1 2. paragraf. Doğru şık, çeldirici ya da açıklama dayanağı olmaz.
- **Ayna (cevabı iç hukuktan ya da bankadan alır):** P4-1 (Anayasa 38/8, [347]); P4-3 (Anayasa 23 son fıkra); P7-4/1 "aynı devlet" (TCK 9); P7-4/2 (CMK 311–314); P7-3 (CMK 141–144); P7-5 (Anayasa 41); P1-2 birinci cümle; P7-1 (6458 + tur 21 MSHUS 13 RED'i).
- **Usul/örgüt (yuva açılmaz):** bütün ülkesel uygulama, Sözleşme ile bağlantı, imza/onay, yürürlük, saklama maddeleri; P6-4, P13-3, P16-9 (çekince yasağı); P16-6…P16-11; P16-2/3 (ulusal yargıç); P6-2 bildirim mercii (Genel Sekreter varsayılan merci kestirmesi; tur 21 MSHUS 4/3 ROTUS dersi).
- **İki okumalı / ikinci doğru:**
  - P4-2/3 yuvasında **Anayasa 23 değerleri** (suç soruşturması ve kovuşturması, sosyal ve ekonomik gelişme, sağlıklı kentleşme, kamu mallarını koruma, vatandaşlık ödevi) ve md 10/2'nin öteki değerleri (şöhret, gizli bilgi, yargı erki) şıkka girmez: hepsi P4-2/3'te "sayılmamış"tır, ikinci doğru doğar. "Kamu yararı" da girmez (2/4'te var; ikinci okuma). Şıklardaki tek "sayılmamış" öğe §5'teki iki adaydan (ekonomik refah, toprak bütünlüğü) **yalnız biri**dir.
  - P7-2 yuvasında suçun/cezanın ağırlığına dayanan hiçbir çeldirici yazılmaz (adli para cezası, kısa süreli hapis, kabahat, şikâyete bağlı, uzlaşmaya tabi, basit yargılama/seri muhakeme): "önem derecesi düşük suçlar" istisnasına okunur. P7-2/2'nin üç istisnasından doğru şık olmayan ikisi şıkka girmez.
  - P12-1 yuvasında "kamu makamı" (1/2) ile kapsam (1/1) aynı soruda "md 14'ten farkı" diye ikisi birden sorulmaz: ikisi de md 14'te yok.
  - P1-3 yuvasında Anayasa 67/2 ve 79'dan **yalnız bir** değer şıkka girer; "genel oy" ve "eşit oy" seçilmez (içtihat bu ilkeleri maddeye okur: tartışmalı); "açık sayım ve döküm" de seçilmez ("gizli oy" ile zıtlık görünümü kestirme açar).
  - P16-1 yuvasında "derdest dava" kökte yazılmaz (merciyi verir); P16-4/3 (tebliğ: "talepte bulunan mahkeme") aynı partide yazılmaz (cevabı verir).
- **Sağduyu:** P6-1, P13-1, P4-4, P16-5 ("danışma görüşü bağlayıcı değildir"), P12-1/2 tek başına, P1-2 birinci cümle.

## §7 Parti önerisi

Sayılar TAVANDIR. Bir yuva kestirmesiz kurulamıyorsa boş kalır; yerine yedekten soru yazmak zorunlu değildir. Yuva satırında cevap yazılmadı.

### `aihs-p-p1` ceza muhakemesi, olağanüstü hâl, dolaşım (tavan 3; önerilen 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Bankada neden boş | Çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|---|
| 1 | ◆ P7-2/2 (↔ 7-2/1; MSHUS 14/5; CMK 286/2-d) | Doğrudan, olumlu kök: mahkûmiyet ya da ceza hükmünü daha yüksek mahkemeye inceletme hakkına yasayla istisna getirilebilecek hâllerden **biri**. Doğru şık 2/2'nin üç istisnasından biri (üretici §5'teki CMK notuna bakarak seçer); öteki ikisi şıkka girmez. Kök "Avrupa İnsan Hakları Sözleşmesi'ne Ek 7 No.lu Protokol'e göre," ile açılır; "önem derecesi", "en yüksek" sözcükleri kökte geçmez. | zor | Bankada AİHS'in kanun yolu hükmü hiç ölçülmemiş; CMK soruları iç hukuk kesinlik sınırlarını ölçüyor | Ağırlıktan bağımsız, gerçekçi usul hâlleri: sanığın yokluğunda verilen mahkûmiyet, sanığın ikrarına dayanan mahkûmiyet, tutuklu sanık hakkında verilen mahkûmiyet, delillerin yalnız tanık beyanına dayandığı mahkûmiyet. Hepsi "… mahkûmiyet" kalıbında, doğru şıkla aynı uzunlukta | Ağırlık temelli çeldirici ikinci doğru doğurur (§6). Doğru şık "beraat" ya da "en yüksek mahkeme" sözcüğüyle tek farklı görünürse b-modu ≥ %40 → RED. "En yüksek mahkemede ilk derece yargılama" doğru şık seçilirse sağduyu ("daha yüksek mahkeme yok") cevabı verir: önerilmez. MSHUS 14/5 açıklamada anılmaz. |
| 2 | ◆ P7-4/3 (↔ Sözleşme 15/2; P6-3, P13-2) | Ş [K→K]: koşul kökte (savaş ya da ulusun varlığını tehdit eden başka bir genel tehlike hâli; Sözleşme'nin askıya almaya ilişkin hükmü — madde numarasız). Sorulan: Ek 7 No.lu Protokol'deki haklardan hangisine ilişkin olarak bu hâlde dahi aykırı tedbir alınamayacağı **açıkça öngörülmüştür**. Şıklar P7'nin beş hak maddesinin resmî başlıkları (aynı karar uzayı). | orta | [118] yalnız Sözleşme 15/2'yi (işkence, zorla çalıştırma, kanunsuz ceza) ölçüyor; protokollerin askıya alma yasağı ölçülmemiş | P7-1, P7-2, P7-3, P7-5 başlıkları (gerçek değer havuzu); en güçlüsü iki dereceli yargılanma ("adil yargılanma ailesi" sezgisi) ve adli hata tazminatı | **En riskli yuva:** "aynı suçtan iki kez yargılanmama" ↔ md 7 (kanunsuz ceza) benzerlik sezgisi ve "-mama hakkı" biçimi tek farklı görünebilir. Başlıklar metindeki biçimiyle, kısaltmadan; kök "ceza/suç" sözcüğü taşımaz. Kör b-modu ≥ %40 → yuva boş kalır (yerine soru yazılmaz). Ölüm cezası (P6/P13) ve Sözleşme 15/2 hakları şıkka girmez (ikinci doğru). **G grubu md 15 yuvasıyla temas:** orkestratör seçer. |
| 3 | ◆ P4-2/3 (↔ md 8/2, 10/2; Anayasa 23; MSHUS 12/3) | A, olumsuz kök: Ek 4 No.lu Protokol'e göre ülke içinde serbestçe dolaşma, ikametgâh seçme ve ülkeyi terk etme haklarına getirilebilecek sınırlamaların amaçları arasında **sayılmamış** olan. Kökte tırnaklı konu önerilir (“serbest dolaşım özgürlüğü” ile ilgili …). Doğru öğeler 2/3'ün amaçlarından dördü, metnin sözcüğüyle. | orta | Bankada P4-2 hiç ölçülmemiş; Anayasa 23 soruları başka listeyi ölçüyor | Yanlış öğe: Sözleşme'nin başka bir sınırlama hükmünde bulunup 2/3'te bulunmayan **tek** değer (§5'teki iki adaydan biri; güvenlik ailesinden olan tercih edilir). Doğru öğeler: ulusal güvenlik, kamu emniyeti, kamu düzeninin korunması, suç işlenmesinin önlenmesi, başkalarının hak ve özgürlükleri, sağlık, ahlak | "Ekonomik refah" seçilirse güvenlik öğeleri arasında tek farklı kategori olur (kestirme) — Anayasa 23'ün "sosyal ve ekonomik gelişme" bilgisi bu öğeyi sayılmış sandırır (lehte), ama kategori farkı b-modunu doğruya götürebilir; gözcü ölçer. Anayasa 23 değerleri ve "kamu yararı" yasak (§6). "Sağlık ve ahlak" tek öğe yazılır. Kamu emniyeti/güvenliği: 2/3'ün sözcüğü ("kamu emniyeti"). |

**Dışarıda:** P7-1, P7-3, P7-4/1–2, P4-1, P4-3, P4-4, P6, P13.

### `aihs-p-p2` ayrımcılık, danışma görüşü, seçim (tavan 3; önerilen 3)

| # | Hüküm | Açı / kök tipi | Zorluk | Bankada neden boş | Çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|---|
| 1 | ◆ P12-1 (↔ Sözleşme md 14) | F/öncüllü (partinin tek öncüllüsü, ≤ ~500 krkt): Ek 12 No.lu Protokol'deki ayrımcılık yasağıyla ilgili üç önerme; biri **kapsam** (yasağın hangi haklardan yararlanmada uygulandığı), biri md 14'te de bulunan bir sebebin (ulusal azınlığa mensup olma, servet, doğum ya da diğer statü) Protokol'ün yeniliği gibi sunulması, biri sebep listesinin açık/kapalı niteliği. "Hangileri doğrudur" kalıbı, "Yalnız I / I ve II / I ve III …" | zor | Bankada AİHS'in ayrımcılık hükümleri hiç ölçülmemiş; 6701 soruları başka kanun | md 14'ün kendi sebep listesi (ortak sebepleri "yeni" gibi gösteren önerme en güçlü tuzaktır; md 14'ü bilmeyen aday doğru sanar). 6701 terimleri (dolaylı/çoklu ayrımcılık) yazılmaz | Kapsam önermesinde "yalnız" sözcüğü tek mutlak ifade olarak göze batmamalı. "Kamu makamı" (1/2) önerme olarak yazılırsa kapsam önermesiyle birlikte "md 14'ten fark" diye sunulmaz (§6). Kökte madde numarası yok; md 14 "Sözleşme'nin ayrımcılık yasağını düzenleyen hükmü" diye anılır. **G grubu md 14 yuvasıyla temas:** G md 14 sebeplerini ölçerse bu yuvanın tuzak önermesinin cevabını verir; orkestratör seçer. |
| 2 | ◆ P16-1/1 (↔ md 47/1, 47/2) | M/doğrudan: Ek 16 No.lu Protokol'e göre, Sözleşme ve protokollerde tanımlanan hak ve özgürlüklerin yorumlanması veya uygulanmasıyla ilgili ilke sorunlarında Avrupa İnsan Hakları Mahkemesinden danışma görüşü **isteyebilecek** olan. | orta | "danışma görüş" bankada 0; [65] yalnız md 47'nin organını (Büyük Daire) ölçüyor | Avrupa Konseyi Bakanlar Komitesi (md 47; [65] "Bakanlar komitesi istemi üzerine" bilgisiyle yanlış yöne götürür — en güçlü), Avrupa Konseyi İnsan Hakları Komiseri (P16-3, [72]), talepte bulunan mahkemenin bağlı olduğu Yüksek Sözleşmeci Taraf hükümeti (P16-3), Avrupa Konseyi Parlamenter Meclisi | Kök "derdest dava" demez (cevabı verir). Doğru şık en uzun olmamalı ("bildirimle belirlenen" kaydı kısa yazılır). "Mahkemeye mahkeme sorar" ve kökteki "uygulanması" sözcüğü b-modunu doğruya götürebilir: ≥ %40 → RED. **Alternatif açı (yalnız biri):** P16-1/2 talebin şartı (derdest dava); çeldirici md 35 (iç hukuk yollarının tüketilmiş olması, dört aylık süre) ve md 47/3 (Bakanlar Komitesi oy çokluğu). **M grubu md 47–49 ile temas.** |
| 3 | ◆ P1-3 (↔ Anayasa 67/2, 79) | A, olumsuz kök: Ek 1 No.lu Protokol'e göre Yüksek Sözleşmeci Tarafların yapmayı taahhüt ettiği serbest seçimlere ilişkin olarak **belirtilmemiş** olan. Doğru öğeler P1-3'ün nitelikleri (makul aralıklar, gizli oy, halkın kanaatlerinin özgürce açıklanmasını sağlayan şartlar, yasama organının seçimi). | orta | [548] yalnız "serbest seçim ek protokolde" kataloğunu ölçüyor; madde lafzı boş | Yanlış öğe: Anayasa 67/2'de olup P1-3'te olmayan **tek** değer ("tek dereceli" önerilir). Anayasa bilgisi bu öğeyi sayılmış sandırır (lehte) | Genel/eşit oy ve açık sayım yasak (§6). "Yasama organının seçimi" öğesi tek kapsam öğesi olarak tuhaf görünür: aday onu "belirtilmemiş" sanabilir (lehte, ama gözcü iki okuma denetler). Sınav değeri 3 sınırında (kolluk bağı yok); gözcü 3'ün altına koyarsa RED. |

**Dışarıda:** P1-1, P1-2, P12-1/2 tek başına, P16-2, P16-3, P16-5.

**Yedek (sırayla; boş kalan yerine, birlikte değil):**
- P4-2/1–2 (p1 için): usulüne uygun olarak ülkede bulunma şartının yalnız ülke içinde dolaşma ve ikametgâh seçmeye bağlanması; ülkeyi terk etme serbestliği "herkes"indir. Çeldirici: P4-3/2 (girme hakkı yalnız uyruğunda bulunduğu devlet için), MSHUS 12. **p1 #3 ile aynı partiye girmez** (aynı madde).
- P16-1/2 (p2 #2'nin alternatifi; ikisi birlikte değil).
- P1-2 (p2 için): ana-babanın saygı gösterilecek inançları (dini ve felsefi); 2×2 ızgara (dini/felsefi/siyasi/ahlaki; her değer ≥ 2 şıkta). Kolluk bağı yok; sınav değeri 3'ün altında kalırsa yazılmaz. Türkiye'nin çekincesi anılmaz.

## §8 Metne özgü kurallar

### Üretici kuralları
1. **Önce bankaya bak.** `ih-ders-sorulari.txt`'te hükmün anahtar sözcükleriyle ara (ör. "protokol", "danışma", "ayrımcılık", "seçim", "dolaş", "ikamet", "temyiz", "askıya", "olağanüstü"); ayna olarak `anayasa-mevcut-sorular.txt` md 23, 38, 67; `5271-mevcut-sorular.txt` md 286, 311; `5237-mevcut-sorular.txt` md 9. Bir sorunun kökü ya da şıkkı yuvanın cevabını yazıyorsa yuva boş kalır.
2. **Kök kalıbı:** "Avrupa İnsan Hakları Sözleşmesi'ne Ek 7 No.lu Protokol'e göre," (Ek 1, Ek 4, Ek 12, Ek 16 aynı biçim). "Türkiye bakımından" yok. Madde numarası yok; Sözleşme maddeleri konu adıyla anılır ("askıya almaya ilişkin hükmü", "ayrımcılık yasağını düzenleyen hükmü").
3. **Etiket:** "Mevzuat türetimi — AİHS md P7-2" (madde no bankadaki biçimle: `P4-2`, `P12-1`, `P16-1`, Ek 1 için `Ek P-3`).
4. **Yalnız lafız.** Açıklama yalnız protokol maddesinin metnine dayanır; AİHM kararı, onay durumu, çekince, Açıklayıcı Rapor, Protokol başlangıç metni (bankada yok) açıklamaya girmez. Ayna belgeler (Anayasa, MSHUS, CMK) yalnız "farklı düzenler" düzeyinde, madde numarası verilmeden anılabilir.
5. **Çeviri sorunlu cümleler** (P6-3, P7-1/2, P7-3, P7-4/1–2, P1-1 2. paragraf) hiçbir şıkta ve açıklamada yer almaz. Eski dil ("derpiş", "müteakip", "haiz") şıkka taşınmaz.
6. **Ayna kuralı.** Cevap Anayasa, TCK, CMK ya da MSHUS bilgisiyle tek başına bulunuyorsa soru değersizdir. Ayna belgedeki farklı değer çeldirici olarak kullanılır ve adayı yanlış şıkka götürmelidir (P7-2: CMK 286/2-d; P4-2/3: Anayasa 23 — ama yalnız çeldirici değil "yasak öğe" listesi §6'dadır; P1-3: Anayasa 67/2).
7. **Dağılım** (en çok 6 soru): olumsuz kök 2 (p1 #3, p2 #3); öncüllü 1 (p2 #1); koşul→kural 1 (p1 #2); "hangisi doğrudur" 0; vaka 0. Doğru şık harfi dağıtılır.
8. **Kestirmesiz kuramadım** kararı geçerlidir (özellikle p1 #2, p2 #2, p2 #3).

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (içtihat, onay durumu, katalog/numara, tükenmiş P6/P13 ve P16-2/3, çeviri sorunlu cümle, ayna)?
2. p1 #1: çeldiricilerden biri "önem derecesi düşük suç"a okunabiliyor mu (ağırlık, ceza türü, kabahat, uzlaşma, basit yargılama)? Üç istisnadan birden fazlası şıkta mı?
3. p1 #2: şıklarda P7 dışı bir hak (ölüm cezası, Sözleşme 15/2 hakları) var mı? Başlıklar metindeki biçimiyle mi? Kök "ceza/suç" sözcüğüyle cevaba yankı yapıyor mu?
4. p1 #3: "sayılmamış" öğe tek mi? Anayasa 23 değerleri, md 10/2'nin öteki değerleri ya da "kamu yararı" şıkta var mı (ikinci doğru)? Doğru öğeler 2/3'ün lafzına birebir mi ("kamu emniyeti", "kamu düzeninin korunması")?
5. p2 #1: önermelerin her biri P12-1 ve md 14 lafzıyla karşılaştırıldı mı (ortak sebepler gerçekten iki listede de var mı)? "Kamu makamı" ve kapsam aynı anda "fark" diye sunuluyor mu?
6. p2 #2: kökte "derdest dava" var mı? Doğru şık en uzun mu? P16-4/3 içerikli bir soru aynı partide mi?
7. p2 #3: Anayasa 67/2'den birden fazla değer şıkta mı? Genel/eşit oy ya da açık sayım şıkta mı?
8. Kör çözüm: "md 7 benzerliği" (p1 #2), "mahkemeye mahkeme sorar" (p2 #2), "tek farklı kategori" (p1 #3), "beraat/en yüksek mahkeme tek farklı" (p1 #1), "yalnız sözcüğü" (p2 #1) doğruya ≥ %40 götürüyor mu? Götürüyorsa RED.
9. Partiler arası: p1 #2 ↔ G md 15/2; p1 #3 ↔ G md 8/2, 10/2, 11/2; p2 #1 ↔ G md 14; p2 #2 ↔ M md 47–49 yuvaları aynı anda yazılmış mı, biri ötekinin cevabını veriyor mu?
10. Kalite gözcüsü `-benzer.txt`'te [5], [30], [31], [65], [72], [118], [347], [548] ve Anayasa md 23, 38, 67; CMK md 286; TCK md 9 sorularına ayrıca bakar.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni (`aihs.txt`, protokoller)**
1. **P6-3:** "Sözleşme'nin 15. maddesine dayanılarak bu Protokol'ün hükümleri **ihlal edilemez**." Özgün: askıya alma (derogation) yasağı. Anlam kayması; P13-2 ve P7-4/3 doğru çevrilmiş. Kart/özet/derste P6-3'e dayanılıyorsa düzeltilmeli.
2. **P7-1/2:** "haklarını kullanmadan" (özgün: "before the exercise of his rights" — haklar sonradan kullanılır) ve "1. **maddenin** a, b ve c bentleri" (özgün: paragraph 1). Anlam kayması + atıf kusuru.
3. **P7-3:** "fact" → "delil"; af, özgünde yeni olguya dayanmalıyken çeviride bağımsız bir iptal sebebi gibi; "in time" (zamanında) düşmüş. MSHUS 14/6 çevirisi bu noktada daha doğru ("bu sebeple affa uğrayan", "zamanında ortaya çıkmamasında").
4. **P7-4/1:** "punished" → "mahkum edilemez" (başlıkta doğru: "cezalandırılmama"); 4/2 "facts" → "deliller".
5. **P1-1 2. paragraf:** "general interest" → "kamu yararı" (1. paragrafın "public interest"iyle aynı sözcük), "penalties" → "para cezaları" (daralma).
6. **P16-1/1:** "interpretation or application" → "yorumlanması ve uygulanması"; **P16-2/3** "kendiliğinden resen" tekrarı; P16 maddelerinde başlık yok.
7. Yazım/biçim: "yürürlülüğe" (aihs.txt 1016), "sözkonusu" (1181, 1214), "suretiyle ;" ve "tevdiini ;" (1231, 1263), P4-7 başlığı büyük harf. Sözleşme md 47 başlığındaki "DANIŞMA GÖRÜŞLERI" (noktasız I) M grubunun alanında.

**Bankadaki sorular (`ih-ders-sorulari.txt`)**

| Soru | Bulgu | Öneri |
|---|---|---|
| [548] "ek protokollerle güvence altına alınmış haklardandır" | **DÖRT ŞIKLI** (A–D; Beş Şık Kuralı). Anahtar (serbest seçim) doğru. | Beşinci şık eklenmeli; bilinen dört şıklı soru kümesinin parçası olabilir |
| İnsan Hakları konusunda dört şıklı toplam | Blok sayımıyla **64 soru** ([74]–[83], [531]–[589] aralığında yoğun; ör. [533], [545], [546], [548]) | Bilinen dört şıklı soru kümesiyle karşılaştırılmalı; bu turda dokunulmadı |
| [30] "Savaş hâli hariç ölüm cezasını yasaklayan" | Anahtar (6) doğru; kök kısaltılmış: P6-2 "savaş veya yakın savaş tehlikesi zamanında işlenmiş fiiller" der | Bilgi olarak not |
| [23] "ek kaç protokol" (16) | Değiştirici ve ek protokoller birlikte sayılıyor; sayı ezberi | Bilgi olarak not |
