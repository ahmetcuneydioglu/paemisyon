# Doc 59 / 01 — Düello web planı (paemisyon.com)

Durum: **PLAN, onay bekliyor** (30 Kas 2026). Kod yazılmadı.
Mobil taraf: `00-plan.md`. Düello iOS 2.1.0 (10) ve Android 2.1.0 (12) ile mağazalara gönderildi;
bayrak (`duel.enabled`) kapalı, yalnız admin ve beta görüyor.

## 1. Amaç ve sınır

Web'de düello, mobildekiyle **aynı oyun**dur: aynı kuyruk, aynı salonlar, aynı lig puanı, aynı
sıralama. Web kullanıcısı mobil kullanıcıyla eşleşir. Kural istemcide yaşamaz; web yalnız çizer.

Kapsam içi: merkez, rakip arama, kodla oynama, davet, salon (kur / katıl / hızlı), maç ekranı
(lobi → geri sayım → soru → kapanış → sonuç), yanlış inceleme, sıralama, istatistik, şikâyet,
engelleme, Bugün kartı, uygulama geneli davet şeridi.

Kapsam dışı (bu planda yok): web push ile davet bildirimi, masaüstüne özel yeni oyun kipleri,
antrenman rakibi (bot), public/SEO sayfası (düello sayfaları `robots: noindex`).

## 2. Sunucu: neredeyse hiç değişmiyor

Bütün uçlar hazır ve platformdan bağımsız (`/me/duel/*`): merkez, kuyruk, kod, davet, salon, maç
durumu, cevap, inceleme, sıralama, arkadaş, engel, şikâyet. Realtime de hazır: özel kanallar
`duel:<matchId>` ve `duel-user:<userId>`, yetki Supabase Realtime politikalarında.

Gereken küçük değişiklikler:

| # | Değişiklik | Neden |
|---|---|---|
| S1 | Bildirim tercih metni: "Mobil uygulamada; biri seni düelloya çağırınca" → platformsuz | Web'de de oynanacak |
| S2 | Web bildirim satırında `duel` hedefi `/duello`'ya bağlanır (`lib/routes.ts`) | Şu an bağlantısız |
| S3 | (Yalnız gerekirse) `/me/coach` → `brief.duel` web Bugün'de de okunur | Uç hazır; yeni alan yok |

Yeni tablo, yeni migration, yeni enum YOK. Eski mobil istemciler etkilenmez.

## 3. Bilgi mimarisi ve rotalar

Mobilde düello Çalış sekmesinin altında; web'de Çalış'ın karşılığı **Kütüphane**.

| Rota | Şablon | İçerik |
|---|---|---|
| `/duello` | kabuk (sidebar + içerik) | Merkez: 1'e 1 / Salon sekmeleri, lig özeti, rakip bul, kod, arkadaşlar, açık salonlar, çevrimiçi adaylar |
| `/duello/siralama` | kabuk | Düello sıralaması, dönem menüsü |
| `/duello/istatistik` | kabuk | İstatistikler, rozetler, gizlilik, engellenenler |
| `/duello/salon-kur` | kabuk (dar form) | Salon ayarları |
| `/duello/mac/[id]` | **L3 Odak** (`FocusFrame`, sidebar yok) | Lobi, geri sayım, soru, kapanış, sonuç: tek ekran, yüz `phase`'e göre |
| `/duello/inceleme/[id]` | L3 Odak (`wide`) | Yanlış ve boşların incelemesi |

Giriş noktaları:
- Sidebar: Kütüphane'nin alt öğesi olarak "Düello" (yalnız düello açıksa çizilir).
- Bugün: `DuelTeaserCard` (rakip bul · davet · hak doldu), mobildekiyle aynı sunucu alanı.
- Davet şeridi: kabukta (`app-shell`) sabit; maç ekranında gizli.
- Komut paleti (⌘K): "Düello", "Rakip bul", "Salon kur".

Rakip arama mobilde ayrı ekrandı (`/duello/ara`); web'de merkezin içinde bir durumdur (arama
kartı merkezde açılır), ayrı rota açılmaz. Eşleşince `/duello/mac/[id]`'e geçilir.

## 4. Mimari

```
src/lib/duel.ts              tipler (mobil `features/duel/types.ts` ile birebir) + saf yardımcılar
src/lib/duel.test.ts         saat/biçim yardımcılarının testleri (vitest)
src/components/duel/
  duel-queries.ts            React Query kancaları (hub, kuyruk, oyuncular, salonlar, sıralama…)
  use-duel-match.ts          maç durumu: GET yoklaması + Realtime hızlandırma + sunucu saat farkı
  use-duel-inbox.ts          kişisel kanal (davet) — tek paylaşılan abonelik
  duel-kit.tsx               alan bileşenleri (aşağıda)
  duel-dialogs.tsx           konu seçimi, kodla oyna, oyuncu çağır, şikâyet
  duel-hub.tsx / duel-match.tsx / duel-result.tsx / …   ekran gövdeleri
```

**Durum kaynağı:** mobildeki gibi GET yoklaması asıl yol, Realtime yalnız hızlandırır. Böylece
Realtime kopsa da oyun yürür. Web'de Realtime bugüne kadar hiç kullanılmadı; `@supabase/ssr`
tarayıcı istemcisi özel kanalları destekliyor (`realtime.setAuth()` + `private: true`).

**Saat:** sayaçlar sunucu saatine göre çizilir (`offsetMs`). Sekme arka plandayken tarayıcı
zamanlayıcıları kısar; sayaç her çizimde `Date.now() + offset`'ten hesaplanır, birikimli sayım
yapılmaz. Sekme öne gelince durum hemen yeniden istenir (`visibilitychange`).

**Görünürlük:** `GET /me/duel` 404 dönerse düello bu kullanıcıya kapalıdır; giriş noktaları
çizilmez. Ayrı web bayrağı açılmaz (tek bayrak, tek karar yeri).

## 5. Bileşenler

Mevcut web kitinden gelenler: `Button`, `Card`, `Badge`, `Dialog`, `Popover`, `SegmentedControl`,
`TextField`, `Switch`, `Notice`, `EmptyState`, `Skeleton`, `StatTile`, `ListRow`, `Question`
(soru kökü + şıklar), `KeyHint`, `FocusFrame`, `leaderboard-*` (kürsü, tablo, avatar).

Kite eklenecekler (yeniden kullanılabilir, tek ekrana özel değil):

| Bileşen | Not |
|---|---|
| `SelectMenu` | Kompakt açılır seçim (dönem); `Popover` üstüne, klavye ile gezilebilir |
| `CountdownRing`, `TimerBar` | Sunucu saatine bağlı; `prefers-reduced-motion`'da animasyonsuz |

Alan bileşenleri (`components/duel/duel-kit.tsx`), mobildekilerin web eşi:
`DuelAvatar`, `DuelScoreboard`, `RoomScoreboard`, `AnswerStrip`, `RevealPair`, `StandingList`,
`DuelPodium` (mevcut `leaderboard-podium` genelleştirilir), `LobbySeat`, `DuelCodeBox`,
`RewardTiles`, `CompareTable`, `ConnectionNotice`, `DuelInviteCard`, `DuelTeaserCard`,
`DuelPlayerRow`.

Token: yeni renk/ölçü eklenmez; hepsi `packages/tokens`'tan. Koyu tema ilk günden.

## 6. Web'e özgü tasarım kararları

- **Masaüstü maç ekranı:** soru ortada (≤65ch), sağda yardımcı panel: 1'e 1'de rakip kartı ve
  skor, salonda canlı sıralama. Dar ekranda panel üste iner (mobil düzeni).
- **Klavye:** şıklar `A–E` ve `1–5`; `Enter` yok (seçim anında gider, mobildeki gibi geri alınamaz).
  Kısayollar `KeyHint` ile görünür. Odak sırası ve `aria-live` ile süre/kapanış duyurusu.
- **Sayfadan ayrılma:** maç sürerken sekme kapatma/yenilemede tarayıcı uyarısı (`beforeunload`);
  uygulama içi gezinmede onay iletişim kutusu. Ayrılmak maçı bırakmak sayılmaz; sunucu kuralı
  geçerli (cevapsız sorular boş sayılır). Yeniden girince `activeMatchId` ile maça dönülür.
- **Çift sekme / çift cihaz:** aynı hesap iki yerde açıksa ikisi de aynı durumu görür; cevap ilk
  gelenden alınır (sunucu zaten tekil). Ek kilit yazılmaz.
- **Merkez masaüstü düzeni:** iki sütun: solda eylemler (rakip bul, kod, salon kur), sağda
  çevrimiçi adaylar / açık salonlar. Dar ekranda tek sütun.
- **Paylaşım:** kod kopyala + (varsa) `navigator.share`; yoksa yalnız kopyala.

## 7. Aşamalar

Her aşama kendi içinde biter: derlenir, test edilir, yerelde uçtan uca doğrulanır.

| Aşama | İçerik | Bitti sayılır |
|---|---|---|
| **W0 Tasarım** | Figma'da (PaemisyonNew, Düello sayfası) masaüstü + mobil web çerçeveleri: merkez, maç (soru/kapanış), lobi, sonuç, sıralama | Kullanıcı onayı |
| **W1 Temel** | `lib/duel.ts`, sorgular, `use-duel-match`, Realtime bağlantısı, kit eklemeleri (`SelectMenu`, sayaç), `/tasarim` sayfasına örnekler | tsc + vitest; Realtime'ın web'de bağlandığı yerelde görülür |
| **W2 1'e 1** | Merkez (1'e 1), rakip arama, kodla oynama, maç ekranı (geri sayım → sonuç), inceleme | Yerelde web ↔ bot tam maç; web ↔ simülatör tam maç |
| **W3 Salon** | Salon sekmesi, salon kur, lobi, hızlı salon, salon sonucu (kürsü) | Yerelde 3 oyunculu salon (web + 2 bot) |
| **W4 Sosyal** | Oyuncu çağırma, arkadaşlık, davet şeridi, Bugün kartı, şikâyet, engelleme, istatistik, sıralama | Davet web'de şerit olarak düşer; şikâyet panele ulaşır |
| **W5 Cila** | Klavye, ekran okuyucu, koyu tema, dar ekran, `beforeunload`, boş/hata durumları, S1–S2 | Kabul listesi (§9) |
| **W6 Yayın** | Deploy (bayrak kapalı → yalnız admin/beta), canlıda bot ile tur | Canlıda web ↔ mobil maç |

Sıra bilinçli: önce tek maç uçtan uca çalışır (W2), sonra genişler. W0 ile W1 paralel yürüyebilir.

## 8. Doğrulama

- Birim: `lib/duel.test.ts` (saat farkı, süre biçimi, puan biçimi), navigasyon testi.
- Uçtan uca (yerel): mevcut düzenek aynen: Docker `paemisyon_duel_test`, sahte auth (54999),
  `api-duello` (3999), botlar. Web `.env.local` yerel API'ye çevrilir, iş bitince geri alınır.
- Tarayıcı: masaüstü, tablet, mobil genişlik; açık/koyu tema; klavye ile baştan sona bir maç.
- Çapraz: web ↔ iOS simülatörü aynı maçta (aynı yerel API).
- Sunucu e2e (`duel-e2e.ts`, 214 kontrol) değişmeden geçmeli.

## 9. Kabul kontrolleri

1. Web'den "Rakip bul" ile mobil kullanıcıyla eşleşilir, maç iki tarafta aynı anda ilerler.
2. Realtime kapatıldığında (ağ sekmesinden) maç yoklamayla sorunsuz biter.
3. Sekme arka plana alınıp geri getirildiğinde sayaç doğru saniyeyi gösterir.
4. Maç ortasında sayfa yenilenince aynı maça, aynı soruya dönülür.
5. Bütün maç yalnız klavyeyle oynanabilir; süre ve sonuç ekran okuyucuya duyurulur.
6. Düello kapalı hesapta hiçbir giriş noktası görünmez; `/duello` doğrudan açılırsa boş durum çıkar.
7. Uygunsuz salon adı web'de de sunucu mesajıyla reddedilir; şikâyet panelde görünür.
8. 360 px genişlikte hiçbir ekran yatay kaymaz; dokunma hedefleri ≥ 44 px.
9. Açık ve koyu temada kontrast denetimi (`tokens:check`) geçer.

## 10. Riskler

| Risk | Karşılık |
|---|---|
| Web'de Realtime ilk kez kullanılıyor (çerez tabanlı oturum, belirteç yenileme) | W1'de tek başına kanıtlanır; yoklama asıl yol olduğu için Realtime hiç bağlanmasa da oyun yürür |
| Arka plan sekmesinde zamanlayıcı kısılması | Sayaç saatten hesaplanır; öne gelince durum yeniden istenir |
| Yoklama yükü (web kullanıcıları eklenince) | Mobildeki aralıklar aynen; sunucu yük sınaması (`duel-yuk.ts`) web açılmadan önce yeniden koşulur |
| Tasarım dili sapması (mobil ↔ web) | Aynı token'lar; W0'da Figma onayı; `/tasarim` sayfasında örnekler |
| Kapsam kayması | §1'deki "kapsam dışı" listesi bağlayıcı; yeni istek ayrı aşama olur |

## 11. Kullanıcıdan beklenen kararlar

1. **Zamanlama:** hemen mi, yoksa mağaza onayı + bayrak açılıp birkaç gün gerçek kullanım
   görüldükten sonra mı? (Öneri: sonra; W0 tasarımı şimdiden yapılabilir.)
2. **Giriş yeri:** sidebar'da Kütüphane'nin altında mı, yoksa kendi başına bir bölge mi?
   (Öneri: Kütüphane altı + Bugün kartı; mobil alt bardaki beş bölge korunur.)
3. **W0 Figma:** masaüstü çerçeveleri Figma'da çizilip onaya mı sunulsun, yoksa doğrudan
   `/tasarim` sayfasında canlı bileşenlerle mi gösterilsin? (Öneri: Figma, maç ekranı için.)
4. **Web push ile davet:** bu planda yok; ayrı aşama olarak eklensin mi?
