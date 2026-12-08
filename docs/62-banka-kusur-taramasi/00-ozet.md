# Doc 62 — Banka kusur taraması

Amaç: yayındaki sorularda ve madde başlıklarında bilinen/bilinmeyen kusurları kapatmak.
Kullanıcı kararı (8 Ara 2026): dört şıklı sorular şimdilik kalır; hatalı sorular ve bozuk madde
başlıkları denetlenir. Üç adım: ajansız tarama → ölçüm pilotu → hedefli tam denetim.

## Adım 1 — Ajansız tarama (8 Ara 2026, YAPILDI; hiçbir şey yazılmadı)

Betikler salt okur: `apps/api/scripts/banka-kusur-tara.ts`, `apps/api/scripts/madde-baslik-karsilastir.ts`.

| Tarama | Sonuç | Dosya |
|---|---|---|
| Cevap istatistiği (bugünkü sürüme ≥20 cevap; 3.635 soru ölçüldü) | 103 kuşkulu anahtar adayı | `01-istatistik-adaylari.md` |
| Açıklamadaki cevap harfi anahtarla çelişiyor | 5 (hepsi TCK) | `02-mekanik-bulgular.md` |
| Aynı metinli iki şık | 2 (Silah Bilgisi, Protokol) | `02-mekanik-bulgular.md` |
| Mükerrer soru (aynı kök + aynı şıklar) | 1 çift (5302, 2022 Kaymakamlık) | `02-mekanik-bulgular.md` |
| Aynı uzun kök, farklı anahtar metni | 15 grup (çoğu meşru varyant; bakılacak) | `02-mekanik-bulgular.md` |
| Doğru şık sayısı ≠ 1, boş şık/kök, şık sayısı 4–5 dışında | 0 | — |
| İşlenmemiş kullanıcı bildirimi | 0 (61 çözülmüş, 84 reddedilmiş) | — |
| `eskime-tara.ts` | 0 — betik artık kör: dipnotlar bankadan temizlendiği için ibare değişikliği göremiyor | — |
| Madde başlığı bozuk | 41 (31'inin resmî karşılığı bulundu) | `03-madde-basliklari.md` |
| Madde başlığı bankada boş, resmî metinde var | 1.437 | `03-madde-basliklari.md` |
| Madde başlığı dolu ama farklı | 85 (≈60'ı Anayasa'nın "II." sıra numarası; ≈20'si dipnot numarası artığı) | `03-madde-basliklari.md` |

Notlar:
- İstatistik adayı kusur değildir; 103'ün 45'i kaynak etiketli (resmî sınavsa anahtar korunur, soru çekilir ya da bildirilir).
- İstatistik yalnız 3.635 soruyu ölçebildi; kalan ~4.300 sorunun yeterli cevabı yok.
- Başlık karşılaştırması 10 mevzuatı atladı: uluslararası belgeler ve 6458 (kaynak mevzuat.gov.tr değil), 6284 Yönetmeliği ve Rütbe Terfi Yönetmeliği (kaynak çözülemedi).
- Boş başlıkların büyük kısmı baştan başlıksız alınmış kanunlar: 657 (263), 298 (169), TBMM İçtüzüğü (150), 2918 (145), 2820 (125), 5018 (87), 7201 (68), 2577 (66).
- Kaynak başlıklarının bazısında dipnot numarası artığı var ("…incelemesi1"); yazarken kırpılmalı.
- Göze çarpan: `a2cf5432` (CMK 226, tur 19'da kökü düzeltilen soru) kökte Resmî Gazete tarihini vermiyor; %58 "1/1/2027" diyor. Kök bu hâliyle çözülemez görünüyor — denetime girecek.

## Adım 1b — Kuşkulu 144 sorunun denetimi (9 Ara 2026, YAPILDI ve UYGULANDI)

137 sağlam, 7 kusurlu (2 arşiv, 2 kök, 3 açıklama düzeltmesi); düz anahtar yanlışı yok. ≈1,18 milyon token.
Ayrıntı: `04-denetim-sonucu.md`. Çıkarım: cevap istatistiği zayıf gösterge (103 adayın 5'i kusurlu).

## Adım 2 — Ölçüm pilotu (BEKLİYOR, kullanıcı onayı gerekir)

Adım 1'in ~125 kuşkulusu + ders başına orantılı ~250 soru; anahtarı görmeyen çözücü + ayrışmada çürütücü.
Tahmin 1,5–2 milyon token.

## Adım 3 — Hedefli tam denetim (pilot sonucuna göre)

## Madde başlıkları — UYGULANDI (9 Ara 2026, kullanıcı onayı "Evet, başlıklar")

Betikler: `madde-baslik-karsilastir.ts` (aday), `madde-baslik-yaz.ts` (yedekli yazma; yalnız `title` değişir).
Plan `05-baslik-plani.json` (+ `-ek.json`), geri alma kaydı `baslik-yedek.jsonl` (1.487 satır, eski → yeni).

| Tür | Yazılan |
|---|---|
| Bozuk başlık (kırpık, dipnot cümlesi) → resmî başlık | 33 |
| Başlığa yapışmış dipnot numarası / şerh kırpıldı | 20 |
| Başlık alanına düşmüş gövde cümlesi temizlendi (resmî başlık yok) | 12 |
| Boş başlık resmî metinden dolduruldu | 1.422 |

Yazılmayanlar:
- 15 aday (`tur: atla`): bölüm adı ya da artık olabilir ("Ek", "Ceza Hükümleri", 4250'nin altı başlığı…). Elle bakılmalı.
- Anayasa'da 61 başlıkta resmî metindeki sıra numarası ("II.", "A.", "3.") bankada yok; banka kendi içinde tutarsız
  (bazı maddelerde numara var). Biçim kararı kullanıcıda.
- 10 mevzuat karşılaştırılamadı (uluslararası belgeler, 6458, 6284 Yönetmeliği, Rütbe Terfi Yönetmeliği).
- Her mevzuatın İLK maddesi (yöntem çıkaramıyor) ve kaynakta da başlıksız maddeler: bankada 1.304 başlıksız madde kaldı,
  çoğu resmî metinde de başlıksız (PVSK, 6136, 3201, 1774…).
- Yazım sonrası tarama: bozuk kalıbına uyan başlık kalmadı.
