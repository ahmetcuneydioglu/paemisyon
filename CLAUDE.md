# Paemisyon — Proje Kuralları

Monorepo: `apps/api` (NestJS+Prisma), `apps/admin` (Next.js, :3001),
`apps/web` (Next.js, :3002), `apps/app` (**Expo / React Native** — Paemisyon 2.0
mobil, Doc 49 F1; yeni mobil iş BURAYA yazılır), `apps/mobile` (Flutter 1.x
mirası — yeni özellik almaz).
Ürün anayasası: `docs/24` (kullanıcı yolculuğu), `docs/25` (bilgi mimarisi).

## Tasarım ve kod kalitesi standartları (kullanıcı talebi — bağlayıcı)

Bu kurallar her UI kodu yazımında geçerlidir; "sonradan düzeltiriz" yaklaşımı yasaktır:

1. **Production kalitesi, ilk seferde.** Geçici component yok, placeholder yok,
   "çalışan ama çirkin" ekran yok. Premium hissi veren ürün hedeflenir.
2. **Tasarım sistemi önce gelir.** Her yeni ekran şu sistemleri KULLANARAK yazılır
   (sistem yoksa önce sistem kurulur):
   - Design token sistemi (renk, tipografi, spacing, radius, gölge)
   - Typography ölçeği · Spacing ölçeği · Color paleti · Icon seti
   - Component Library (buton, kart, liste satırı, sheet, progress, rozet…)
3. **Her component yeniden kullanılabilir** — tek ekrana özel widget/component
   yazılmaz; varyant parametreleriyle genelleştirilir.
4. **İlk günden:** Dark Mode desteği, animasyon/geçişler, accessibility
   (semantics/kontrast/dokunma hedefleri ≥44pt), responsive yapı (küçük telefon →
   tablet; web'de mobil → masaüstü).
5. **Mobil (Expo / React Native, `apps/app`):** Apple Human Interface Guidelines'a
   uygun his (iOS birincil hedef); Expo Router, bileşen kiti `src/components/ui`
   + `src/components/domain`, token'lar `packages/tokens` → `@tokens` köprüsü
   (`src/theme`). SwiftUI kullanılmıyor; Flutter (`apps/mobile`) 1.x mirasıdır.
6. **Web (Next.js + Tailwind):** token'lar CSS custom property + Tailwind theme
   olarak tek kaynaktan; koç kartları/seans oynatıcı web'de de aynı tasarım dilini
   kullanır.

## Çalışma prensipleri

- "Doğru geliştir" > hızlı geliştir; teknik borç bırakma.
- Büyük özellik: plan → onay → uygulama. Her özellik gerçek veriyle/E2E doğrulanır.
- Supabase pooler 15 bağlantı limiti: DB-yazma pencerelerinde backend durdurulur;
  scriptler `connection_limit=1` ile ve `apps/api/scripts/` altında çalıştırılır.
- `.env` ve SQL dump'ları asla commit edilmez. Secret değerler yalnız platform
  panellerine (Railway/Vercel) elle girilir.
- Koç kuralları SUNUCUDA yaşar (`/me/coach`); istemciler kural bilmez.
- Bildirim yalnız `NotificationsService.enqueue` ile gider (Doc 52, 26 Eki 2026):
  karar akışı (tercih, tavan, sessiz saat, sönüm, kill switch) tek yerde çalışır;
  `PushService.sendToUser/sendToAll` YOK, servisler FCM/SES'i doğrudan çağırmaz.
  İstemciler kural bilmez: kutu, rozet ve tercihler `/me/notifications/*`'tan okunur.
- Soru bankasının varlık nedeni "gerçek, kaynaklı çıkmış soru" güvenidir:
  AI soru üretimi yapılmaz; her sorunun kaynağı bankada KAYITLIDIR.
  **İSTİSNA (9 Eyl 2026, Doc 39; 10 ve 11 Eyl 2026'da genişletildi):** şu polis
  mevzuatında resmî madde metninden TÜRETİLMİŞ soru üretilebilir: 3201, 7068,
  5901, 5682, 2911, 2918 (Karayolları Trafik), 5395 (Çocuk Koruma), 6136
  (Ateşli Silahlar ve Bıçaklar ile Diğer Aletler) ve 5326 (Kabahatler) sayılı
  kanunlar; EGM Kurum İçi Bireysel Performans Değerlendirme Yönetmeliği;
  Yakalama, Gözaltına Alma ve İfade Alma Yönetmeliği; Adli ve Önleme Aramaları
  Yönetmeliği. (2918, 5395 ve son iki yönetmelik 11 Eyl 2026'da fiilen
  eklendi, 23 Eyl 2026'da kullanıcı onayıyla metne işlendi; 6136 ve 5326
  24 Eyl 2026'da kullanıcı onayıyla eklendi.) **11 Kas 2026'da kullanıcı
  onayıyla genişletildi:** 2559 (PVSK), 657, 4483, 6284, 3713, 6222, 4982,
  3071, 7201, 1774, 3628, 5607, 5726, 5253, 6698, 1481, 2860, 5188, 5233, 298,
  6458 ve 7245 sayılı kanunlar; Adli Kolluk Yönetmeliği; Çocuk Koruma Kanunu
  Uygulama Yönetmeliği; 6284 Sayılı Kanuna İlişkin Uygulama Yönetmeliği;
  Koruyucu ve Destekleyici Tedbir Kararlarının Uygulanması Hakkında
  Yönetmelik; Teknik Yöntemlerle Takip Sistemlerinin Kullanılmasına Dair
  Yönetmelik; Emniyet Atama ve Yer Değiştirme Yönetmeliği. (6458 ve 7245'te
  türetim, resmî metin bankaya aktarıldıktan sonra yapılır.) **24 Kas 2026'da
  kullanıcı onayıyla polis mevzuatı DIŞINA genişletildi (Doc 39/19):** T.C.
  Anayasası; 5237 sayılı Türk Ceza Kanunu; 5271 sayılı Ceza Muhakemesi Kanunu;
  İdare Hukuku dersinin bankadaki kanunları (2577 İYUK, 2575, 2576, 5442, 5302,
  5393, 5018). Bu derslerde bankada çok sayıda çıkmış soru vardır: türetim
  yalnız bankada ölçülmemiş ya da az ölçülmüş hükümde yapılır, çıkmış sorunun
  ölçtüğünü yeniden ölçen soru yazılmaz. Öğretiye (maddesiz İdare Hukuku
  konuları, ceza genel teorisi) dayanan soru bu istisnaya GİRMEZ; dayanak
  yalnız bankadaki resmî madde metnidir. Anayasa dersine bağlı yan kanunlar
  (TBMM İçtüzüğü, 2820, 2839, 6271, 6216, 6085, 5275 vb.) bu genişlemede yoktur.
  **3 Ara 2026'da kullanıcı onayıyla genişletildi (Doc 39/20):** Polis Mevzuatı
  dersine sonradan alınan 4207, 4250, 5199, 7258 ve 2920 sayılı kanunlar; Özel
  Güvenlik Hizmetlerine Dair Kanunun Uygulanmasına İlişkin Yönetmelik; Emniyet
  Rütbe Terfileri ve Değerlendirme Kurulları Yönetmeliği; Terör ve Terörle
  Mücadeleden Doğan Zararların Karşılanması Hakkında Yönetmelik. **3 Ara 2026'da
  kullanıcı onayıyla İnsan Hakları dersinin uluslararası belgelerine genişletildi
  (Doc 39/21):** İnsan Hakları Evrensel Beyannamesi; Medeni ve Siyasi Haklara
  İlişkin Uluslararası Sözleşme; Ekonomik, Sosyal ve Kültürel Haklara İlişkin
  Uluslararası Sözleşme; BM İşkenceye Karşı Sözleşme; Birleşmiş Milletler
  Andlaşması; Avrupa Konseyi Statüsü. Dayanak bankadaki resmî Türkçe metindir
  (Resmî Gazete nüshası); öğreti, kuşak hakları ve düşünür konuları bu istisnaya
  GİRMEZ. AİHS ile 3686, 6328, 6701 sayılı kanunlar bu genişlemede yoktur.
  **3 Ara 2026'da kullanıcı onayıyla AİHS'e genişletildi (Doc 39/23):** Avrupa
  İnsan Hakları Sözleşmesi ve bankadaki ek protokolleri (1, 4, 6, 7, 12, 13, 16).
  Dayanak bankadaki metindir: Avrupa Konseyi'nin resmî Türkçe çevirisi
  (echr.coe.int, 11., 14. ve 15. Protokollerle değişik metin; RG nüshası eski
  olduğundan kullanılmaz). AİHM içtihadı, Komisyon/Mahkeme kararları, öğreti ve
  Türkiye'nin onay/çekince durumu (metinde yoksa) bu istisnaya GİRMEZ. 3686,
  6328 ve 6701 sayılı kanunlar bu genişlemede de yoktur.
  Şartı:
  soru ayırt edici bir `sourceLabel` taşır ("Mevzuat türetimi — <kanun> md <no>")
  ve doğrudan yayına ÇIKMAZ, `in_review`'a düşer; yayın kararı insanındır.
  Doc 39 hattından geçmiş türetim soruları panelde toplu yayınlanabilir
  (kullanıcı kararı 11 Kas 2026): toplu yayın her soruyu kendi kapısından tek
  tek geçirir (beş şık, tek doğru şık, madde künyesi — `topluOnayEngeli`),
  geçemeyeni gerekçesiyle atlar. "AI üretimi" etiketli sorular toplu yayına
  kapalı kalır. Bu istisna yalnız yukarıda sayılan mevzuatla sınırlıdır.
  **İSTİSNA (11 Eyl 2026, Doc 43):** "Analitik Akıl Yürütme" konusunda
  sentetik kurgulu soru üretilebilir. Bu istisnanın gerekçesi ötekinden
  FARKLIDIR: burada türetilecek bir kaynak metin yoktur, güven kaynağa değil
  KANITA dayanır. Şartı: sorunun tek cevaplı olduğu `aay-cozucu` ile öncüllerle
  tutarlı BÜTÜN dünyalar sayılarak kanıtlanmış olmalı; kurgu hiçbir hukuk normu
  öğretmemeli (nötr kurgu — nöbet, tim, kanal); soru "AI üretimi" ön ekli bir
  `sourceLabel` taşımalı ve `in_review`'a düşmeli. Yayın kararı insanındır.
  **İSTİSNA (23 Eyl 2026):** "Matematik ve Sayısal Mantık" konusunda sentetik
  soru üretilebilir. Gerekçe Analitik Akıl Yürütme istisnasıyla aynıdır: kaynak
  metin yoktur, güven KANITA dayanır. Şartı: doğru cevap bir betikle
  HESAPLANMALI ve beş şıktan yalnız birinin bu değeri karşıladığı betikle
  gösterilmeli (çözüm elle değil programla doğrulanır); soru yalnız metinle
  (gerekirse metin içinde tabloyla) ifade edilebilmeli — şekil, çizim ya da
  grafik görseli gerektiren tipler bu istisnaya girmez; kurgu hiçbir hukuk
  normu öğretmemeli; soru "AI üretimi" ön ekli bir `sourceLabel` taşımalı ve
  `in_review`'a düşmeli. Yayın kararı insanındır.
  **İSTİSNA (26 Eki 2026, Doc 53):** KONU ÖZETİ model
  tarafından üretilebilir. Bu bir soru değil, yeni bir içerik türüdür ve madde
  metninin yerine geçmez (madde metni AI ile üretilmez/özetlenmez ilkesi
  korunur). Şartı: özet kart dizisidir, her kart en az bir resmî maddeye
  referans verir; kartlardaki sayı ve süreler referans maddenin metninde
  geçtiği betikle gösterilir (`scripts/ozet-dogrula.ts`; türetilmiş sayı yalnız
  açık formülle); "Sınav der ki" istatistikleri model değil betik üretir; kayıt
  "AI özeti" ön ekli `sourceLabel` taşır ve `in_review`'a düşer. Yayın kararı
  insanındır. Olumsuz iddialar ("X Anayasa'da sayılmaz") betikle doğrulanamaz,
  insan incelemesi kaldırılamaz.
  **İSTİSNA (28 Eki 2026, Doc 54):** MADDE ÖZETİ model tarafından üretilebilir
  (kullanıcı görevi: PVSK içerik ve özetleme sistemi). Madde metninin yerine
  geçmez; her yüzeyde resmî metnin ALTINDA, "özet; resmî metin değildir" notuyla
  durur. Şartı: `article_summaries` kaydı tek maddeye bağlıdır; sayılar maddenin
  (ya da anılan aynı kanun maddesinin) metninde geçtiği betikle gösterilir
  (`madde-ozeti-dogrula.ts`); diğer mevzuat atfı yalnız metinde açıkça anılan
  kanun/madde; kanunda olmayan yetki/süre/şart/istisna yazılmaz; kayıt "AI madde
  özeti" ön ekli `sourceLabel` taşır, `in_review`'a düşer, mevzuat kontrol tarihi
  ve durumu (`verificationStatus`) tutulur. Madde metni tazelenince özet eskir ve
  yayından önce yeniden incelenir. Yayın kararı insanındır.
  **İSTİSNA (5 Kas 2026, Doc 56):** BİLGİ KARTI (flashcard) model tarafından
  üretilebilir (kullanıcı kararı 4 Kas 2026, Doc 56 §11 karar 1). Bu bir soru
  değil, ayrı bir içerik türüdür; madde metninin ve konu özetinin yerine geçmez.
  Şartı: kart bir konuya bağlıdır ve en az bir resmî maddeye referans verir
  (`FlashcardArticle`, madde sürümüyle); cevap ve açıklamadaki her sayı/süre
  referans maddenin metninde geçtiği betikle gösterilir (`kart-dogrulayici.ts`;
  türetilmiş sayı yalnız açık formülle, karşı örnek `counterNumbers` ile); aynı
  cevaba giden ikinci kart kusurdur; kanunda olmayan yetki/süre/şart/istisna
  yazılmaz; kayıt "AI bilgi kartı" ön ekli `sourceLabel` taşır, `in_review`'a
  düşer, mevzuat kontrol durumu (`verificationStatus`) tutulur ve madde
  tazelenince eskir. Tuzak kartlarındaki olumsuz iddialar betikle doğrulanamaz;
  insan incelemesi kaldırılamaz. Yayın kararı insanındır (yalnız admin). AI
  kaynaklı kartlar da toplu yayınlanabilir (kullanıcı kararı 6 Kas 2026): toplu
  yayın her kartı kendi kapısından (betik doğrulaması + mevzuat kontrolü +
  eskime) tek tek geçirir, geçemeyeni gerekçesiyle atlar.
  **İSTİSNA (14 Kas 2026, Doc 56 §12):** MEVZUATI OLMAYAN derslerde (Atatürk İlkeleri ve İnkılap Tarihi; kaynağı
  sağlandığında Silah Bilgisi) BİLGİ KARTI, resmî madde yerine KAYNAK PASAJINA dayanarak üretilebilir (kullanıcı
  kararı 14 Kas 2026). Gerekçe: bu derslerde türetilecek madde metni yoktur; güven, panele yüklenmiş ve denetçinin
  geri dönebildiği yazılı kaynağa dayanır. Şartı: kaynağı İNSAN sağlar (PDF'i kullanıcı indirir; kazıma yok) ve
  `source_documents` / `source_passages` olarak kaydedilir (`kaynak-ekle.ts`); her kart en az bir pasaja referans
  verir (`FlashcardPassage`); cevap ve açıklamadaki her tarih ve sayı referans pasajın metninde geçtiği betikle
  gösterilir (aynı `kart-dogrulayici.ts`); pasajda açıkça yazmayan olgu, tarih, neden-sonuç ya da "ilk/tek/en"
  nitelemesi yazılmaz; kaynak cümleleri kopyalanmaz (özgün kısa ifade); bankadaki sorular yalnız "ne soruluyor"
  bilgisidir, dayanak değildir; kayıt "AI bilgi kartı" ön ekli `sourceLabel` taşır (etikette kitap adı geçmez),
  `in_review`'a düşer, iki bağımsız denetçiden geçer. Yayın kararı insanındır. Kaynak metin ve künyesi yalnız
  panelde görünür: hiçbir kullanıcı ucu `source_*` tablolarını okumaz, kartta madde bağı satırı çıkmaz. Pasaj metni
  değişirse bağlı kart eskir. Bu istisna soru üretimini KAPSAMAZ; yalnız bilgi kartı içindir.
  **İSTİSNA (7 Ara 2026, Doc 39/24):** "Atatürk İlkeleri ve İnkılap Tarihi" dersinde KAYNAK PASAJINDAN TÜRETİLMİŞ SORU
  üretilebilir (kullanıcı onayı 7 Ara 2026; pilot). Dayanak yalnız bankadaki kaynak pasajıdır (`source_passages`,
  `inkilap-tarihi-meb-12`); pasajda açıkça yazmayan olgu, tarih, neden-sonuç ya da "ilk/tek/en" nitelemesi ne doğru şık
  ne açıklama dayanağı olur. Kaynak kitabın kendisinde hata bulunduğu için (Doc 56/07 §9, P9 listesi) cevabı tarih ya da
  sayı olan soru, değer pasajla birlikte genel kabul gören bilgiyle de örtüşüyorsa yazılır; kuşkulu ya da P9 listesindeki
  yerde soru yazılmaz. Bankada 742 soru vardır: türetim yalnız bankada ölçülmemiş açıda yapılır. Kaynak cümlesi kökte,
  şıkta ya da açıklamada kopyalanmaz. Soru "Kaynak türetimi — İnkılap Tarihi psj <pasaj no>" biçiminde `sourceLabel`
  taşır (etikette kitap adı geçmez; pasaj numarası dayanağı kayıtlı kılar), doğrudan yayına ÇIKMAZ, `in_review`'a düşer;
  yayın kararı insanındır. Silah Bilgisi bu istisnada YOKTUR.
- **DERS (konu anlatımı) içerik türü (7 Kas 2026, Doc 57) — istisna DEĞİL, tanım:**
  ders, kaynak kitaptan ÖZGÜN anlatımdır; kitabın cümleleri kopyalanmaz. Üretim
  hattı (kullanıcı kararı 7 Kas 2026): kapsam dosyası → MODEL TASLAĞI → insan
  düzenleme ve inceleme notu → panelde yayın. Model taslağı taşıyan bölüm
  `bolum.json`'da `aiDraft: true` olur ve ders `sourceLabel`'ı "AI taslak" ön eki
  alır (panelde görünür, kullanıcıya çıkmaz). Gövde altı blok türüyle sınırlıdır
  (karar 7 Kas 2026): metin, karşılaştırma tablosu, tanım, uyarı (tek ton),
  örnek, madde bağı, "sınavda çıktı" sorusu — soru BANKADAKİ gerçek kaynaklı
  sorudur, derste yeni soru yazılmaz. Hedef uzunluk 600–1000 kelime/ders (kullanıcı kararı 10 Kas 2026: daha dolu
  ders; ilk üç bölümdeki 400–700 alt sınır kaldı), 4–10 ders/bölüm. Sayılar:
  madde bağı olan derste gövdedeki rakamlar madde metninde geçmeli (betik);
  TÜRETİLMİŞ sayı yalnız açık formülle ve yazıyla ("üye tam sayısı altı yüz
  olduğundan üçte biri iki yüz", dayanak md 75 bağı; karar 10 Kas 2026);
  tarihsel/karşılaştırma sayıları (eski seçilme yaşı, eski seçim dönemi) kaynaklı
  ve notlanmış olmak şartıyla yazıyla yazılabilir; kanun/İçtüzük düzeyindeki
  sayılar gövdeye girmez. Yapı: bölüm →
  ders → sürüm (`lesson_sections` / `lessons` / `lesson_versions`); yayın kapısı
  derstedir, en son sürüm `ders-dogrulayici.ts`'yi geçmeli ve `reviewNote`
  zorunludur; yayın kararı insanındır (yalnız admin, `/lessons`). Kaynak kitap
  künyesi (`sourceLabel`, `book` türü kaynak) kullanıcıya hiçbir yüzeyde
  gösterilmez; kaynakçada yalnız kamuya açık kaynaklar (URL, resmî madde) yer
  alır. Ders hâkimiyete girmez ve soru üretmez; "okundu" kullanıcı işaretidir.
  İçe aktarma: `docs/57-konu-anlatimi/<ders>/<bölüm>/bolum.json` + markdown →
  `scripts/ders-ice-aktar.ts` (in_review) → panel/`ders-yayinla.ts`.
- Kaynak etiketi son kullanıcıya GÖSTERİLMEZ (4 Eyl 2026 kararı) — ne denemede,
  ne alıştırmada, ne günün sorusunda, ne de public/SEO sayfalarında. Etiket
  sorunun geldiği kitabı/sınavı işaret ediyor ve onu dağıtmak istemiyoruz.
  Yalnız admin panelde görünür (soru listesi, deneme gözden geçirme).
  Uygulanışı: `SettingsService.showQuestionSource()` — tek karar noktası,
  varsayılanı KAPALI, panelden (Sorular) açılabilir. Denemede ise ayardan
  bağımsız, HER ZAMAN kapalıdır. Kaynak etiketi AI açıklama istemine de
  konulmaz (model açıklamada tekrarlayıp ayarı anlamsızlaştırır).
  **İSTİSNA (6 Eyl 2026, Doc 36):** "PAEM Çıkmış Sorular" ürününde resmî
  yayımlanmış sınavın adı public sayfalarda GÖSTERİLİR — orada sınavın kimliği
  ürünün kendisidir ve zaten kamuya açıktır. İstisna yalnız resmî sınavları
  kapsar; kitap/deneme etiketleri kural kapsamında kalmaya devam eder.
