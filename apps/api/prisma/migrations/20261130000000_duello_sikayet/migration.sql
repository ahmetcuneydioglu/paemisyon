-- Doc 59 §13: düello şikâyetleri (uygunsuz salon adı / kullanıcı adı / davranış).
-- Yalnız yeni tablo; mevcut tablolara ve enum'lara dokunmaz (eski istemci ve eski API etkilenmez).
CREATE TABLE "duel_reports" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "reporter_id" UUID NOT NULL,
    "match_id" UUID,
    "target_user_id" UUID,
    "reason" TEXT NOT NULL,
    "message" TEXT,
    "room_name" TEXT,
    "target_name" TEXT,
    "status" "ReportStatus" NOT NULL DEFAULT 'open',
    "resolved_by" UUID,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "resolved_at" TIMESTAMP(3),

    CONSTRAINT "duel_reports_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "duel_reports_status_created_at_idx" ON "duel_reports"("status", "created_at");
CREATE INDEX "duel_reports_reporter_id_created_at_idx" ON "duel_reports"("reporter_id", "created_at");
CREATE INDEX "duel_reports_target_user_id_idx" ON "duel_reports"("target_user_id");
CREATE INDEX "duel_reports_match_id_idx" ON "duel_reports"("match_id");

ALTER TABLE "duel_reports" ADD CONSTRAINT "duel_reports_reporter_id_fkey" FOREIGN KEY ("reporter_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "duel_reports" ADD CONSTRAINT "duel_reports_target_user_id_fkey" FOREIGN KEY ("target_user_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
ALTER TABLE "duel_reports" ADD CONSTRAINT "duel_reports_match_id_fkey" FOREIGN KEY ("match_id") REFERENCES "duel_matches"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- RLS: istemci bu tabloya HİÇ erişmez (yalnız API, service role). Açık + politika yok = kapalı.
ALTER TABLE "duel_reports" ENABLE ROW LEVEL SECURITY;
