-- Additive migration for FlashcardApp P1 sync & unified FSRS-6 scheduling.
-- Safe to apply online; keeps all existing SM-2 columns and Web contracts intact.

-- 1. learning.deck: sync metadata (direction + stable client_deck_key + client LWW clock + delta cursor index)
ALTER TABLE "learning"."deck"
  ADD COLUMN IF NOT EXISTS "direction" VARCHAR(16) NOT NULL DEFAULT 'jp_to_vn',
  ADD COLUMN IF NOT EXISTS "client_deck_key" VARCHAR(128),
  ADD COLUMN IF NOT EXISTS "client_updated_at" TIMESTAMPTZ(6);

CREATE UNIQUE INDEX IF NOT EXISTS "uq_deck_owner_client_key"
  ON "learning"."deck" ("owner_user_id", "client_deck_key")
  WHERE "client_deck_key" IS NOT NULL AND "status" <> 'archived';

CREATE INDEX IF NOT EXISTS "idx_deck_owner_updated_id"
  ON "learning"."deck" ("owner_user_id", "updated_at" ASC, "id" ASC);

-- 2. learning.deck_card: stable client_card_key + server updated_at + client LWW clock + soft-delete tombstone
ALTER TABLE "learning"."deck_card"
  ADD COLUMN IF NOT EXISTS "client_card_key" VARCHAR(255),
  ADD COLUMN IF NOT EXISTS "updated_at" TIMESTAMPTZ(6) NOT NULL DEFAULT NOW(),
  ADD COLUMN IF NOT EXISTS "client_updated_at" TIMESTAMPTZ(6),
  ADD COLUMN IF NOT EXISTS "deleted_at" TIMESTAMPTZ(6);

ALTER TABLE "learning"."deck_card"
  DROP CONSTRAINT IF EXISTS "uq_deck_card_position";
DROP INDEX IF EXISTS "learning"."uq_deck_card_position";

CREATE UNIQUE INDEX IF NOT EXISTS "uq_deck_card_position"
  ON "learning"."deck_card" ("deck_id", "position")
  WHERE "deleted_at" IS NULL;

CREATE UNIQUE INDEX IF NOT EXISTS "uq_deck_card_client_key"
  ON "learning"."deck_card" ("deck_id", "client_card_key")
  WHERE "client_card_key" IS NOT NULL;

CREATE INDEX IF NOT EXISTS "idx_deck_card_deck_updated"
  ON "learning"."deck_card" ("deck_id", "updated_at" ASC, "id" ASC);

-- 3. learning.flashcard_variant: back-of-card learner note (iOS backExtraText)
ALTER TABLE "learning"."flashcard_variant"
  ADD COLUMN IF NOT EXISTS "note" TEXT;

-- 4. learning.user_flashcard: FSRS-6 memory state (D/S/last_reviewed_at/algorithm)
ALTER TABLE "learning"."user_flashcard"
  ADD COLUMN IF NOT EXISTS "scheduler_algorithm" VARCHAR(32) NOT NULL DEFAULT 'fsrs6-default',
  ADD COLUMN IF NOT EXISTS "stability" DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS "difficulty" DOUBLE PRECISION,
  ADD COLUMN IF NOT EXISTS "last_reviewed_at" TIMESTAMPTZ(6);

-- 5. learning.review_event: client_mutation_id idempotency key for batch reviews
ALTER TABLE "learning"."review_event"
  ADD COLUMN IF NOT EXISTS "client_mutation_id" VARCHAR(128);

CREATE UNIQUE INDEX IF NOT EXISTS "uq_review_event_user_mutation"
  ON "learning"."review_event" ("user_id", "client_mutation_id")
  WHERE "client_mutation_id" IS NOT NULL;

-- 6. learning.client_review_attempt: append-only multi-device FSRS attempt log
CREATE TABLE IF NOT EXISTS "learning"."client_review_attempt" (
  "server_seq" BIGSERIAL PRIMARY KEY,
  "user_id" UUID NOT NULL,
  "client_mutation_id" VARCHAR(128) NOT NULL,
  "deck_id" UUID NOT NULL,
  "deck_card_id" UUID NOT NULL,
  "skill" VARCHAR(24) NOT NULL,
  "result" VARCHAR(24) NOT NULL,
  "hints" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  "content_version" VARCHAR(64) NOT NULL DEFAULT '',
  "elapsed_ms" INT,
  "answered_at" TIMESTAMPTZ(6) NOT NULL,
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT NOW(),
  CONSTRAINT "uq_client_review_attempt_user_mutation" UNIQUE ("user_id", "client_mutation_id")
);

CREATE INDEX IF NOT EXISTS "idx_client_review_attempt_user_seq"
  ON "learning"."client_review_attempt" ("user_id", "server_seq" ASC);

CREATE INDEX IF NOT EXISTS "idx_client_review_attempt_user_card"
  ON "learning"."client_review_attempt" ("user_id", "deck_card_id", "answered_at" DESC);
