-- Additive migration for SYNC-1 follow-up fixes (SYNC-5):
-- 1. Persist admin moderation takedown timestamp on learning.flashcard_variant so learner sync
--    and PATCH /api/flashcards/decks/{id} can never reactivate or fork an admin-moderated variant.
-- 2. Backfill admin_takedown_at for any historically admin-archived/drafted variants recorded
--    in ops.admin_audit_log.
-- 3. Idempotent at-rest FSRS-6 reconciliation for any learning.user_flashcard row that received
--    a legacy SM-2 review during the migrate-before-reload cutover window after
--    20261202110000_backfill_user_flashcard_fsrs6 ran.

ALTER TABLE "learning"."flashcard_variant"
  ADD COLUMN IF NOT EXISTS "admin_takedown_at" TIMESTAMPTZ(6);

UPDATE "learning"."flashcard_variant" AS fv
SET "admin_takedown_at" = m."created_at"
FROM (
  SELECT DISTINCT ON (lower(a."target_id"))
    lower(a."target_id") AS variant_id,
    a."action",
    a."created_at"
  FROM "ops"."admin_audit_log" AS a
  WHERE a."target_type" = 'learning.flashcard_variant'
    AND a."action" IN (
      'admin.flashcards.variant.archived',
      'admin.flashcards.variant.drafted',
      'admin.flashcards.variant.published'
    )
  ORDER BY lower(a."target_id"), a."created_at" DESC, a."id" DESC
) AS m
WHERE fv."id"::text = m.variant_id
  AND fv."status" <> 'active'
  AND fv."admin_takedown_at" IS NULL
  AND m."action" IN ('admin.flashcards.variant.archived', 'admin.flashcards.variant.drafted');

UPDATE "learning"."user_flashcard" AS uf
SET
  "scheduler_algorithm" = 'fsrs6-default',
  "stability" = CASE
    WHEN uf."interval_days" >= 1 THEN LEAST(36500.0::double precision, GREATEST(0.212::double precision, uf."interval_days"::double precision))
    WHEN uf."lapses" > 0 OR uf."state" IN ('learning', 'relearning', 'lapsed') THEN 0.212::double precision
    ELSE 1.0::double precision
  END,
  "difficulty" = LEAST(
    10.0::double precision,
    GREATEST(
      1.0::double precision,
      (5.0::double precision - 3.5::double precision * (CASE WHEN uf."ease_factor" > 0 THEN uf."ease_factor" ELSE 2.5 END - 2.5::double precision))
        + LEAST(1.5::double precision, 0.35::double precision * GREATEST(0, uf."lapses")::double precision)
    )
  ),
  "last_reviewed_at" = (
    SELECT MAX(re."reviewed_at")
    FROM "learning"."review_event" AS re
    WHERE re."user_flashcard_id" = uf."id"
  )
WHERE uf."stability" IS NOT NULL
  AND EXISTS (
    SELECT 1
    FROM "learning"."review_event" AS re
    WHERE re."user_flashcard_id" = uf."id"
      AND (uf."last_reviewed_at" IS NULL OR re."reviewed_at" > uf."last_reviewed_at")
  );
