# Avrupa İnsan Hakları Sözleşmesi md 19–59 (Mahkeme, başvuru, kararlar, danışma görüşü, çeşitli hükümler): sınav ve kaynak analizi

Doc 39, tur 23, grup M, 3 Ara 2026. Analist raporu; soru yazılmadı, yuva önerildi. Kaynaklar:
- `mevzuat/aihs.txt` md 19–59 (satır 236–692); `aihs-madde-kapsam.txt` (73 sorunun hepsi madde etiketsiz; "0 soru" anlamsız);
- **asıl komşu banka** `ih-ders-sorulari.txt` (591 soru). Blok ayrıştırıcıyla (Türkçe büyük/küçük harf düzeltmeli) "Avrupa İnsan Hakları | AİHM | AİHS | Strazburg | Bakanlar Komitesi | Avrupa Konseyi | bireysel başvuru" geçen **185 blok** çıkarıldı ve tamamı şıklarıyla okundu (scratchpad `analist-t23-m/ara.py`, `aihs-ilgili.txt`); `aihs-mevcut-sorular.txt` (73) bunun alt kümesidir;
- ayna bankalar: `anayasa-mevcut-sorular.txt` ("Avrupa İnsan Hakları" 4 blok: md 148, AİHM kabul edilebilirlik, yargılamanın yenilenmesi, 4 ay), `5271-mevcut-sorular.txt` (AİHM 7 blok: CMK 311, Geçici 2; duruşma aleniyeti md 182–185), `mshus-mevcut-sorular.txt` (boş), tur 21 raporları;
- `stil-cikmis.txt`, `analiz/resmi-polis-mevzuati.txt`, `resmi-idare-personel.txt`: "İnsan Hakları Mahkeme / Sözleşme / AİHM / AİHS" **0 isabet** (resmî korpusta AİHS yok).

Özgün metin: echr.coe.int `convention_ENG` PDF'i doğrudan indirildi (erişim sorunu YOK; 34 sayfa, 15. Protokolle değişik metin, "as from its entry into force on 1 August 2021"). Sayfalar ikişer sütunlu olduğu için pdftotext ile okunup md 19–59 ayrı dosyaya alındı (`analist-t23-m/indir/en19_59.txt`) ve banka Türkçesiyle **madde madde gözle** karşılaştırıldı. Kök, şık, dil ve YZ izi ölçüleri `rapor-polis-mevzuati.md` §2–§9'dadır; burada tekrarlanmaz.

## §0 Özet

| Ölçü | Değer |
|---|---|
| Bankada md 19–59'u ölçen soru | **≈ 75** (`ih-ders` ≈ 68 + Anayasa 2 + CMK 311 5); AİHS konusunun 73 sorusunun yarıdan fazlası bu gruptadır |
| Tükenmiş kümeler | Mahkeme'nin kuruluşu ve yargıç sayısı (19–20), yargıç nitelikleri/yaş/seçim/süre (21–23/2), Genel Kurul görevleri (25), oluşumların yargıç sayısı ve beşe düşürme (26/1–2), tek yargıç ve komite yetkileri (27–28/2), devlet başvurusunda Daire (29), danışma görüşünde Büyük Daire (31/c), kimler başvurabilir (34), dört ay ve iç hukuk yolları (35/1; **8 soru**), isimsiz/esasen aynı/dayanaktan yoksun (35/2, 35/3-a), Komiser'in katılımı (36/3), kayıttan düşürme sebepleri (37/1 a–c), adil tazmin (41), üç ay ve beş yargıçlı kurul (43/1–2, 44/2-b), infazı BK denetler (46/2; **5 soru**), giderler (50), genel çekince yasağı (57), fesih süreleri (58/1), onay belgesi (59/1) |
| Bankada BOŞ ve sınav değeri taşıyan | 23/3 (görevden alma), 26/3–5 + 28/3 (ulusal yargıcın konumu), 35/3-b (önemli zarar istisnası), 35/4 (her aşamada ret), 36/1–2 (üçüncü taraf), 37/2 (yeniden kayda alma), 39/2 + 40 (gizlilik–aleniyet), 46/3–5 (yorum ve uymama süreci), 47/2–49 (danışma görüşünün sınırı), 52, 53, 55, 58/2–3 |
| PAEM bakışı (kestirim) | Banka bu grubu **organ–merci–sayı** ekseninde soruyor (kim seçer, kaç yargıç, kaç ay, kim denetler). Resmî korpusta AİHS yok; bankadaki kalıp hazırlık kitaplarınınkine benziyor. İnsan Hakları bloğu 10 soru; Mahkeme ve başvuru usulü bu blokta en sık sorulan AİHS kısmıdır. Kolluk bağı **orta-düşük**: kolluk amiri için anlamlı olan başvurunun seyri ve kararın sonuçlarıdır (infaz, uymama, Taraf yükümlülükleri), yargıç seçimi ayrıntısı değil |
| Dürüst yuva sayımı | **9 asıl yuva** (p1 4, p2 3, p3 2) + 4 yedek. Sayı/süre ezberi yuvası **0** (bankada tükenmiş) |
| Beklenen KABUL | **3–5** (tur 21 oranı ≈ %40; bu grupta varsayılan merci "Bakanlar Komitesi" ve "Büyük Daire" kestirmesi en büyük RED riski) |

**Yorum.** Grup M bankanın en dolu AİHS kümesidir; başvuru şartları (34–35) fıkra fıkra tarandı: 35/1 sekiz soruyla tükenmiş (dört ay [1] [6] [13] [14] [115] [129] [536] + Anayasa), 35/2-a/b ve 35/3-a [15] [536] ve Anayasa sorusuyla ölçülmüş; yalnız **35/3-b'nin istisnası** ve **35/4** boştur. Bu yüzden yuvalar sayıdan çok **ilişki ve ayırt etme** üzerine kuruldu: aynı yargıcın oluşuma göre değişen konumu, aleniyet–gizlilik ayrımı, BK ile Mahkeme arasındaki üç ayrı yol (46/3, 46/4–5, 47), danışma görüşünün konu sınırı.

## Metnin durumu (BAĞLAYICI)

mevzuat.gov.tr bu belge için kaynak değildir (23-ek). Banka metni echr.coe.int'in resmî Türkçe çevirisidir; özgün İngilizce ile karşılaştırıldı (erişim sorunsuz, `convention_ENG` PDF doğrudan indi).

**Güncellik.** Banka metni 15. Protokol'le değişik bugünkü metni taşır; md 19–59'da sonradan değişen ya da yürürlüğü bekleyen hüküm yok (15. Protokol 1/8/2021'de yürürlüğe girdi; 16. Protokol ayrı ve isteğe bağlıdır, Sözleşme metnini değiştirmez). 15. Protokol'ün dokunduğu dört hüküm ve ESKİ hâllerinin bu turda değerlendirilmesi:

| Hüküm | Bugünkü metin (bankada doğru işlenmiş) | Eski hâl | Eski hâl çeldirici olursa | Karar |
|---|---|---|---|---|
| 21/2 (eski 23/2) | Aday, üçlü listenin istendiği tarihte 65 yaşın altında | Yargıçların görevi 70 yaşında sona erer | Kavram farklı (aday yaşı ↔ görevin bitiş yaşı); bankada [9] 70'i çeldirici yapmış, iki doğru doğmuyor | Küme tükenmiş; yuva yok |
| 30 | Daire, karar vermeden önce elçekebilir | "taraflardan biri itiraz etmedikçe" | Eski bilgili aday iki şartı birden arar; şık yazılırsa bugünkü metne göre yanlış ama eski kitaplara göre doğru: **eski bilgiyi bilen adayı cezalandırır**, ölçülen şey hüküm değil "değişiklik bilgisi" olur | Eski veto ne şık ne açıklama; md 30 bu turda yuva değil |
| 35/1 | Dört ay | Altı ay | "Altı" bankada zaten çeldirici ([13] [14] [115]); bugünkü metni bilen ödüllenir ama küme 8 soruyla tükenmiş | Yuva yok |
| 35/3-b | Önemli zarar yoksa kabul edilemez; meğer ki insan haklarına saygı esastan incelemeyi gerektirsin | Ek güvence: "iç mahkemece usulünce incelenmemiş dava bu gerekçeyle reddedilemez" | Eski metni bilen aday bu şıkkı da doğru sayar → iki doğru algısı; itiraz riski yüksek, **cezalandırır** | Yuva açılır (p3), **eski güvence hiçbir şıkta ve açıklamada yer almaz** |
| 43, 44 | — | 15. Protokol değiştirmedi; 11. Protokol'den beri aynı | — | — |

Genel kural (§6): 15. Protokol'ün kaldırdığı ya da değiştirdiği hiçbir unsur (altı ay, 70 yaş, tarafların elçekmeye itirazı, iç mahkeme güvencesi) doğru şık, çeldirici ya da açıklama dayanağı olmaz; kök "15 No.lu Protokol'le değişik" diye açılmaz (protokol numarası ve tarihi bankada [1] [6] [8] [115] ile tükenmiş, ayrıca tarih/öğreti).

**Çeviri karşılaştırması (yuva önerilen her madde satır satır).**

| Madde | Banka Türkçesi | İngilizce özgün | Sonuç |
|---|---|---|---|
| 23/3 | diğer yargıçların üçte iki çoğunlukla … koşulları artık taşımadığına dair kararı olmadıkça görevden alınamaz | "unless the other judges decide by a majority of two-thirds" | örtüşüyor |
| 26/3, 26/4, 26/5, 28/3 | tek yargıç adına seçildiği Taraf aleyhine başvuruyu inceleyemez; ilgili Taraf adına seçilen yargıç Daire ve Büyük Daire'nin **doğal üyesi**; 43'e göre gönderilen davada Daire başkanı ve ilgili Taraf yargıcı dışında Daire yargıcı yer alamaz; komite "usulün her aşamasında" davet edebilir | "ex officio member"; "at any stage of the proceedings invite" | örtüşüyor (26/4 Türkçesi "Uyuşmazlığa taraf olan" der, özgün "the High Contracting Party concerned"; anlam aynı) |
| 35/3-b, 35/4 | önemli zarar + insan haklarına saygı istisnası; "yargılamanın her aşamasında bu yönde karar **verilebilir**" | "It may do so at any stage of the proceedings." | 35/3-b örtüşüyor (15. Protokol sonrası); 35/4 dilbilgisi hatası (verebilir), anlam aynı |
| 36/1–2 | vatandaşı başvurucu olan Taraf: Daire ve Büyük Daire'de yazılı görüş ve duruşmaya katılma **hakkı**; Başkan, taraf olmayan Taraf'ı ya da başvurucu dışındaki ilgili kişiyi **davet edebilir** | "shall have the right"; "may … invite" | örtüşüyor ("başvucu" yazım hatası) |
| 37/2 | koşullar haklı kılıyorsa yeniden kayda alınmasını kararlaştırabilir | "restore an application to its list" | örtüşüyor |
| 39/2, 40/1–2 | dostane çözüm işlemleri gizli; duruşma kural olarak açık, Mahkeme istisnai durumda aksine karar verir; Yazı İşleri'ne sunulan belgeler açık, **Mahkeme Başkanı** aksine karar verebilir | "confidential"; "unless the Court in exceptional circumstances decides otherwise"; "unless the President of the Court decides otherwise" | anlam örtüşüyor; **40/1 ve 44/2-a banka metninde sözcük sırası kırılmış** (biçim kusuru; şüpheli noktalara bak) |
| 46/1, 46/3–5 | "taraf oldukları davalarda"; yorum sorunu → Mahkeme'ye başvurma (2/3); uymama → **ihtardan sonra** 2/3 ile intikal; ihlal varsa önlemler için BK'ya gönderilir, yoksa incelemesine son verecek kararı alması için BK'ya iletilir | "in any case to which they are parties"; "after serving formal notice"; "for consideration of the measures to be taken"; "which shall close its examination" | örtüşüyor ("1. fikrada" yazım hatası) |
| 47/1–3, 48, 49 | BK istemiyle, yorum konusundaki hukuki meseleler; hakların içeriği/kapsamı ve Sözleşme'deki bir başvuru sonucunda karara bağlanabilecek meseleler konu olamaz; istem kararı "Komite'ye katılma hakkına sahip temsilcilerin oy çoğunluğu" | "majority vote of the representatives entitled to sit on the committee" | örtüşüyor |
| 52 | Genel Sekreter'in talebi üzerine "Sözleşme'nin **tüm** hükümlerinin" iç hukukta etkili uygulanmasına dair açıklama | "any of the provisions" (talep edilen herhangi bir hüküm) | **küçük kayma** ("tüm" ↔ "herhangi biri"); 52 ancak kapsamı ölçülmeyen bir doğru önerme olarak kullanılabilir |
| 53 | tanınmış hakları "sınırlayacak veya **ihlal edecek** biçimde yorumlanamaz" | "limiting or **derogating from**" | **küçük kayma** (derogating = azaltma/aykırı davranma); 53 yedekte, şıkta "ihlal" ↔ "askıya alma" sözcüğü kullanılmaz |
| 55, 58/2–3 | "özel uzlaşma halleri dışında"; fesih öncesi eylemden sorumluluk sürer; AK üyeliği biten Taraf'ın Sözleşme taraflığı da aynı koşullarla biter | "except by special agreement"; "under the same conditions" | örtüşüyor |

Yuva önerilmeyen ama okunan maddelerde de anlam farkı yok (19–22, 24–25, 27, 29–34, 38, 41–45, 50–51, 54, 56–59). 57/1'de "imzası **ve** onaylama belgesinin sunulması sırasında" (özgün: "when signing … **or** when depositing") küçük farktır; md 57 zaten tükenmiş ([24]).

## §2 Bankada ölçülenler (grep kanıtıyla; yeniden sorulmaz)

Numaralar `ih-ders-sorulari.txt` köşeli numaralarıdır.

| Madde | Banka soruları | Ölçülen açı | Bu turda etkisi |
|---|---|---|---|
| 19–20 | [34] [35] [51] [53] | sürekli görev, yargıç sayısı = Taraf sayısı | tükendi |
| 21–22 | [9] [10] [37] [38] [552] | 65 yaş, vasıflar, kendi adına katılma, bağdaşmazlık, PM oy çokluğuyla seçer | tükendi |
| 23/1–2 | [10] [39] [552] | dokuz yıl, yeniden seçilmezlik, eski davalara bakmayı sürdürme | tükendi |
| **23/3** | "görevden" araması **0** | — | **boş → p1** |
| 25 | [33] [35] [36] [42]–[46] [553] | başkan 3 yıl, Genel Kurul seçer, Daire kurar, içtüzük, yazı işleri müdürü | tükendi |
| 26/1–2 | [12] [41] [58]–[61] [45] | 1/3/7/17, komiteyi Daire kurar, BK oybirliğiyle beşe düşürür | tükendi |
| **26/3–5, 28/3** | "doğal üye / adına seçil" araması **0**; [37]-D yalnız 21/3 ("ülkeyi temsil" yanlış) | — | **boş → p1** |
| 27, 28/1–2 | [47] [63] [12]-D [567] | tek yargıç yetkisi ve kesinlik, komite oybirliği, yerleşik içtihat | tükendi |
| 29, 31 | [11] [62] [69] [63]-E [64] [65] | devlet başvurusu Daire; Büyük Daire görevleri; danışma görüşü Büyük Daire | tükendi |
| 30 | "elçek" **0**; [64]-A dolaylı | — | eski hâl tuzağı + düşük kolluk bağı: yuva yok |
| 32–33 | [53]-D, [13] | iki başvuru türü; devlet başvurusunda dört ay | tükendi; 32/2 sağduyu |
| 34 | [66] [67] [128] [129] [15]-E [27]-E [149]-B, Anayasa (vatandaşlık şartı yok) | kimler başvurabilir, vatandaşlık aranmaz, kamu tüzel kişisi başvuramaz | tükendi; ikinci cümle (engellememe) boş, yalnız doğru önerme olarak (p3 #2) |
| 35/1 | [1] [6] [13] [14] [115] [129]-A/B [536]-C [15]-B, Anayasa ×2 | dört ay, iç hukuk yolları, 15. Protokol | **tükendi** |
| 35/2 | [536]-A/D [15]-A/C, Anayasa-E | isimsiz, esasen aynı/yeni olgu | tükendi |
| 35/3-a | [536]-B [15]-D, Anayasa-C/D | dayanaktan açıkça yoksun, bağdaşmazlık | tükendi |
| **35/3-b** | "önemli zarar" yalnız [286] (AYM, 6216 md 48) | AİHS'te **0** | **boş → p3** (eski hâl yasağıyla) |
| **35/4** | "her aşama" **0** | — | **boş → p2** |
| 36/3 | [72] | Komiser her davada katılır | tükendi |
| **36/1–2** | "üçüncü taraf / davaya katıl / yazılı görüş" yalnız [72] | — | **boş → p1** |
| 37/1 | [68] | a, b, c sebepleri | tükendi; **37/2 boş → p3 yedek** |
| 39 | "dostane" yalnız [362] (UCM), [519] (CBK 1); CMK bankası md 311: dostane çözüm → **düşme kararı** + bir yıl | 39/3'ün sonucu CMK aynasında ölçülmüş | **39/2 (gizlilik) boş → p2**; 39/3 ve 39/4 yazılmaz (CMK aynası; BK varsayılanı) |
| **40** | "kamuya açık / aleni" yalnız [503] (adil yargılanma unsuru, öğreti) | — | **boş → p2** |
| 41 | [16] [149] | ihlal + kısmi giderim, zarar gören lehine; cebri icra yok | tükendi |
| 42–44 | [48] [547] [64] | üç ay, beş yargıçlı kurul, istisnai durum | tükendi; 44/2-a/c boş ama tek bilgi, yedek |
| 45, 49/1–2 | "ayrık" **0** | — | düşük değer; yuva yok |
| 46/1–2 | [2] [49] [70] [124] [530], [149]-D/E; CMK 311 (yenilenme) | infazı BK denetler (5 soru!) | **46/2 tükendi; BK varsayılanı adaylarda çok güçlü** |
| **46/3–5** | "ihtar / yorum" AİHS'te **0** | — | **boş → p2** |
| 47–48 | [65] (Büyük Daire) | yalnız oluşum | **47/2 boş → p1** |
| 50–51 | [40] | giderler AK | tükendi / düşük |
| 52, 53, 55 | "açıklama / daha geniş / özel uzlaşma" AİHS'te **0** | — | 52 p3 önermesi; 53 ve 55 yedek/dışarıda |
| 56 | **0** | — | ülkesel uygulama: yuva yok (23-ek tuzak 4) |
| 57 | [24]-C | genel çekince yasağı | tükendi |
| 58/1 | [25] | beş yıl / altı ay | tükendi; **58/2–3 boş → yedek** |
| 59 | [26] [591] [4] [19] [150] [231] … | onay belgesi Genel Sekreter; tarihler | tükendi / tarih |

Ayna bankalar: Anayasa md 148 (AYM bireysel başvurusu, [131]–[134] [280]–[290] ve `anayasa-mevcut-sorular` md 148) — AİHS yuvalarında AYM usulü (komisyon, bölüm, otuz gün, önemli zarar ölçütü 6216 md 48/2) **çeldirici kaynağıdır**, ölçüm değil; CMK 182–185 (duruşmanın aleniyeti) p2 #1 için ayna; CMK 311 (AİHM kararıyla yenilenme, dostane çözümde düşme) 39/3 ve 46 için ayna.

## §3 Değer tablosu (yalnız aday maddeler)

Değer: Y yüksek (kolluk işlemine ya da kararın Türkiye'ye etkisine değen), O orta (sınav kalıbına oturan usul), D düşük (yuva yok). Açı: A ayırt etme (iki yakın hüküm), Ş koşul → kural, M merci, Ö olumsuz kök.

| Madde | Hüküm | Değer | Bankada | Açı | Not |
|---|---|---|---|---|---|
| 26/4 (↔ 26/3, 26/5, 28/3) | ulusal yargıcın Daire/Büyük Daire'deki konumu | O | yok | A, Ş | aynı yargıcın konumu oluşuma göre değişir (26/3 ↔ 26/4 ↔ 28/3); doğru cevap tarafsızlık sezgisiyle bulunmaz |
| 23/3 | yargıcın görevden alınması | O | yok | M | seçen organ (PM; bankada 4 soru) ↔ görevden alan farklı: sezgiye aykırı |
| 36/1 (↔ 36/2, 36/3) | vatandaşı başvurucu olan Taraf'ın katılımı | O | yok | Ş, A | hak ↔ davet ayrımı |
| 47/2 (↔ 47/1, P16) | danışma görüşünün konu sınırı | O | yalnız oluşum [65] | A | **P grubu teması** (16. Protokol görüşü hakların yorumuna ilişkindir) |
| 39/2 + 40/1–2 (+ 44/3) | gizlilik ↔ aleniyet ↔ belgelere erişim | O | yok | Ö | CMK aleniyet bankası aynası; makam (Mahkeme ↔ Başkan) ince unsur |
| 35/4 | kabul edilemezliğin her aşamada ret sebebi olması | O | yok | Ş | kabul edilebilirlik kararından sonra bile |
| 46/5 (↔ 46/3–4, 41) | uymama davasının sonucu | O–Y | yok | Ş, A | infaz bankada 5 soru; bu fıkra boş |
| 35/3-b | önemli zarar ölçütünün istisnası | O | yok (AYM'de var) | M/doğrudan | eski hâl yasağı; AYM 6216 48/2 ölçütü çeldirici |
| 34/2, 38, 46/1, 52 (+ 15/3) | Tarafların usul yükümlülükleri | O–Y | 46/1 dolaylı [149] | Ö | kolluk: başvuruyu engellememe, soruşturmada kolaylık; yanlış önerme 46/1'in "taraf oldukları davalarda" kaydı |
| 37/2 | yeniden kayda alma | D–O | yok | doğrudan | yedek |
| 53 | Sözleşme'nin daha geniş korumayı sınırlamaması | D–O | yok | doğrudan | çeviri kayması; sağduyu ("lehe") riski; yedek |
| 58/2–3 | feshin geçmişe etkisizliği; AK üyeliğiyle bağ | D | yok | Ş | kolluk bağı yok; yedek |
| 44/2-a/c | Daire kararının üç ay dolmadan kesinleşmesi | D–O | üç ay tükendi | Ş | iki doğru riski (a ve c); yedek |
| 30, 43/2 | elçekme ↔ gönderme ölçütleri | D | kısmen [64] | A | eski veto tuzağı; yuva yok |
| 24, 25, 45, 49, 50, 51, 54, 56, 57, 59 | yazı işleri, Genel Kurul, gerekçe, ayrık görüş, giderler, ayrıcalık, ülkesel uygulama, çekince, imza/onay | D | çoğu dolu | — | 23-ek tuzak 4–5: yuva yok |

## §6 Kaçınılacaklar (BAĞLAYICI)

1. **İçtihat ve uygulama bilgisi** (23-ek tuzak 1): pilot karar, geçici tedbir (İçtüzük 39), tek taraflı deklarasyon, "tebliğ tarihinden" başlayan süre, mağdur statüsü ölçütleri, Mahkeme İçtüzüğü (imza şartı, toplantı/karar yeter sayısı, adil tazmin talebi), kamu tüzel kişisinin başvuramaması gibi içtihada dayanan bilgiler doğru şık, çeldirici ya da açıklama dayanağı olmaz. Dayanak yalnız md 19–59 lafzıdır.
2. **Eski hâl yasağı** (Metnin durumu): altı ay, 70 yaş, elçekmeye tarafların itirazı, 35/3-b'deki iç mahkeme güvencesi hiçbir şıkta ve açıklamada yer almaz; kök protokol numarası ve tarihi anmaz.
3. **Tükenmiş kümeler** (§2): yargıç sayısı/yaş/süre/seçen organ, Genel Kurul görevleri, oluşumların yargıç sayısı, tek yargıç ve komite kararlarının kesinliği, devlet başvurusunda Daire, kimler başvurabilir, dört ay ve iç hukuk yolları, isimsiz/esasen aynı/dayanaktan yoksun, Komiser, kayıttan düşürme sebepleri, adil tazmin, üç ay ve beş yargıçlı kurul, infazı BK'nın denetlemesi, giderler, genel çekince, fesih süreleri, onay belgesi. Bu değerler **doğru şık olarak** yazılmaz; çeldirici olarak yalnız başka bir hükmün sorusunda ve tek başına cevabı vermeyecek biçimde kullanılır.
4. **Varsayılan merci kestirmesi:** bankada beş soru "kararların infazını Bakanlar Komitesi denetler" diye öğretmiş; aday BK'yı gördüğü şıkka gider. BK'nın doğru olduğu bir soru yazılacaksa BK en az iki şıkta (farklı işlemle) geçer; BK'nın yanlış olduğu soruda "BK" şıkkı en güçlü çeldiricidir. Aynı risk "Büyük Daire" için de geçerlidir ([64] [65]): "önemli iş → Büyük Daire" kestirmesi.
5. **İki okumalı şıklar:**
   - 23/3'te "Mahkeme Genel Kurulu" şıkkı **yazılmaz** (Genel Kurul bütün yargıçlardan oluşur; "diğer yargıçlar" ile iki okuma doğar).
   - 35/4 sorusunda "kayıttan düşürür" şıkkı **yazılmaz** (37/1-c ile ikinci okuma).
   - 47/2 sorusunda "Sözleşme'nin yorumuna ilişkin hukuki mesele" ve "Protokollerin yorumu" çeldirici olamaz (47/1'e göre konu olabilir; birbirinin tersi şık).
   - 46/5 sorusunda "Taraf'ın Avrupa Konseyi'ndeki temsil hakkının askıya alınması" şıkkı **yazılmaz** (BK'nın "alınacak önlemler" kapsamında Statü md 8'e başvurabileceği ikinci okumasını doğurur; ayrıca tur 21 `bc7af7fe` ile temas).
   - 36/1 sorusunda "Büyük Daire önünde katılır" gibi oluşumu daraltan şık yanlıştır ama "Daire önünde katılır" yarım doğrudur: oluşum şıkka girmez ya da iki oluşum birlikte yazılır.
6. **Ayna:** AYM bireysel başvurusu (Anayasa 148, 6216) ve CMK (aleniyet, md 311) bankada doludur. Soru, AYM ya da CMK bilgisiyle tek başına çözülüyorsa değersizdir; AYM/CMK düzeni yalnız çeldirici olur. **39/3 (dostane çözümde kayıttan düşürme) yazılmaz**: CMK md 311 sorusu ("dostane çözüm … sonucunda düşme kararı") cevabı veriyor. 39/4 (dostane çözümü BK denetler) yazılmaz: BK varsayılanı.
7. **Düşük kolluk bağı / örgüt içi** (23-ek tuzak 4): md 24, 25, 45, 49, 50, 51, 54, 56, 57, 59; 29/1–2'deki "ayrı karar" inceliği; 32/2 ve 48 (yetki uyuşmazlığında Mahkeme karar verir: sağduyu); 33 ↔ 34 farkı (mağdurluk şartı: sağduyu; 35/2–3'ün yalnız bireysel başvurulara uygulanması tek doğruyla kurulamıyor, iç hukuk yolları şıkkı [13]'ten cevap alıyor).
8. **Sayı ezberi:** üçte iki (23/3, 46/3–4), oy çoğunluğu (47/3), otuz gün (56/2), beş yıl/altı ay (58/1) **ölçülen unsur olmaz**. Gerekirse yalnız kökte bağlam olarak geçer ya da şıklarda aynı kalır.
9. **Çeviri kayması:** 52'nin kapsamı ("tüm hükümler") ve 53'teki "ihlal edecek" sözcüğü ölçülmez. 40/1 ve 44/2-a'nın kırık sözcük sırası şıkka taşınmaz; düzgün cümle kurulur.
10. **Onay durumu ve Türkiye:** kök "Türkiye bakımından" demez; Türkiye'nin bireysel başvuruyu/yargı yetkisini kabul tarihleri ([114] [151] [382] [383]) tarih/öğretidir.
11. **Belge adı:** kök "Avrupa İnsan Hakları Sözleşmesi'ne göre," ile açılır; madde numarası yazılmaz. Organ adları metindeki biçimle: "Avrupa İnsan Hakları Mahkemesi", "Bakanlar Komitesi", "Parlamenterler Meclisi", "Avrupa Konseyi Genel Sekreteri", "Avrupa Konseyi İnsan Hakları Komiseri", "Büyük Daire", "Daire", "komite", "tek yargıç".

## §7 Parti önerisi

Sayılar TAVANDIR. Kestirmesiz kurulamayan yuva boş kalır; yedekten doldurmak zorunlu değildir. ◆ = bankada boş hüküm. Yuva satırında cevap yazılmadı; hükmün yeri ve açı verildi.

### `aihs-m-p1` — Mahkeme'nin oluşumu ve davaya katılım (tavan 4)

| # | Hüküm | Ölçülecek açı / kök tipi | Bankada neden boş | Önerilen çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|
| 1 | ◆ 26/4 (↔ 26/3, 26/5 ikinci cümle, 28/3) | Ş: kökte koşul — başvuru, bir Yüksek Sözleşmeci Taraf aleyhine Daire önünde görülmektedir; sorulan, o Taraf adına seçilmiş yargıcın bu davadaki **konumu**. Alternatif açı (yalnız biri yazılır): 43. madde uyarınca Büyük Daire'ye gönderilen davada kararı veren Daire'nin yargıçlarından Büyük Daire'de yer alabilecekler (26/5). | Bankada yalnız oluşumların sayısı ve görevleri ölçülmüş; ulusal yargıç hiç yok | 26/3 (tek yargıçtaki yasak: en güçlü), 28/3 (komitede davetle katılma), 26/4 ikinci cümle (Başkan'ın listeden seçtiği kişi), uydurma: tarafların rızası, oy hakkı olmaksızın katılma | Orta. "Tarafsızlık" sezgisi kör çözücüyü doğru şıkka götürmüyorsa lehte. Doğru şık metnin sözcüğüyle ve kısa yazılır; 26/4'ün sözcükleri kökte geçmez (yankı). Alternatif açıda iki öğeli bileşik şık ızgara kuralına uyar |
| 2 | ◆ 23/3 | M: bir yargıcın görevden alınmasına karar verecek olan(lar). Ölçülen merci; nisap şıkta aynı kalır ya da hiç geçmez | Bankada seçen organ (PM) dört kez, görevden alma hiç sorulmamış | Parlamenterler Meclisi (seçen organ; en güçlü), Bakanlar Komitesi, Mahkeme Başkanı, adına seçildiği Yüksek Sözleşmeci Taraf, Avrupa Konseyi Genel Sekreteri | Orta. **"Mahkeme Genel Kurulu" şıkkı yasak** (§6/5). "Yargı bağımsızlığı → meslektaşlar" sezgisi %40'a varabilir; kör çözücü buraya gidiyorsa RED |
| 3 | ◆ 36/1 (↔ 36/2, 36/3) | Ş: kökte koşul — başvurucu bir Taraf'ın vatandaşıdır, başvuru başka bir Taraf aleyhinedir; sorulan, vatandaşı olduğu Taraf'ın yargılamaya katılımının **niteliği** (hak mı, davet mi, kimin daveti). | Bankada yalnız Komiser [72] | 36/2 (Mahkeme Başkanı'nın daveti üzerine: en güçlü), 36/3'ün kalıbı, başvurucunun rızası, Bakanlar Komitesi izni, katılamama | Orta. Doğru şık ile 36/2 şıkkı aynı uzunlukta ve kalıpta yazılır; oluşum (Daire/Büyük Daire) şıkka girmez (§6/5) |
| 4 | ◆ 47/2 (↔ 47/1, 47/3, 48, P16) | A: Bakanlar Komitesi'nin istemi üzerine verilecek danışma görüşünün konusu **olamayacak** mesele (doğrudan kök; "olamaz" kökte açık). | Bankada yalnız görüşü veren oluşum [65] | Sözleşme'ye göre görüşe konu olabilecekler YAZILMAZ (§6/5); çeldiriciler metin dışı ama inandırıcı sınırlar: Taraflar arasındaki ikili antlaşmaların yorumu, Avrupa Konseyi Statüsü'nün yorumu, Mahkeme içtüzüğünün yorumu, Protokol'e taraf olmayan devlete etkisi | Düşük-orta; doğru cevap sezgiye aykırı (lehte). **P grubu teması:** 16. Protokol görüşleri tam da hakların yorumuna ilişkindir; kök "Bakanlar Komitesi'nin istemi üzerine" kaydıyla kilitlenir, 16. Protokol açıklamada anılmaz. P analisti P16-1'de yuva açtıysa orkestratör ikisini aynı partiye koymaz |

**Dışarıda:** 19–25, 26/1–2, 27, 28/1–2, 29, 31, 32 (tükenmiş ya da sağduyu); 30 (eski hâl).

### `aihs-m-p2` — Yargılamanın seyri ve kararların sonucu (tavan 3)

| # | Hüküm | Ölçülecek açı / kök tipi | Bankada neden boş | Önerilen çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|
| 1 | ◆ 39/2 + 40/1–2 (+ 44/3, 39/3 kalıbı) | Ö: tırnaklı başlık önerilir ("aleniyet" ile ilgili …); doğru önermeler 40/1, 40/2, 44/3 ve 39/3'ün kanun cümlesinin kısaltılmışı; yanlış önerme tek unsur değiştirilerek: gizlilik/aleniyet tersine çevrilir ya da belgelere erişimi kısıtlayan **makam** değiştirilir. | Bankada aleniyet yalnız öğreti sorusu [503]; dostane çözümün gizliliği hiç yok | CMK 182–185 alışkanlığı (kapalı duruşma sebepleri), 40/2'de makamın Daire/Yazı İşleri Müdürü ile değiştirilmesi | Orta. Yanlış önerme yalnız bir tane; 39/3'ün "kayıttan düşürme" sonucu önermeye girerse CMK 311 bilgisiyle bilinir (sorun değil, doğru önerme). 40/1'in kırık sözcük sırası taşınmaz |
| 2 | ◆ 35/4 | Ş: kökte koşul — başvuru kabul edilebilir bulunmuş, esas incelemesine geçilmiş; sonra başvurunun 35. maddeye göre kabul edilemez olduğu anlaşılmıştır. Sorulan: Mahkeme'nin yapacağı işlem. | Bankada kabul edilemezlik sebepleri dolu, zamanlama hiç sorulmamış | 27/2 ve 28/2'nin "kesindir" kalıbı (kabul edilebilirlik kararının bağlayıcılığı: en güçlü), Büyük Daire'ye gönderme, esas hakkında karar verip adil tazmini reddetme, BK'ya bildirme | Orta. **"Kayıttan düşürür" yazılmaz** (§6/5). Kök "dayanaktan yoksunluk" gibi sebebi adlandırmaz (tükenmiş küme ve yankı) |
| 3 | ◆ 46/5 (↔ 46/3, 46/4, 41, 31/b) | Ş/A: kökte koşul — BK, kesin karara uymadığı görüşündeki Taraf'ın yükümlülüğünü yerine getirip getirmediği meselesini Mahkeme'ye intikal ettirmiştir ve Mahkeme yükümlülüğün **ihlal edildiğini** (alternatif: ihlal edilmediğini) tespit etmiştir. Sorulan: Mahkeme'nin davayı ne yapacağı. | Bankada beş soru 46/2'yi ölçüyor; 46/3–5 hiç yok | 46/5'in kökte sabitlenmeyen öteki cümlesinin sonucu (en güçlü; ızgara için BK iki şıkta), 41 (adil tazmine hükmetme), kararı veren Daire'ye geri gönderme, Parlamenterler Meclisi'ne bildirme | Orta-yüksek. BK varsayılanı: BK en az iki şıkta geçmezse RED. **"Temsil hakkının askıya alınması" şıkkı yasak** (§6/5). Kök "önlem" sözcüğünü taşımaz (yankı) |

**Dışarıda:** 35/1–3-a (tükenmiş), 37/1, 39/3–4 (CMK aynası, BK varsayılanı), 41, 42–44 (tükenmiş), 46/2.

### `aihs-m-p3` — Başvuru koşulu ve Taraf yükümlülükleri (tavan 3; önerilen 2 + 1 isteğe bağlı)

| # | Hüküm | Ölçülecek açı / kök tipi | Bankada neden boş | Önerilen çeldirici kaynağı | Öngörülen kestirme riski |
|---|---|---|---|---|---|
| 1 | ◆ 35/3-b | Doğrudan: başvurucu önemli bir zarar görmemiş olsa bile bireysel başvurunun esastan incelenmesini gerektiren **ölçüt**. Kökte koşul açık (önemli zarar yok); sorulan istisnanın ölçütü. | AİHS'te 0; yalnız AYM [286] | AYM ölçütü 6216 md 48/2 ("Anayasa'nın uygulanması ve yorumlanması … açısından önem": en güçlü ayna), başvurucunun hukuki yardım alamamış olması, Taraf'ın aynı konuda daha önce ihlal kararı almış olması, başvurunun dört ay içinde yapılmış olması | **Yüksek.** "En yüce/kapsamlı şık" kestirmesi: doğru şık "insan hakları"nın genel sözüyle öteki şıklardan ayrılırsa kör çözücü bulur; çeldiriciler de aynı soyutluk düzeyinde yazılır. **15. Protokol'den önceki "iç mahkemece incelenmemiş olma" güvencesi hiçbir şıkta ve açıklamada YOK** (Metnin durumu). Kestirmesiz kurulamazsa bırakılır |
| 2 | ◆ 34 ikinci cümle, 38, 52, 15/3 (doğru önermeler) + 46/1 (yanlış önerme) | Ö: Sözleşme'ye göre Yüksek Sözleşmeci Tarafların üstlendiği yükümlülükler arasında **yer almayan**. Doğru önermeler kanun cümlesinin kısaltılmışı (bireysel başvuru hakkının etkin kullanılmasını engellememe; Mahkeme soruşturmasında gerekli kolaylıkları sağlama; Genel Sekreter'in talebi üzerine iç hukukun uygulanmasına dair açıklama sunma; askıya alma tedbirleri hakkında Genel Sekreter'e bilgi verme). Yanlış önerme 46/1'in kaydında **tek unsur** değiştirilerek. | Bankada 46/1 yalnız öğreti şıklarıyla [149]; 34/2, 38, 52 hiç yok | 46/1 lafzı (yanlış önermenin kaynağı), 34/2, 38, 52, 15/3 | Orta. Yanlış önerme sağduyuya aykırı görünmemeli. 52 önermesinde "tüm hükümler" yazılmaz (§6/9). **G grubu teması:** 15/3 yalnız doğru önerme; G analisti 15/3'te yuva açtıysa önerme 56/1 bildirimi ya da 58/1 ihbarıyla değiştirilir (58/1 bankada [25], yalnız önerme olarak) |
| 3 | ◆ 37/2 (isteğe bağlı) | Doğrudan: kayıttan düşürülmüş bir başvurunun akıbeti hakkında Sözleşme'nin öngördüğü imkân. | 37/1 [68]'de ölçülmüş; 37/2 hiç yok | 27/2 ve 28/2'nin "kesindir" kalıbı (en güçlü), BK istemi şartı, aynı başvurunun 35/2-b nedeniyle ele alınmaması, yalnız Büyük Daire'nin yetkisi | Orta; sınav değeri 3'ün altında kalırsa yazılmaz. 35/2-b çeldiricisi "yeni olgu içermeyen yeni başvuru" diye yazılırsa ikinci doğru olabilir: kök "aynı başvuru" der |

**Yedek (sırayla; boş kalan yerine, birlikte değil):**
- 53: Sözleşme'nin iç hukukta ya da başka bir sözleşmede tanınmış daha geniş hakları sınırlamayacağı. Çeldirici: Anayasa 90/5'in çatışma kuralı (Türk adayın alışkanlığı). Risk: "lehe yorum" sağduyusu ≥ %40 olabilir; "ihlal/askıya alma" sözcüğü şıkta yok.
- 58/2–3: feshin, fesih tarihinden önceki eylem bakımından yükümlülükten kurtarmaması; AK üyeliği sona eren Taraf'ın Sözleşme taraflığı. Kolluk bağı yok; sınav değeri sınırda.
- 44/2-a/c: Daire kararının üç ay dolmadan kesinleştiği hâl. İki doğru riski (a ve c): kök tek hâle kilitlenmezse yazılmaz; "üç ay" şıkta ölçülen değer olmaz.
- 46/3 (p2 #3 yerine, birlikte değil): kararın yorumundan doğan zorlukta BK'nın başvurabileceği yol; en güçlü çeldirici 47 danışma görüşü (47/2 ikinci kısım bunu dışlar). p1 #4 ile aynı partiye girmez.

## §8 Üretici kuralları ve gözcü kontrol listesi

### Üretici kuralları
1. **Önce bankaya bak.** `ih-ders-sorulari.txt`'te hükmün anahtar sözcükleriyle ara (görevden, adına seçil, doğal üye, üçüncü taraf, yazılı görüş, gizli, kamuya açık, önemli zarar, her aşama, ihtar, danışma, kayda). Bankadaki bir sorunun kökü ya da şıkkı yuvanın cevabını veriyorsa yuva boş kalır. AYM bireysel başvurusu (md 148, 6216) ve CMK 182–185, 311 aynalarına da bak.
2. **Kök:** "Avrupa İnsan Hakları Sözleşmesi'ne göre," ile açılır; tek cümle, 130–250 krkt; madde numarası, protokol numarası, "15 No.lu Protokol'le değişik" yok; "Türkiye bakımından" yok.
3. **Organ adları metindeki biçimle** (§6/11). "AİHM", "Komisyon", "Avrupa İnsan Hakları Divanı", "itiraz" (Büyük Daire'ye gönderme için) kullanılmaz.
4. **Eski hâl yasağı** (Metnin durumu; §6/2) ve **içtihat yasağı** (§6/1): açıklama yalnız md 19–59 lafzına dayanır; İçtüzük, pilot karar, geçici tedbir, tek taraflı deklarasyon açıklamaya girmez.
5. **Varsayılan merci:** BK ya da Büyük Daire doğru şıksa en az iki şıkta geçer; yanlışsa en güçlü çeldirici olarak bulunur (§6/4).
6. **Sayılar ölçülmez** (§6/8); nisap şıkta geçecekse bütün şıklarda aynıdır.
7. **Dağılım** (en çok 9 soru): olumsuz kök en çok 2 (p2 #1, p3 #2); koşul → kural en az 3 (p1 #1, p1 #3, p2 #2, p2 #3); vaka en çok 1 ve ≤250 krkt; "hangisi doğrudur" 0; doğru şık harfi dağıtılır; şık medyanı ≤5 sözcük (önermeli olumsuz köklerde kısa cümle).
8. **Kestirmesiz kuramadım** kararı geçerlidir (özellikle p1 #2, p2 #3, p3 #1, p3 #3).

### Gözcü kontrol listesi
1. Soru §6'ya değiyor mu (içtihat, İçtüzük, eski hâl, tükenmiş küme, sayı ezberi, ülkesel uygulama, Türkiye'nin kabul tarihleri)?
2. Her şık md 19–59 lafzıyla doğrulandı mı? Özellikle: 26/4 "doğal üye" ↔ 26/3 "inceleyemez" ↔ 28/3 "davet edebilir"; 36/1 "hakkı" ↔ 36/2 "Başkan davet edebilir"; 40/1 "Mahkeme" ↔ 40/2 "Mahkeme Başkanı"; 46/5'in iki cümlesi; 47/2'nin iki dışlaması.
3. İki okuma: p1 #2'de "Genel Kurul", p2 #2'de "kayıttan düşürme", p2 #3'te "temsil hakkının askıya alınması", p1 #4'te 47/1'e göre konu olabilen mesele, p3 #1'de eski iç mahkeme güvencesi, p3 #3'te 35/2-b okuması şıkta var mı?
4. p3 #2: yanlış önerme tek mi; 52 önermesi "tüm hükümler" kapsamına dayanıyor mu; 15/3 G grubunun bir doğru şıkkıyla aynı cümle mi?
5. Kör çözüm: "BK varsayılanı" (p2 #3), "Büyük Daire önemli iş" (p1 #1 alternatif açı), "tarafsızlık → bakamaz" (p1 #1), "yargı bağımsızlığı → meslektaşlar" (p1 #2), "en kapsamlı/yüce şık" (p3 #1), "danışma bağlayıcı değil" sezgisi doğruya ≥ %40 götürüyor mu? Götürüyorsa RED.
6. Partiler arası: p1 #4 ↔ P grubunun P16 yuvası; p3 #2 ↔ G grubunun 15/3 yuvası; 46/3 yedeği ↔ p1 #4 aynı partide mi?
7. `-benzer.txt`'te [2] [10] [12] [15] [16] [47] [49] [63] [64] [65] [68] [72] [149] [536] [547] [552] [553] [567], Anayasa md 148 ve CMK 311 sorularına ayrıca bak.

## Şüpheli metin noktaları (soru konusu olmaz; kullanıcıya bildirilir)

**Banka metni (`aihs.txt`, md 19–59): 12 nokta**
1. **40/1 sözcük sırası kırık:** "Mahkeme istisnai durumlarda / duruşmalar kamuya açıktır. / aksini / kararlaştırmadıkça," — doğrusu "Mahkeme istisnai durumlarda aksini kararlaştırmadıkça, duruşmalar kamuya açıktır." (sütunlu kaynaktan aktarım hatası).
2. **44/2-a sözcük sırası kırık:** "Taraflar davanın Büyük Daire'ye / istemediklerini beyan ederlerse, veya / gönderilmesini" — doğrusu "Taraflar davanın Büyük Daire'ye gönderilmesini istemediklerini beyan ederlerse".
3. 35/3-a satır başına bölünmüş sözcükler (bilinen) ve 35/3 "Asağıdaki" (bilinen).
4. 35/4 "Mahkeme … bu yönde karar **verilebilir**" — "verebilir" olmalı.
5. 36/1 "başvucu" — "başvurucu".
6. 28/1 "bir bireysel bir başvurunun" — fazladan "bir".
7. 46/4 "1. fikrada" — "fıkrada".
8. 47 başlığı büyük harfle "DANIŞMA GÖRÜŞLERI" (noktasız I); öteki başlıklarla tutarsız.
9. 21/3, 25/f, 27/2, 39/2, 43/3, 44/1–3, 49/1, 49/3, 59/2: fıkra numarası metinden boş satırla ayrılmış (biçim).
10. 21/4 "Mahkeme‘ce" (ters tırnak), 25/e "yazı İşleri" (büyük/küçük harf).
11. **Çeviri kayması (küçük):** 52 "Sözleşme'nin **tüm** hükümlerinin" ↔ özgün "any of the provisions"; 53 "**ihlal edecek** biçimde" ↔ "derogating from"; 57/1 "imzası **ve** onaylama belgesinin sunulması sırasında" ↔ "when signing … **or** when depositing".
12. Metin 15. Protokol'le değişik bugünkü metindir (doğru); ancak `aihs.txt`'te değişiklik notu yok: 21/2, 30, 35/1 ve 35/3-b'nin eski hâllerini bilen editör için bir künye notu önerilir.

**Bankadaki sorular (`ih-ders-sorulari.txt`): 12 bulgu**

| Soru | Bulgu | Öneri |
|---|---|---|
| [63] "hangisi yanlıştır" | B şıkkı ("komite oybirliği olmadan kabul edilemezliğine karar verdiyse … kesin değildir") 28/1'e göre de yanlıştır (komite yalnız oybirliğiyle karar verir; oybirliği yoksa karar yoktur, dosya Daire'ye gider). **İki yanlış önerme** (B ve E) | Esasa ilişkin kusur adayı; B yeniden yazılmalı ya da soru çekilmeli (yayındaki soru düzeltme ilkesi) |
| [15] | A "Başvurunun imzalı olmaması": Sözleşme'de imza şartı yok (35/2-a "isimsiz"); imza İçtüzük şartıdır. Metne göre A da "kabul edilemezlik kararı verilemez" okunabilir: **iki doğru şüphesi** | A "isimsiz olması" yapılmalı |
| [536] | **DÖRT ŞIKLI** (Beş Şık Kuralı) | uyarı |
| [547] | **DÖRT ŞIKLI**; 43/1 cümlesinin aynen kopyası (boşluk doldurma) | uyarı |
| [567] | **DÖRT ŞIKLI** | uyarı |
| [16] | Anahtar (A: tazminat talepten bağımsız resen verilir — yanlış) İçtüzük md 60'a dayanır; Sözleşme metni sessiz. E ("en önemli karar ve yaptırım") öğreti | bilgi |
| [57] | B (toplantı yeter sayısı 2/3) ve C (karar yeter sayısı) Sözleşme'de yok (İçtüzük) | bilgi |
| [129] | B "nihai iç hukuk kararının **tebliğinden** itibaren 4 ay" doğru önerme olarak sunulmuş; metin "kesin karar **tarihinden** itibaren" der (tebliğ içtihattır) | bilgi; anahtar (D) etkilenmez |
| [149] | E ("ilgili devlet … işlemini geri almak zorunda değildir") öğreti/tartışmalı (46/1 "kesinleşmiş kararlara uymayı taahhüt") | bilgi |
| [54] | Anahtar "Avrupa İnsan Hakları Divanı": 11. Protokol'le yerini alınan kurum Komisyon ve eski (yarı zamanlı) Mahkeme'dir; [55] aynı kökte "Komisyon"u anahtar yapıyor: iki soru çelişkili, konu tarih/öğreti | bilgi; birinin çekilmesi değerlendirilmeli |
| [48], [64]-B/C | "Büyük Daire'ye itiraz" terimi; metin "gönderilmesini isteme" der | dil |
| [72] | "Avrupa İnsan Hakları Komiseri" — metindeki ad "Avrupa Konseyi İnsan Hakları Komiseri" | dil |

Mükerrer kümeler (bilgi): [11] [62] [69] (devlet başvurusunda Daire); [36] [46] (başkanı Genel Kurul seçer); [1] [6] [115] (15. Protokol, dört ay); [13] [14] (dört ay); [19] [379], [20] [380], [21] [381] (tarihler). [9]'daki "70" çeldiricisi eski 23/2'nin değeridir ama aday yaşı ↔ görev bitiş yaşı farklı kavram olduğundan iki doğru doğurmaz.
