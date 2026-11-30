-- Doc 59 §14: ev sahibi oyuncu (rakip bulunamayınca devreye giren sunucu oyuncusu).
-- Yalnız yeni tablo; mevcut tablolara ve enum'lara dokunmaz (eski istemci ve eski API etkilenmez).
CREATE TABLE "duel_bots" (
    "user_id" UUID NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "skill" INTEGER NOT NULL DEFAULT 60,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "duel_bots_pkey" PRIMARY KEY ("user_id")
);

ALTER TABLE "duel_bots" ADD CONSTRAINT "duel_bots_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- RLS: istemci bu tabloya HİÇ erişmez (yalnız API, service role). Açık + politika yok = kapalı.
ALTER TABLE "duel_bots" ENABLE ROW LEVEL SECURITY;
