-- Data migration: initialize FSRS-6 state (stability, difficulty, last_reviewed_at)
-- for existing SM-2 reviewed rows in learning.user_flashcard.
--
-- Guarantees:
--   1. Brand-new cards (state='new', repetitions=0, interval_days=0, lapses=0) remain NULL
--      so their first review initializes cleanly via FSRS-6 initial D/S.
--   2. Reviewed cards keep their exact existing due_at (zero schedule resets, zero future pushback).
--   3. Stability equals interval_days (clamped to [0.212, 36500]) because at desiredRetention=0.9,
--      FSRS-6 interval(S) == S. Lapsed/learning cards with interval_days=0 start at w[0]=0.212.
--   4. Difficulty maps SM-2 ease_factor linearly around 2.5 -> 5.0 with bounded lapse penalty,
--      clamped to [1.0, 10.0].
--   5. Idempotent: only updates rows where stability IS NULL.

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
  "last_reviewed_at" = COALESCE(
    uf."last_reviewed_at",
    LEAST(
      uf."due_at",
      COALESCE(
        (SELECT MAX(re."reviewed_at") FROM "learning"."review_event" re WHERE re."user_flashcard_id" = uf."id"),
        CASE
          WHEN uf."interval_days" > 0 THEN uf."due_at" - (uf."interval_days" * INTERVAL '1 day')
          ELSE uf."updated_at"
        END
      )
    )
  )
WHERE uf."stability" IS NULL
  AND (
    uf."repetitions" > 0
    OR uf."interval_days" > 0
    OR uf."lapses" > 0
    OR uf."state" <> 'new'
  );
