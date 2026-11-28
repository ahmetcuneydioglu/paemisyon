-- Doc 59 §8 — Ortak lig puanı (29 Kas 2026). Şema DEĞİŞMEZ; yalnız veri taşınır.
-- 1'e 1 ve salon artık tek lig puanına (`rating`) işler. Salonda birikmiş kazanç/kayıp kaybolmasın:
-- yeni puan = lig + (salon − 1000), taban 100. `room_rating` sütunu SİLİNMEZ (yayın sırasında eski
-- API örneği onu okur); 1000'e çekilir ki bu betik ikinci kez koşarsa aynı farkı yeniden eklemesin.
UPDATE "duel_stats"
SET "rating" = GREATEST(100, "rating" + "room_rating" - 1000),
    "room_rating" = 1000
WHERE "room_rating" <> 1000;
