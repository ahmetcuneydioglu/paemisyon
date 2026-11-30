# 59 — Düello ve çok oyunculu salon · 27 Kas 2026

Kullanıcı kararı (27 Kas 2026): plan önerilen varsayılanlarla onaylandı. Rakip uygulamanın
ekranları yalnız işlev referansıdır; tasarım Paemisyon'un kendi dili ve bileşen kitiyle yapılır.

## 1. Kararlar

1. **Otorite sunucuda.** İstemci hiçbir tabloya erişmez; her şey `/api/v1/me/duel/*` üzerinden.
   Yeni tablolarda RLS açık, politika yok. Puan, doğruluk, süre ve sıralama API'de hesaplanır.
2. **Zamanlayıcı yok.** Maçın her fazı `phaseEndsAt` damgası taşır; `advance` (saf fonksiyon)
   maçı "şu an"a taşır. Süre dolumu herhangi bir okuma/cevap isteğinde tembel işlenir; hiç istek
   gelmezse süpürücü (15 sn'de bir, yalnız Railway) kapatır.
3. **Realtime yalnız taşıyıcı.** Supabase Realtime Broadcast, özel kanal: `duel:<maç>` (yalnız
   katılımcı) ve `duel-user:<kullanıcı>` (yalnız kendisi). Yayın API'den servis anahtarıyla çıkar,
   istemci yalnız dinler. Yayın düşerse istemci `GET matches/:id` yoklamasıyla aynı durumu alır.
4. **Kurum = modül** (`users.preferred_module_id`). Yalnız aynı modülün adayları eşleşir.
5. **Navigasyon:** altıncı sekme yok; giriş Çalış'ta + Bugün'de kart, ekranlar `/duello` yığınında.
6. **XP ayrı, lig puanı ayrı.** XP `xp_events` defterine yazılır (rütbe XP'sine Aşama 4'te eklenir);
   lig puanı `duel_stats.rating` (1'e 1, Elo) ve `room_rating` (salon), 1000'den başlar.
7. **Premium:** ücretsiz günde 5 maç (`duel.free_daily_limit`, 0 = sınırsız), premium sınırsız.
8. **Bayrak:** `duel.enabled` varsayılan KAPALI; kapalıyken yalnız admin ve beta rolleri görür.
9. **Kapsam:** yalnız mobil (`apps/app`); web sonra.
10. **Soru:** yalnız bankadaki yayında, iptal edilmemiş, premium olmayan, tam beş şıklı ve tek doğru
    cevaplı sorular; kök + şıklar 650 karakteri aşmaz (20 saniyede okunabilirlik). Yeni soru üretilmez.

## 2. Kurallar (tek yer: `duel.config.ts`)

1'e 1: 10 soru × 20 sn. Doğru 100 + kalan süre oranında en çok 50 hız bonusu; yanlış/boş 0.
Eşitlik: puan → doğru sayısı → doğru cevapların toplam süresi; üçü de eşitse berabere.
Geri sayım 3 sn, soru arası gösterim 3,5 sn, geç cevap toleransı 0,4 sn.
XP: galibiyet 60, beraberlik 25, mağlubiyet 10; salon 100 / 70 / 50, diğerleri 15.
Açık sorunun puanı kapanışta işlenir: rakibin puanı artınca "doğru bildi" diye sızmaz.
Ayrılan oyuncu sıralamada kalanların arkasına düşer; 1'e 1'de maç hemen biter.

## 3. Veri modeli (migration `20261127000000_duello`, eklemeli)

`duel_matches` (1'e 1 ve salon tek tabloda) · `duel_participants` · `duel_match_questions`
(sabit soru seti) · `duel_answers` · `duel_queue` · `duel_invitations` · `duel_stats` ·
`xp_events` · `friendships` · `user_blocks`.

Veritabanının kendisinin kapattığı yarışlar:

| Yarış | Kapı |
|---|---|
| Aynı soruya iki cevap | `duel_answers` birincil anahtarı (maç, soru, kullanıcı) + maç satırı kilidi |
| Aynı kullanıcı iki maçta / iki cihaz | kısmi tekil indeks `duel_participants(user_id) WHERE active` |
| Dolu salona çift katılım | kapasite sayımı maç satırı kilidi (`FOR UPDATE`) altında |
| Aynı rakibin iki maça verilmesi | modül başına `pg_advisory_xact_lock` + yukarıdaki indeks |
| Çift ödül | maç kilidi altında `rewarded_at` + `xp_events (user, source, source_id)` tekil |
| Aynı kişiye tekrar davet | kısmi tekil indeks `(from, to) WHERE status = 'pending'` |
| Çift "kabul" | davet satırı kilidi |

## 4. Uçlar (`/api/v1/me/duel`)

`GET /` merkez · `GET /active` yeniden bağlanma · `POST|GET|DELETE /queue` hızlı eşleşme ·
`POST /code`, `POST /join` kodla özel düello · `GET|POST /invitations`,
`POST /invitations/:id/respond`, `DELETE /invitations/:id` · `GET /matches/:id`,
`POST /matches/:id/answers`, `POST /matches/:id/leave`.

Anlık görüntü (`DuelSnapshot`) herkese aynıdır: faz, sunucu saati, faz bitişi, oyuncular (puan,
"cevapladı" bayrağı), açık soru (anahtarsız). `reveal` yalnız soru kapanınca dolar.

## 5. Aşamalar

1. **Altyapı — BİTTİ (27 Kas 2026).** Şema, motor, soru seçimi, eşleşme, kod, davet, süpürücü.
   30 birim testi + `scripts/duel-e2e.ts` (gerçek Postgres, 94 kontrol; istemdeki 16 senaryonun
   sunucu tarafı). Migration CANLIYA UYGULANMADI.
2. **1'e 1 ve salon ekranları — SÜRÜYOR (27 Kas 2026).**
   - Tasarım BİTTİ: Figma PaemisyonNew, sayfa "Düello" (`283:1735`), 35 çerçeve: 1'e 1 akışı,
     salon akışı (20–25), durumlar (04b son 5 sn, 10 bağlantı koptu, 11 rakip ayrıldı, 12 maça dön),
     30 yanlış inceleme, 40 sıralama, 41 istatistik, 50 küçük ekran + büyük yazı, açık tema kopyaları.
   - Sunucu BİTTİ: salon (kur, hızlı, katıl, hazır, başlat, çıkar, ayar, davet), oyuncu arama ve
     çevrimiçi listesi, engelleme, sıralama (mod × dönem × kapsam), maç sonu inceleme.
     `duel-e2e.ts` 149 kontrol.
   - Mobil BİTTİ: veri katmanı (`src/features/duel`), canlı maç kancası (`use-duel-match.ts`:
     yoklama esas, Realtime hızlandırıcı), saat yardımcıları + testi, kit
     (`components/domain/duel.tsx`, `duel-sheets.tsx`), galeri bölümü ve ekranlar:
     `(tabs)/kutuphane/duello/{index,siralama,istatistik}` (alt gezinme görünür),
     `duello/{ara,mac/[id],salon-kur,inceleme/[id]}` (tam ekran). Giriş: Çalış'ta "Düello"
     kısayolu, yalnız `useDuelEnabled()` (bayrak + rol, sunucu) açıksa. Bugün kartı YOK.
   - Doğrulama (27 Kas 2026, yerel): sahte Supabase Auth + yerel API + yerel sınama veritabanı.
     HTTP düzeyi gerçek zamanlı sınama 25/25 (süpürücü dahil). iPhone 17 Pro simülatöründe
     (açık tema) bot rakiple tam 1'e 1 maç, yanlış inceleme ve iki botla hızlı salon oynandı.
     Bu turda Realtime YOKTU (sahte auth): yalnız yoklama yolu sınandı.
3. **Salon:** sunucu ve tasarım Aşama 2'de bitti; ekranlar 1'e 1 ile birlikte yazılacak.
4. **Ödül ve sosyal — BİTTİ (27 Kas 2026), commit bekliyor.**
   - İki eklemeli migration: `20261127010000_duello_odul` (BadgeKind ve NotificationCategory'ye
     yeni değerler, `users.duel_seen_at`, `users.duel_discoverable`) ve `20261127010100_duello_rozetler`
     (sekiz rozet). Enum değeri aynı işlemde kullanılamadığı için rozet satırları ayrı dosyada.
   - XP: `rankScore`'a `bonusXp` eklendi; `xp_events` toplamı rütbe puanına (koç, liderlik) girer.
     Lig puanı rütbeyi etkilemez.
   - Rozetler: maç bitince commit'ten sonra `BadgeService.checkAndAward`; ölçü `duel_stats`.
     "Haftanın Lideri" pazartesi 04.10'da modül başına (en az 3 maç), tekil anahtarla.
     Bayrak kapalıyken düello rozetleri vitrinde yalnız kazanana görünür.
   - Çevrimiçi ve aranabilirlik `duel_seen_at`'e bakar (düello ekranını açış): düellosu olmayan eski
     sürüm kullanıcısı listelenmez, davet alamaz. `duel_discoverable` kapalıysa yalnız arkadaş görür.
   - Bildirim: yeni kategori `duel` (yalnız push, isteğe bağlı, sessiz saatte düşer), hedef `duel`
     (mobil `duello`, en az 2.1.0). Yalnız `NotificationsService.enqueue`; kişi düello ekranında
     değilse gönderilir, davet o zaman 10 dakika geçerlidir.
   - Arkadaşlık: istek, kabul/ret, çıkarma; karşılıklı istek kabul sayılır; engelleyince düşer.
   - Mobil: istatistikte rozetler ve "Ada göre bulunabileyim" anahtarı; davet sayfasında istekler ve
     arkadaşlar; 1'e 1 sonucunda rakibi ekleme; Ben'de "Düello istatistikleri" satırı.
   - Doğrulama: `duel-e2e.ts` 179 kontrol; simülatörde rozet listesi, gizlilik anahtarı ve arkadaş
     bölümleri görüldü. Push'un gerçekten teslimi, kabul/ret dokunuşları ve rozet verme anı ekranda
     denenmedi; panel ve web yalnız tip denetiminden geçti.
5. **Sağlamlaştırma — BİTTİ (27 Kas 2026), commit bekliyor.**
   - Durum okuması kilitsiz: `state()` önce `RepeatableRead` anlık görüntüsünden okur; yalnız fazın
     süresi dolmuşsa maç satırını kilitleyip ilerletir. Yoklamalar birbirini beklemez.
   - Yük sınaması `scripts/duel-yuk.ts` (yerel Postgres, gerçek motor, `connection_limit=4`):
     240 oyuncu (20 salon + 40 düello), saniyede bir yoklama → 254 istek/sn, yoklama p50 6 ms /
     p95 26 ms, cevap p95 71 ms, hata yok. 720 oyuncu → tavan ~316 istek/sn, p50 1,6 sn, havuz
     zaman aşımı (P2028) ×663. İki yükte de veri tutarlı: çift cevap yok, puan = cevap toplamı,
     ödül satırı = oyuncu sayısı, asılı oyuncu yok. Sonuç: dört bağlantılık payla aynı anda
     ~250 oyuncu rahat; üstü için havuz payı ya da yoklama aralığı büyütülür (Realtime çalışırken
     istemci yoklamayı seyreltebilir — henüz yapılmadı).
   - Bağlantı koptu uyarısı hiç çıkmıyordu (React Query `isError` yalnız denemeler bitince döner):
     `use-duel-match.ts` artık `failureCount` + `NetworkError`'a bakar, ağ hatasında süresiz dener.
     Simülatörde sunucu kapatılıp açılarak doğrulandı: uyarı çıktı, sunucu dönünce maç kaldığı
     sorudan sürdü.
   - Simülatörde ek tur: sıralama koyu temada.
   - YAPILMADI: Android (hazır derleme ve bağlı emülatör yok), iki gerçek cihazlı tur, Realtime
     kanalı ve push teslimi (ikisi de gerçek Supabase/FCM ister).

## 6. Canlıya geçiş

**27 Kas 2026 — üç migration CANLIDA** (`prisma migrate deploy`; kullanıcı kararı). Doğrulandı: on
tablo ve RLS, `duel_can_listen` (SECURITY DEFINER), `realtime.messages` üstünde
`duel_listen_own_channels` politikası, `users.duel_seen_at` / `duel_discoverable`. Bayrak satırı yok
(varsayılan kapalı).

**Sekiz rozet satırı GERİ ALINDI.** Canlıdaki API hâlâ düellosuz eski kod; eski Prisma istemcisi
`badges` tablosunu bütün kolonlarıyla okur ve tanımadığı `BadgeKind` değerinde hata verir
(`/me/coach`). Satırlar birkaç dakika canlıda kaldı, kazanan yoktu, silindi. Aynı tuzak
`notifications.category = 'duel'` için de geçerli: düello kodu canlı veritabanına eski API
çalışırken BAĞLANMAMALI (davet bildirimi kuyruğa `duel` satırı yazar, eski işçi okuyamaz).

Kalan sıra:
1. Dal `origin/main` üstüne alınır (27 Kas'ta 44 ileri / 137 geri, yinelenen commit'ler var), API
   yayınlanır (bayrak kapalı).
2. API yayınlanınca rozet satırları yeniden eklenir: `20261127010100_duello_rozetler` içindeki
   INSERT (ON CONFLICT'li) elle çalıştırılır; migration kaydı zaten "uygulandı".
3. Admin/beta hesabıyla iki cihazda tur (Realtime ve push burada sınanır). Mobil sürüm yayılınca
   bayrak açılır.

## 7. Açık noktalar

- Çevrimiçi sinyali `users.last_active_at` üzerinden (merkez/arama çağrısı, en çok 30 sn'de bir
  yazılır; pencere 90 sn). Ayrı varlık (presence) tablosu yok.
- "Düelloda bulunabilir olayım" tercihi (kullanıcı kolonu ister) ve arkadaş listesi uçları Aşama 4.
- Figma'da rakamlar dosyanın "Metric" stili (Roboto Mono) ile çizili; uygulamada mono font yok,
  rakamlar `stat` rolüyle (Lora, tabular) çizilir. Şık satırı kodda mevcut `QuestionOption`'dır.
  27 Kas'ta Düello sayfası koda hizalandı (rakamlar Lora SemiBold, harf dairesi 28 pt).
- İkinci simülatör turu (27 Kas 2026, koyu tema): salon kur, bekleme odası (başkan, hazır, basılı tutup
  çıkarma onayı, başlat), kod bekleme ekranı, maça geri dön, maçtan ayrıl (mağlubiyet işlendi), istatistik;
  AX3 büyük yazıda merkez, arama, geri sayım, soru; iPhone SE'de (375 pt) merkez, geri sayım, soru.
  Düzeltilenler: kit `Sheet` klavyeden kaçınmıyordu (KeyboardAvoidingView), tek harfli aramada sonsuz
  iskelet, segment sekmesi büyük yazıda sola kırılıyordu (kit `ChoiceTabs` 1,3× + ortalı), geri sayım
  kartları eşit değildi ve ad kırpılıyordu, skor şeridi etiketi ve durum satırı AX3'te kırpılıyordu.
- Hâlâ görülmeyenler: Android; klavye açıkken alt sayfa (düzeltme yazıldı, ekranda DOĞRULANMADI);
  arkadaş çağır listesinin dolu hali; açıklama ve madde bağı gerçek içerikle. Mevcut `QuestionOption` harfi AX3'te 28 pt daireden taşıyor (düello öncesi kusur).

- Özel kanal yetkisi (`duel_can_listen`) gerçek Supabase'de henüz sınanmadı.
- Mevcut tabloların RLS durumu bu işin kapsamında incelenmedi (migration'larda hiç RLS yok).
- Zorluk dengesi yok: seçim rastgele, karışıkta konu başına tavanla. Gerekirse sonra.
- Haftalık sıralama ve "Haftanın Lideri" galibiyet sayısına bakar: çok oynayanı ödüllendirir.
  Bilinçli tercih; şikâyet gelirse en az maç eşiği ya da kazanma oranı karışımı düşünülür.
- Yük tavanı havuz payına bağlı (Aşama 5 ölçümü); canlıda API'nin payı dört bağlantı.

## 8. Sadeleştirme ve sınav bağı (29 Kas 2026, kullanıcı kararı)

Tasarım korunur; kurallar sadeleşir. Dal `claude/duello-sadelestirme`, migration `20261129000000_duello_ortak_lig`.

- **Sınav tek kaynaktan:** düello ayrı sınav/kurum alanı tutmaz, `users.preferred_module_id` okunur; istemciden
  sınav bilgisi alınmaz. Eşleşme, davet, kod, salon listesi, hızlı salon ve rövanş yalnız aynı sınavın adayları
  arasındadır. Sınav artık **kabul ve eşleşme anında da** karşılaştırılır (davet ile kabul arasında değişmiş olabilir).
- **Ortak lig puanı:** 1'e 1 ve salon tek `rating`e işler. `room_rating` sütunu duruyor ama yazılmıyor (yayın
  sırasında eski API örneği okur); migration salon kazancını lig puanına taşır (`rating + room_rating − 1000`).
  Salonun ağırlığı `DUEL_RULES.rating.roomFactor = 1,5`: eşit güçte salon birinciliği +18, 1'e 1 galibiyet +12.
- **Tek sıralama:** mod ve kurum süzgeci yok; bütün adaylar (PAEM + Misyon) aynı tabloda. Tüm zamanlar lig puanına,
  haftalık/aylık dönem içi NET lig puanına göre (eşitlikte galibiyet, az maç). `mode`/`scope` parametreleri yok
  sayılır. "Haftanın Lideri" aynı ölçüyle tek kişiye gider (en az üç maç, artı net puan).
- **Merkez kartı:** iki sekmede aynı kart — Lig puanı, Toplam maç, Galibiyet, Kazanma oranı (`hub.league`). Seri,
  salon birinciliği ve XP İstatistik ekranında.
- **Sınav değişince** (`UsersService` → `DuelEngineService.onModuleChanged`): kuyruk kaydı silinir, gelen/giden
  bekleyen davetler iptal edilir (karşı tarafa `invite_cancelled`), başlamamış lobiden çıkılır. BAŞLAMIŞ maç biter
  ve eski sınavın maçı olarak kalır; geçmiş yeniden sınıflandırılmaz. Temizlik aksarsa profil kaydı düşmez.
- **Farklı sınavdaki arkadaş** listede kalır (`sameExam: false`), davet düğmesi kapalıdır, sunucu da reddeder.
- **Metin:** "Oyuncu kapasitesi"; kurum ifadesi yok; "aynı sınava hazırlanan adaylar".

Doğrulama (yerel `paemisyon_duel_test`): e2e 194/194, birim 35/35, yük 120 oyuncu hatasız (p95 yoklama 11 ms);
gerçek HTTP ile `PATCH /me` sınav değişiminde kuyruk kaydı silindi; simülatörde merkez, sıralama, istatistik ve
salon kurma ekranları görüldü. Sınanmayan: koyu tema ve AX3 yeniden turu, canlı veri üzerinde migration.

## 9. UI/UX iyileştirmeleri (29 Kas 2026, kullanıcı isteği)

Dal `claude/duello-ux`. Görsel kimlik aynı; değişen yalnız düzen, etiket ve iki ortak bileşen.

- **Merkez:** lig kartı tek satırlık özet şeridine indi (lig puanı + günlük hak, dokununca İstatistik); konu ve ana
  düğme hemen altında. Üç istatistik İstatistik ekranında.
- **Süreli maç:** üst alan iki satır (ayrıl · skor/sayaç + süre çubuğu); soru ve şıklar `HintScrollView` içinde —
  yeni soruda başa döner, ekran dışında şık kalırsa alanın ALTINDA "Aşağıda şık var" ipucu (içeriğe binmez,
  içerik sığıyorsa hiç çıkmaz). Metin küçültülmez. Salonda "kim cevapladı" şeridi alta taşındı.
- **Soru uzunluğu (sunucu):** tavan süreye bağlı — 15 sn 350, 20 sn 450, 30 sn 650 karakter (kök + şıklar);
  dar konuda yetmezse 650'ye gevşer; tek şıkkı 120 karakteri aşan soru girmez (`DUEL_RULES.question`).
- **Arama boş durumu:** "Tekrar ara"nın yanında doğrudan "Arkadaşını çağır" ve "Kodla oyna"; sınav adı + konu yazılı.
- **Lobi:** en üstte "Otomatik başlar" / "Başkan başlatır" rozeti ve açıklaması, hazır sayacı + çubuk, katıldı /
  hazır / ayrıldı geçiş satırı (ekran okuyucuya duyurulur).
- **Sonuç:** kutular "Maç puanı · Lig puanı · XP"; salonda da Doğru / Yanlış / Boş ayrı; "Ort. cevap süresi" ve
  "boşlar sayılmaz" notu; inceleme düğmesi kapsama göre "Yanlışlar / Boşlar / Yanlış ve boşlar (N)".
- **Sıralama:** kendi satırım listedeyse altta ikinci kez sabitlenmez; açıklama ve sütun adı "dönem puanı" / "lig puanı".
- **Ortak bileşenler:** `ScreenHeader` (geri/kapat + başlık + sağ alan; stacked/inline) merkez, sıralama, istatistik,
  salon kur, lobi ve incelemede; `HintScrollView`; `SelectMenu` (önceki tur).
- **Sekmeler:** seçili sekmeye yeniden dokunmak o sekmenin köküne döner (Çalış, Denemeler, Mevzuat, Ben); başka
  sekmeden gelirken durum korunur. Önce gözlendi: dönmüyordu.

Doğrulama: e2e 194/194, birim 32/32; iOS simülatör (açık tema; koyu + en büyük yazıda merkez, 1'e 1 soru ve sonuç),
Android emülatör (merkez, 1'e 1 soru, geri tuşu onayı, arka plan/ön plan, API kapatılarak bağlantı kopması ve geri
geliş). AÇIK: kart–zemin ayrımı (belirteç değişikliği, galeri örneğiyle onaya sunulacak), küçük ekran (SE) turu,
davet ve kodla katılımın bu turda yeniden denenmesi, canlıda iki test hesabıyla son tur, gerçek Android cihaz.

**§9 ek doğrulama (29 Kas 2026, ikinci tur):** iOS'ta davet (gelen kart → kabul → maç), kodla katılım (kod üret → ikinci
hesap katılır → maç), arka plan/ön plan ve API kapatılarak bağlantı kopması/geri geliş; iPhone SE'de merkez ve uzun
soru. Kart–zemin: zemini koyulaştırmak (#FCF8EF) ikincil metin kontrastını 4,5'in altına düşürüyor (4,46) — REDDEDİLDİ;
öneri yalnız kenarlık `line` #D9D7CF → #CEC9BC (kenarlık/kart 1,44 → 1,65, metin kontrastı değişmez). Kullanıcı 29 Kas 2026'da
onayladı ve UYGULANDI: `design-tokens.json` → `node build.mjs` (ts + css + dart), kontrast testi 61/61. `tokens.css`
web'i de besler: paemisyon.com'da çizgi rengi bir sonraki web yayınında değişir (web'de görsel kontrol yapılmadı).

**§9 ek (29 Kas 2026, canlı son tur sonrası):** kullanıcı 20 sn'yi yetersiz buldu → 1'e 1 ve hızlı salon 30 sn
(`DUEL_RULES.duel` / `room.quick`); kurulan salonda 15/20/30 seçimi duruyor, varsayılan sunucunun süresi. Soru uzunluğu
tavanı 30 sn'de 650'ye ÇIKARILMADI (450): ek süre düşünmek için. Bir maç en çok ~5,5 dk sürer (önce ~4 dk).

## 10. Uygulama geneli davet şeridi (29 Kas 2026)

Boşluk: gelen davet yalnız Düello merkezi açıkken görünüyordu; başka sekmedeki kullanıcı (son 90 sn'de merkezdeydiyse
"çevrimiçi" sayıldığı için push da gitmeden) 60 sn'lik daveti kaçırıyordu.

- `DuelInviteHost` sekme kabuğunda (`(tabs)/_layout`): hangi sekmede olunursa olunsun gelen davet üstte `DuelInviteCard`
  olarak çıkar; "Kabul et" maçı açar. Merkezde çıkmaz (orada liste kartı var); odak ekranları (seans, deneme, maç) kök
  yığında olduğu için orada da çıkmaz. Bayrak kapalıysa kanal açılmaz, istek atılmaz.
- Haber kişisel Realtime kanalından; kanal kapalıysa dakikada bir `GET /me/duel/invitations` (bu uç "çevrimiçiyim"
  sinyali VERMEZ), uygulama öne gelince hemen. Kişisel kanal tek paylaşılan abonelik oldu (`useDuelInbox` sayaçlı).
- Push: çevrimdışı kişiye gider (`duel` kategorisi). Hedefin `minAppVersion`'ı 2.1.0: 2.0.0 sürümünde bildirim YİNE
  gelir, ama dokununca Düello yerine Bildirimler kutusu açılır. Gerçek cihazda henüz sınanmadı.

Doğrulama: yerel API ile iOS simülatörde Bugün sekmesindeyken davet → şerit → kabul → geri sayım. Realtime yolu yerelde
sınanamaz (sahte auth); şerit yoklama/öne gelme yoluyla çıktı.

## 11. Bugün ekranında Düello kartı (29 Kas 2026)

Kullanıcı düellonun daha görünür olmasını istedi. Karar: alt menüye sekme DEĞİL (beş sekme anayasal, iOS'ta beşten
fazlası "Diğer"e düşer), Bugün'e kart; Çalış'taki kısayol kalır. Figma: Düello sayfası "60 Bugün · Düello kartı"
(açık 296:1735, koyu 296:1821), üç durum.

- Yer: "Bugünün rotası" ile "Senin için" arasında. Koçun görev kartı ekranın tek birincil düğmesi olarak kalır; bu kartta
  dolgulu düğme yalnız davet durumunda çıkar.
- Veri: `GET /me/coach` → `duel` (`duel-teaser.ts`, tek sorgu; Bugün ayrı istek atmaz; "çevrimiçiyim" sinyali vermez).
  Durumlar sunucudan: `find` (N aday çevrimiçi · Rakip bul), `invite` (… seni çağırıyor · Kabul et), `limit` (hak doldu ·
  Premium). Düello kapalıysa `null`, kart çizilmez.
- Davet Bugün'de kartta görünürken uygulama geneli şerit aynı daveti ikinci kez göstermez.

Doğrulama: e2e 194/194, koç + düello birim testleri 177/177; iOS simülatörde açık temada `find`, koyu temada `invite`.
Bakılmayan: `limit` durumu ekranda, Android, küçük ekran ve büyük yazı.

## 12. Sürüm 2.1.0 (29 Kas 2026)

Düello (ve bilgi kartları derin bağlantısı) 2.1.0 ile mağazaya çıkar: `app.config.ts` sürümü 2.1.0. Bildirim hedefleri
(`duel`, `flashcards`) `minAppVersion` 2.1.0 taşır; bu sürümde bildirime dokunmak doğrudan ilgili ekranı açar. Bayrak
`duel.enabled` mağaza sürümü yayılmadan açılmaz.

## 13. Uygunsuz ad süzgeci, şikâyet ve engelleme (29 Kas 2026)

Neden: salon adı ve görünen ad kullanıcının yazdığı, başkalarının gördüğü içeriktir. Mağaza kuralı
(App Store 1.2) bu tür içerik için üç şey ister: süzgeç, şikâyet yolu, engelleme. Engelleme sunucuda
vardı ama uygulamada hiçbir yerde gösterilmiyordu.

- **Süzgeç** (`apps/api/src/common/uygunsuz-ad.ts`): salon adı (kurma + güncelleme) ve profil adı
  sunucuda süzülür; Supabase metadata'sından gelen ad da aynı kapıdan geçer. Üç liste (tam sözcük,
  ön ek, içinde geçen) yanlış alarmı düşük tutar: "Klasik Tim", "Sık Tekrar", "Tamamına Hâkim" geçer;
  "s.i.k.t.i.r", "0r0spu", "amk salonu" reddedilir. `ı` ile `i` bilerek ayrı tutulur. Süzgeç her şeyi
  yakalamaz; kaçanı şikâyet yolu kapatır. Yeni sözcük eklemek kod değişikliğidir (liste + test).
- **Şikâyet** (`duel_reports`, `POST /me/duel/reports`): neden `room_name | player_name | behavior |
  other`. Yalnız maçın oyuncusu şikâyet edebilir; aynı açık şikâyet yinelenmez; günde en çok 20.
  Salon adı ve oyuncunun görünen adı şikâyet anındaki hâliyle saklanır. Kimin şikâyet ettiği karşı
  tarafa gösterilmez. Mobilde giriş: salon lobisinin başlığındaki bayrak ve her sonuç ekranındaki
  "Bir oyuncuyu şikâyet et". Sıralama ve oyuncu arama listelerinden şikâyet yok (ortak maç şartı).
- **Engelleme**: şikâyet sayfasında "Bu oyuncuyu engelle" anahtarı; engel Düello › İstatistik ›
  Gizlilik'te listelenir ve kaldırılır.
- **Panel** (Hata Bildirimleri › Düello, `/admin/duel/reports`): kuyruk, çözüldü / yok say; admin
  için "Salon adını kaldır" (salon "Salon" adıyla görünür, `seq` artar) ve "Adı sıfırla" (görünen ad
  "Aday" olur). İkisi de denetim günlüğüne yazılır ve ilgili açık ad şikâyetlerini kapatır.
- Migration `20261130000000_duello_sikayet`: yalnız yeni tablo (RLS açık, politika yok); mevcut
  tablolara ve enum'lara dokunmaz. e2e 214 kontrol.

## 14. Ev sahibi oyuncular (30 Kas 2026, kullanıcı kararı)

Neden: yayının ilk günlerinde arayan aday çoğu zaman rakip bulamaz ("45 saniyede kimse çıkmadı").
İlk deneyen kişinin karşısına biri çıksın diye sunucuda yaşayan oyuncular eklendi. Mobil sürüm
gerektirmez: istemci botu sıradan bir rakip olarak görür.

- **Kimlik**: `duel_bots` satırı olan `users` kaydı (Supabase Auth kaydı yok, giriş yapamaz, sınava
  bağlı değil). Gerçek ad taşır; e-posta kişi kaydı `suppressed` açılır. Ekleme/açma-kapama:
  `scripts/duel-bot-ekle.ts`.
- **İnsan öncelikli eşleşme**: kuyrukta bekleyen adaya boştaki bir bot rakip olur
  (`DuelBotService.tryMatch`, kuyruk kilidi altında). Bekleme her aramada farklıdır (8–20 sn):
  hep aynı saniyede gelen rakip düzen belli eder. Bot aynı anda tek maç oynar; uygun bot yoksa
  arama olağan akışında sürer.
- **Tekrar yasağı** (kullanıcı isteği, 30 Kas): aynı aday aynı botla art arda oynamaz ve son 30 dk
  içinde oynadığı bot ona yeniden çıkmaz (kesin kural, eşleşme sorgusunda). Rövanş daveti: pencere
  içinde bir maç varsa %50 kabul, iki ve üstü maç varsa ret. Sekiz bot (dört kadın, dört erkek adı).
- **Oyun**: bot motorun gözünde sıradan oyuncudur (`engine.create` / `engine.answer`). Cevap süresi
  6–22 sn, aday cevapladıysa en geç 1,5–5 sn sonra; doğruluk `skill` yüzdesi, rakibin lig puanına
  göre %40–85 arasında kayar. Kararlar (maç, soru, bot) özetinden türer: saklanan plan yok
  (`duel-bot.logic.ts`).
- **Görünürlük**: 07.00–01.00 (TR) arasında çevrimiçi listesinde ve "N aday çevrimiçi" sayısında
  yer alır; 1'e 1 daveti 3–7 sn içinde cevaplar (kabulde maç gönderenin sınavında kurulur), maçtayken ve
  salon davetinde reddeder. Arkadaşlık isteğine cevap vermez. Salona girmez.
- **Ayrıştığı yerler**: XP olayı 0 yazılır (rütbe ve genel liderlik dışı), rozet verilmez, düello
  sıralamasında ve "Haftanın Lideri"nde görünmez. Lig puanı iki taraf için de olağan işler.
- **Günlük hak**: bot maçı ücretsiz adayın hakkından düşmez (`duel.bot_counts_daily` kapalı).
  Sonucu: gerçek rakip yokken ücretsiz aday bota karşı sınırsız oynar; "sınırsız düello" premium
  değeri azalırsa bu anahtar açılır.
- **Zamanlayıcı** (`DuelBotRunnerService`, yalnız canlı sunucu): bot maçtayken 2 sn'de bir, boşta
  10 sn'de bir tek hafif sorgu.
- **Ayarlar** (panel › Ayarlar): `duel.bots_enabled` (varsayılan kapalı), `duel.bot_counts_daily`.
- Migration `20261201000000_duello_bot`: yalnız yeni tablo (RLS açık, politika yok). e2e 244 kontrol,
  saf mantık 9 birim testi; simülatörde bota karşı maç ve rövanş daveti oynandı.
- Bilinen sınır: davet kabulünde maç, kişisel Realtime kanalı kapalıysa merkez yoklamasıyla (en çok
  30 sn) açılır; bu insan rakipte de böyledir.
