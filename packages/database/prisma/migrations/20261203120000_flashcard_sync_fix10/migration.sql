-- Additive migration for Flashcard Sync P1 review fixes (SYNC-4):
-- 1. Persist admin moderation takedown marker on learning.deck so learner sync can never
--    reverse a takedown even after reporter account erasure cascades ops.deck_report.
-- 2. Persist unclamped client timestamps (raw_client_updated_at / raw_deleted_at) alongside
--    60s-clamped LWW timestamps on learning.deck and learning.deck_card so out-of-order offline
--    writes from a fast client clock preserve causal ordering without blocking honest clocks.
-- 3. Preserve explicit FSRS 4-point rating ('again'|'hard'|'good'|'easy') on client_review_attempt
--    so mirrored Web/batch Easy reviews retain 8-day FSRS-6 GradeEasy parity across devices.
-- 4. Persist PUT /api/flashcards/sync/decks/{deckId} clientMutationId idempotency keys in PostgreSQL
--    so lost-response retries with omitted or clamped timestamps never overwrite intervening edits.

ALTER TABLE "learning"."deck"
  ADD COLUMN IF NOT EXISTS "raw_client_updated_at" TIMESTAMPTZ(6),
  ADD COLUMN IF NOT EXISTS "admin_takedown_at" TIMESTAMPTZ(6);

ALTER TABLE "learning"."deck_card"
  ADD COLUMN IF NOT EXISTS "raw_client_updated_at" TIMESTAMPTZ(6),
  ADD COLUMN IF NOT EXISTS "raw_deleted_at" TIMESTAMPTZ(6);

ALTER TABLE "learning"."client_review_attempt"
  ADD COLUMN IF NOT EXISTS "rating" VARCHAR(16);

CREATE TABLE IF NOT EXISTS "learning"."deck_sync_mutation" (
  "user_id" UUID NOT NULL,
  "client_mutation_id" VARCHAR(128) NOT NULL,
  "request_deck_id" UUID NOT NULL,
  "target_deck_id" UUID NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT NOW(),
  CONSTRAINT "deck_sync_mutation_pkey" PRIMARY KEY ("user_id", "client_mutation_id"),
  CONSTRAINT "deck_sync_mutation_user_id_fkey" FOREIGN KEY ("user_id")
    REFERENCES "profile"."user_profile" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX IF NOT EXISTS "idx_deck_sync_mutation_target_deck"
  ON "learning"."deck_sync_mutation" ("target_deck_id");
