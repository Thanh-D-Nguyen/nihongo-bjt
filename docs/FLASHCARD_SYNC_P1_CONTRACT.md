# Flashcard Sync P1 & Unified FSRS-6 Backend Contract

- **Branch:** `sync-p1-backend-2026-12-02`
- **Protocol Version:** `syncVersion = 2`
- **Scheduler Algorithm:** `fsrs6-default` (FSRS-6, `py-fsrs 6.3.2` default parameters, `desiredRetention = 0.9`, `maximumInterval = 36500`, no learning steps, no fuzz)
- **Authoritative Backend:** Go API (`apps/api-go`) + PostgreSQL (`packages/database/prisma/schema.prisma`)
- **Audience:** iOS `FlashcardApp` sync integration lane & Web `/flashcards` maintainers

---

## 1. Authentication, CSRF & Ownership Rules

All endpoints below are guarded by `authn.LearnerGuard`:

- **Authentication:** Valid learner session cookie (`bjt_web_session`) or `Authorization: Bearer <token>`. Missing/invalid credentials return `401 Unauthorized` (`{"error":"unauthorized"}`).
- **CSRF (`authn.CSRFGuard`):** Required on all write endpoints (`POST`, `PUT`, `PATCH`, `DELETE`) — requests must carry a trusted `Origin` or `Referer` header (including Bearer-authenticated native clients). Untrusted or missing origin returns `403 Forbidden`.
- **Strict Ownership:**
  - `GET /api/flashcards/sync/changes` returns **only** decks where `owner_user_id = currentUserId` (never public decks of other users).
  - `PUT /api/flashcards/sync/decks/{deckId}` rejects attempts to modify another user's deck or claim another deck's `deckCardId` or another user's `primaryImageAssetId` with `403 Forbidden` (`{"error":"not owner"}`).
  - `GET /api/flashcards/reviews/attempts` returns **only** rows where `user_id = currentUserId`.
  - `POST /api/flashcards/reviews/batch` and `POST /api/flashcards/reviews/attempts:batch` verify the caller owns the deck (or it is an active public deck) before applying any mutation; unauthorized/unknown cards fail per-item without mutating state.

---

## 2. `UpdateDeck` (`PATCH /api/flashcards/decks/{deckId}`) Identity Guarantee

Previously, `UpdateDeck` ran `DELETE FROM learning.deck_card WHERE deck_id = $1` and re-inserted every card with new UUIDs. This is fixed:

- Existing `learning.deck_card` rows matched by `deckCardId` or `cardId` (`flashcard_variant.id`) are **updated in place** — their `deck_card.id` is preserved across text edits, reorders, and canonical/shared card forks.
- New cards accept an optional client-supplied UUID `deckCardId` (validated; rejected with `400` if malformed or `403` if owned by another deck) or receive a server-generated UUID when omitted.
- Omitted cards are **soft-deleted** (`deleted_at = NOW(), updated_at = NOW()`), creating tombstones visible to `GET /api/flashcards/sync/changes`, while hiding them from active deck/review queries (`deleted_at IS NULL`) and archiving orphaned custom variants.
- `DeckCardInput` also supports optional `note` (`flashcard_variant.note`, storing iOS `backExtraText`).

---

## 3. Sync & Review Endpoints

### 3.1 `GET /api/flashcards/reviews/sync-capabilities`

Restores the IOSK-18 capability probe expected by `BJTReviewSyncAPI.swift` and advertises P1 capabilities. Registered statically before `/{userFlashcardId}` so it never returns `405`.

- **Auth:** `LearnerGuard`
- **Response `200 OK`:**

```json
{
  "syncVersion": 2,
  "idempotentBatch": true,
  "deckCardIdentity": true,
  "attemptLogPull": true,
  "deckDeltaSync": true,
  "schedulerAlgorithm": "fsrs6-default",
  "maxItems": 100,
  "maxAgeDays": 3650
}
```

| Field | Type | Notes |
| --- | --- | --- |
| `idempotentBatch` | `bool` | IOSK-18 field; `true` when `POST /reviews/batch` deduplicates by `clientMutationId`. |
| `deckCardIdentity` | `bool` | IOSK-18 field; `true` when `POST /reviews/batch` accepts `deckCardId`. |
| `maxItems` | `int` | IOSK-18 field; max items per batch (`100`). |
| `maxAgeDays` | `int` | IOSK-18 field; max review age accepted (`3650` days for historical backfill). |
| `syncVersion` | `int` | P1 sync version (`2`). |
| `attemptLogPull` | `bool` | `true` when `POST /reviews/attempts:batch` & `GET /reviews/attempts` are available. |
| `deckDeltaSync` | `bool` | `true` when `PUT /sync/decks/{deckId}` & `GET /sync/changes` are available. |
| `schedulerAlgorithm` | `string` | `"fsrs6-default"`. |

---

### 3.2 `POST /api/flashcards/reviews/batch`

Idempotent batch review ingestion compatible with **both** iOS (`BJTReviewSyncAPI.swift`, keying by `deckCardId`) and Web offline queue (`flashcards-client.tsx`, keying by `userFlashcardId`). Applies FSRS-6 to `learning.user_flashcard` and mirrors self-recall attempts into `learning.client_review_attempt`.

- **Auth:** `LearnerGuard` + `CSRFGuard`
- **Request Body:**

```json
{
  "items": [
    {
      "clientMutationId": "c81d4e2e-bcf2-11e6-869b-7df92533d2db/0",
      "deckCardId": "550e8400-e29b-41d4-a716-446655440000",
      "rating": "good",
      "elapsedMs": 2400,
      "reviewedAt": "2026-12-02T09:31:10.000Z"
    }
  ]
}
```

- **Validation:**
  - `items`: `1..100` items (otherwise `400 Bad Request`).
  - `userId`: optional expected learner ID. Web sends it with each offline queue chunk. A mismatch with the authenticated session returns `409 Conflict` before any item is processed.
  - Per item:
    - `clientMutationId`: required, `1..128` trimmed chars.
    - `deckCardId` or `userFlashcardId`: at least one valid UUID required.
    - `rating`: `"again" | "hard" | "good" | "easy"`.
    - `reviewedAt`: optional RFC3339 / RFC3339Nano (defaults to server UTC now; rejected if older than `3650` days; future timestamps clamped to `serverNow + 60s`).
- **Response `200 OK`:**

```json
{
  "results": [
    {
      "clientMutationId": "c81d4e2e-bcf2-11e6-869b-7df92533d2db/0",
      "ok": true,
      "status": "applied"
    }
  ]
}
```

- **Per-Item Status Semantics:**
  - `ok: true, status: "applied"` — newly applied via FSRS-6; persisted to `learning.user_flashcard`, `learning.review_event`, and `learning.client_review_attempt`.
  - `ok: true, status: "duplicate"` — `(user_id, client_mutation_id)` already recorded; no state change (safe retry).
  - `ok: true, status: "superseded"` — `reviewedAt < user_flashcard.last_reviewed_at`; recorded in both `learning.review_event` and `learning.client_review_attempt` without overwriting the newer account schedule.
  - `ok: false, status: "not_found" | "invalid", error: "<reason>"` — permanent validation error or card not found / not accessible (`"invalid rating"`, `"card not found"`, `"user flashcard not found"`, `"review timestamp older than 3650 days"`). Non-empty `status` allows iOS `ReviewSyncInteractor` (`if result.ok || result.status != nil`) to mark permanent refusals done in `FileReviewSyncLedger`, whereas transient DB errors leave `status` omitted (`""`) for automatic retry.

---

### 3.3 `POST /api/flashcards/reviews/attempts:batch`

Append-only multi-skill FSRS attempt log push (all 3 iOS skills: `recognition`, `selfRecall`, `typedRecall`).

- **Auth:** `LearnerGuard` + `CSRFGuard`
- **Request Body:**

```json
{
  "items": [
    {
      "clientMutationId": "c81d4e2e-bcf2-11e6-869b-7df92533d2db/0",
      "deckCardId": "550e8400-e29b-41d4-a716-446655440000",
      "skill": "selfRecall",
      "result": "remembered",
      "hints": ["reading"],
      "contentVersion": "a3f5...",
      "elapsedMs": 2400,
      "answeredAt": "2026-12-02T09:31:10.000Z"
    }
  ]
}
```

- **Skill ↔ Result Mapping:**
  - `correct | incorrect` → `recognition`
  - `remembered | needsReview` → `selfRecall`
  - `typedCorrect | typedIncorrect` → `typedRecall`
  - (`skill` may be omitted and derived server-side; if supplied, it must match `result`.)
- **FSRS-6 Side Effect for `selfRecall`:**
  - `needsReview` → `again`; `remembered` with non-empty `hints` → `hard`; `remembered` with empty `hints` → `good` (or `easy` when optional `rating: "easy"` is supplied). If `rating` (`"again" | "hard" | "good" | "easy"`) is supplied, it must be consistent with `result` and `hints` or the item is rejected as `status: "invalid"`.
  - Cross-endpoint deduplication checks `(user_id, client_mutation_id)` across **both** `learning.client_review_attempt` and `learning.review_event` so duplicate mutations sent across `attempts:batch` and legacy `reviews/batch` never step FSRS-6 twice.
  - Updates `learning.user_flashcard` via FSRS-6 unless `answeredAt < last_reviewed_at` (in which case the attempt is **still saved** to `client_review_attempt` and `review_event` with a new monotonic commit-ordered `serverSeq`, and returns `status: "superseded"`).
- **Ownership:** Owner's own cards accept historical attempts even if the deck/card was archived or soft-deleted; foreign private cards return `ok: false, status: "not_found"`.
- **Response `200 OK`:**

```json
{
  "results": [
    {
      "clientMutationId": "c81d4e2e-bcf2-11e6-869b-7df92533d2db/0",
      "ok": true,
      "status": "applied",
      "serverSeq": 1042
    }
  ]
}
```

- **Per-Item Status Semantics:**
  - `ok: true, status: "applied" | "duplicate" | "superseded", serverSeq: <int64>` — accepted and persisted (or already persisted).
  - `ok: false, status: "not_found" | "invalid", error: "<reason>"` — permanent validation error or unauthorized/missing card; transient internal errors omit `status` so clients retry safely.

---

### 3.4 `GET /api/flashcards/reviews/attempts`

Pull learner review attempts ordered monotonically by `server_seq ASC`. Per-learner `server_seq` assignment is serialized immediately prior to transaction commit (`pg_advisory_xact_lock`), so neither backdated offline attempts nor out-of-order concurrent transactions can slip behind an already-advanced pull cursor.

- **Auth:** `LearnerGuard`
- **Query Params:**
  - `afterSeq` (optional `int64 >= 0`, default `0`)
  - `limit` (optional `1..500`, default `500`; values `> 500` are clamped to `500`)
- **Errors:** `400 Bad Request` on negative/non-integer `afterSeq` or non-positive/non-integer `limit`.
- **Response `200 OK`:**

```json
{
  "items": [
    {
      "serverSeq": 1042,
      "clientMutationId": "c81d4e2e-bcf2-11e6-869b-7df92533d2db/0",
      "deckId": "11111111-...",
      "deckCardId": "550e8400-...",
      "clientDeckKey": "dictionary-saved",
      "clientCardKey": "dict:dictionary-saved:vocabulary:...",
      "skill": "selfRecall",
      "result": "remembered",
      "hints": ["reading"],
      "rating": "hard",
      "contentVersion": "a3f5...",
      "elapsedMs": 2400,
      "answeredAt": "2026-12-02T09:31:10Z"
    }
  ],
  "lastSeq": 1042,
  "hasMore": false
}
```

*(Note: Web reviews submitted via `POST /api/flashcards/reviews/{userFlashcardId}` and batch self-ratings submitted via `POST /api/flashcards/reviews/batch` are mirrored into `client_review_attempt` with explicit 4-point `rating` (`"again" | "hard" | "good" | "easy"`) and `contentVersion = sha256(frontText + "\x1f" + reading + "\x1f" + backText)` matching iOS `StudyCard.contentVersion`, so iOS devices pull Web Easy/Good/Hard/Again reviews with exact 8-day FSRS-6 `GradeEasy` schedule parity. Pre-`SYNC-1` historical `review_event`-only duplicates carry no original card content hash and therefore backfill `contentVersion: ""` rather than attributing the historical review to post-edit card text.)*

---

### 3.5 `PUT /api/flashcards/sync/decks/{deckId}`

Idempotent card-level LWW upsert of a learner-owned deck and its cards.

- **Auth:** `LearnerGuard` + `CSRFGuard`
- **Path Param:** `deckId` — valid UUID (client-assigned or existing `serverDeckId`).
- **Request Body:**

```json
{
  "clientMutationId": "9f1c2e10-...",
  "clientDeckKey": "dictionary-saved",
  "titleVi": "Đã lưu từ từ điển",
  "titleJa": null,
  "descriptionVi": "Từ vựng đã lưu từ từ điển.",
  "descriptionJa": null,
  "direction": "jp_to_vn",
  "visibility": "private",
  "updatedAt": "2026-12-02T09:30:00.123Z",
  "deletedAt": null,
  "baseServerUpdatedAt": "2026-12-01T12:00:00.000Z",
  "cards": [
    {
      "deckCardId": "550e8400-e29b-41d4-a716-446655440000",
      "clientCardKey": "dict:dictionary-saved:vocabulary:123e4567-...",
      "frontText": "確認",
      "backText": "xác nhận",
      "reading": "かくにん",
      "note": "xác nhận lại lịch họp",
      "position": 0,
      "primaryImageAssetId": null,
      "removePrimaryImage": false,
      "updatedAt": "2026-12-02T09:30:00.123Z",
      "deletedAt": null
    }
  ]
}
```

- **Merge & Conflict Rules:**
  1. **Default privacy, partial-update preservation & explicit clearing:** New decks default to `visibility = "private"` (Decision 4) and `direction = "jp_to_vn"`. On updates to existing decks/cards, **omitting** `visibility`, `direction`, `titleJa`, `descriptionVi`, `descriptionJa`, `reading`, or `note` preserves the existing server value; explicitly sending `null` or `""` on `titleJa`, `descriptionVi`, `descriptionJa`, `reading`, or `note` clears the column to SQL `NULL`.
  2. **Clock separation, skew protection, idempotency & concurrency safety:** `updated_at` is the commit-ordered server watermark clock (`clock_timestamp()` monotonically advanced under a per-owner commit-time advisory lock, only bumped when a mutation actually changes state) used exclusively for `GET /api/flashcards/sync/changes?cursor=...`. `client_updated_at` stores the clamped client LWW timestamp (`<= serverNow + 60s`) so sequential offline pushes (`t0 < t1 < serverNow`) and lagging device clocks are compared accurately without silent drops. When `clientMutationId` (`1..128` chars) is supplied, assign a unique ID for each distinct mutation across all decks for the learner. Reuse it only when retrying that mutation. The server durably records `(user_id, client_mutation_id)` in `learning.deck_sync_mutation` and returns the current snapshot on retries without comparing payloads, overwriting intervening edits, or bumping the watermark.
  3. **System deck deduplication:** If `deckId` does not exist yet and `clientDeckKey` matches an existing active deck of the same user, the upsert merges into that canonical `serverDeckId` (returned in `snapshot.id`).
  4. **Card-level upsert & pre-arrival tombstones:** Cards already on the server that are **omitted** from `cards[]` are kept untouched. Deleting a card requires explicitly sending `deletedAt != null` for that card; if a card deletion arrives before its older offline creation, a pre-arrival tombstone is persisted so the older creation delivered afterward cannot insert the deleted card as active.
  5. **Edit-wins resurrection & irreversible admin takedowns:** If a learner-deleted deck was `archived` (or a card was tombstoned) and an incoming active edit has `updatedAt > existing.client_updated_at` (or `> deleted_at`), the deck/card is resurrected to active state. However, a deck archived by **admin moderation takedown** (`admin.flashcards.report.removed` or `admin.flashcards.deck.rejected` without subsequent admin re-approval) is forced `status = "archived"`, `visibility = "private"`, `share_token = NULL` and can **never** be reactivated or made public by learner sync.

     A clamped card tombstone uses raw timestamps to preserve order if the incoming edit is also clamped or the effective deletion time is still ahead of server time. Once the effective deletion time has passed, an unclamped edit newer than the effective deletion and update clocks can restore the card.
  6. **Deterministic ordering:** Active card positions are normalized to `0, 1, 2, ...` ordered by `(position, updated_at, deckCardId)`.
- **Response `200 OK`:** Canonical `DeckSyncSnapshot` (same shape as items in `GET /api/flashcards/sync/changes`, including both active cards and tombstoned cards with `deletedAt != null`).
- **Errors:** `400` (invalid UUID / missing `titleVi` or card text), `401`, `403` (foreign deck, foreign `deckCardId`, foreign `primaryImageAssetId`, or CSRF failure).

---

### 3.6 `GET /api/flashcards/sync/changes`

Pull delta of learner-owned decks and their cards (including archived deck tombstones and soft-deleted card tombstones) using an opaque `(updated_at, id)` watermark cursor.

- **Auth:** `LearnerGuard`
- **Query Params:**
  - `cursor` (optional opaque base64url token; pass `""` for cold restore)
  - `limit` (optional `1..100`, default `50`; values `> 100` are clamped to `100`)
- **Response `200 OK`:**

```json
{
  "decks": [
    {
      "id": "11111111-...",
      "clientDeckKey": "dictionary-saved",
      "titleVi": "Đã lưu từ từ điển",
      "descriptionVi": "...",
      "direction": "jp_to_vn",
      "visibility": "private",
      "status": "active",
      "updatedAt": "2026-12-02T09:30:00.456Z",
      "clientUpdatedAt": "2026-12-02T09:30:00.123Z",
      "cards": [
        {
          "deckCardId": "550e8400-...",
          "cardId": "770e8400-...",
          "clientCardKey": "dict:...",
          "position": 0,
          "frontText": "確認",
          "backText": "xác nhận",
          "reading": "かくにん",
          "note": "xác nhận lại lịch họp",
          "primaryImage": {
            "assetId": "...",
            "mimeType": "image/jpeg",
            "readUrl": "/api/media/.../private-preview"
          },
          "updatedAt": "2026-12-02T09:30:00.123Z",
          "deletedAt": null
        }
      ]
    }
  ],
  "nextCursor": "MjAyNi0xMi0wMlQwOTozMDowMC40NTZafDExMTExMTExLS4uLg",
  "hasMore": false
}
```

- **Errors:** `400 Bad Request` on malformed `cursor` or non-positive/non-integer `limit`; `401 Unauthorized`.

---

## 4. Unified FSRS-6 Specification (Go ↔ iOS Parity)

Implemented in `apps/api-go/internal/flashcardreview/fsrs.go`, verified against all 11 reference vectors (85 steps) from `FlashcardAppTests/FSRSReferenceVectors.swift` (`py-fsrs 6.3.2`) to `< 1e-9` tolerance:

- **Algorithm identifier:** `"fsrs6-default"`
- **21 Default Weights (`w[0..20]`):**
  `[0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542]`
- **Retention & Bounds:** `desiredRetention = 0.9`, `maximumInterval = 36500`, `minStability = 0.001`, `difficulty ∈ [1.0, 10.0]`
- **Constants:** `decay = -w[20]`, `factor = 0.9^(1/decay) - 1`
- **Core Equations:**
  - Initial stability: `S0(g) = max(0.001, w[g-1])` for `g ∈ {1=again, 2=hard, 3=good, 4=easy}`
  - Initial difficulty: `D0(g) = clamp(w[4] - exp(w[5]*(g-1)) + 1, 1, 10)`
  - Retrievability: `R(t, S) = (1 + factor * max(0, t) / S)^decay`, where `t = floor((reviewedAt - lastReview) / 86400s)`
  - Same-day (`t < 1`): `S' = S * increase`, `increase = exp(w[17]*((g-3)+w[18])) * S^(-w[19])`, clamped `increase >= 1` for `g != again`
  - Next stability (`t >= 1`):
    - Lapse (`g == again`): `S' = min(w[11]*D^(-w[12])*((S+1)^w[13]-1)*exp((1-R)*w[14]), S / exp(w[17]*w[18]))`
    - Recall (`g ∈ {hard, good, easy}`): `S' = S * (1 + exp(w[8])*(11-D)*S^(-w[9])*(exp((1-R)*w[10])-1) * hardPenalty * easyBonus)`
  - Next difficulty: `damped = D + (10 - D)*(-w[6]*(g-3))/9`, `D' = clamp(w[7]*D0_unclamped(easy) + (1-w[7])*damped, 1, 10)`
  - Interval: `days = clamp(roundHalfToEven((S / factor) * (R_desired^(1/decay) - 1)), 1, maxInterval)`
  - Card state on `learning.user_flashcard`: `"learning"` when `g == again`, `"review"` otherwise.
- **`GET /api/flashcards/reviews/due`:** Preserves all existing Web `DueCard` JSON fields (`id`, `cardId`, `state`, `dueAt`, `intervalDays`, `easeFactor`, `repetitions`, `lapses`, `leeched`, `comebackMode`, `card`, `primaryImage`) and additionally returns `schedulerAlgorithm`, `stability`, `difficulty`, `lastReviewedAt` (with `omitempty`).

---

## 5. SM-2 → FSRS-6 Data Migration Formula

Applied idempotently by migration `20261202110000_backfill_user_flashcard_fsrs6/migration.sql` and mirrored in Go `ConvertSM2ToFSRS6(...)` (lazy fallback for any unmigrated row):

1. **Brand-new cards (`state = 'new' AND repetitions = 0 AND interval_days = 0 AND lapses = 0`):**
   - `stability = NULL`, `difficulty = NULL`, `last_reviewed_at = NULL`. First review uses standard FSRS-6 `S0`/`D0`.
2. **Reviewed cards (any row with `repetitions > 0 OR interval_days > 0 OR lapses > 0 OR state <> 'new'`):**
   - **Due date (`due_at`):** **Preserved unchanged** — no card is reset to 0 and no due date is pushed forward on migration.
   - **Stability (`S`):** Because `interval(S, R=0.9) == S` identically in FSRS-6:
     - `interval_days >= 1` → `S = clamp(interval_days, 0.212, 36500.0)`
     - `interval_days == 0` and (`lapses > 0` or `state ∈ {'learning','relearning','lapsed'}`) → `S = 0.212` (`w[0]`, FSRS-6 initial stability for `again`)
     - `interval_days == 0` and `repetitions > 0` → `S = 1.0`
   - **Difficulty (`D`):**
     - `D = clamp(5.0 - 3.5 * (EF - 2.5) + min(1.5, 0.35 * max(0, lapses)), 1.0, 10.0)` (if `EF <= 0`, default `2.5`)
   - **Last review timestamp (`last_reviewed_at`):**
     - `LEAST(due_at, COALESCE(MAX(review_event.reviewed_at), due_at - interval_days * 1d (if interval_days > 0) else updated_at))`

### Representative Examples Verified by Automated Tests

| Card Type | Legacy SM-2 Input | Migrated FSRS-6 State | Next `good` on-time interval | Old SM-2 next interval |
| --- | --- | --- | --- | --- |
| Brand-new | `new`, EF 2.5, int 0, reps 0, lapses 0 | `NULL` (unreviewed) | `2d` (`S = 2.3065`) | `1d` |
| Lapsed learning | `learning`, EF 2.3, int 0, reps 0, lapses 1 | `S = 0.212`, `D = 6.05`, `due` kept | `2d` (after 1d) | `1d` |
| Mid-learning | `learning`, EF 2.5, int 4, reps 2, lapses 0 | `S = 4.0`, `D = 5.0`, `due` kept | `15d` | `10d` |
| Lowest EF | `review`, EF 1.3, int 10, reps 5, lapses 4 | `S = 10.0`, `D = 10.0`, `due` kept | `14d` | `13d` |
| Long interval | `review`, EF 2.5, int 180, reps 8, lapses 0 | `S = 180.0`, `D = 5.0`, `due` kept | `425d` | `450d` |

---

## 6. Additive Database Migrations

1. `packages/database/prisma/migrations/20261202100000_flashcard_sync_fsrs6/migration.sql`
   - `learning.deck`: `+direction`, `+client_deck_key`, `+client_updated_at`, partial unique `uq_deck_owner_client_key`, cursor index `idx_deck_owner_updated_id`.
   - `learning.deck_card`: `+client_card_key`, `+updated_at`, `+client_updated_at`, `+deleted_at`, partial unique `uq_deck_card_position (WHERE deleted_at IS NULL)`, partial unique `uq_deck_card_client_key`, index `idx_deck_card_deck_updated`.
   - `learning.flashcard_variant`: `+note`.
   - `learning.user_flashcard`: `+scheduler_algorithm`, `+stability`, `+difficulty`, `+last_reviewed_at`.
   - `learning.review_event`: `+client_mutation_id`, partial unique `uq_review_event_user_mutation`.
   - New table `learning.client_review_attempt` (`server_seq BIGSERIAL PRIMARY KEY`, `UNIQUE (user_id, client_mutation_id)`).
2. `packages/database/prisma/migrations/20261202110000_backfill_user_flashcard_fsrs6/migration.sql`
   - Idempotent SM-2 → FSRS-6 backfill for existing reviewed rows in `learning.user_flashcard`.
3. `packages/database/prisma/migrations/20261203120000_flashcard_sync_fix10/migration.sql`
   - `learning.deck`: `+raw_client_updated_at TIMESTAMPTZ(6)`, `+admin_takedown_at TIMESTAMPTZ(6)` so admin takedowns remain permanently non-reversible by learner sync (including across `client_deck_key`) even after reporter account erasure, and skewed offline deck clocks preserve causal order.
   - `learning.deck_card`: `+raw_client_updated_at TIMESTAMPTZ(6)`, `+raw_deleted_at TIMESTAMPTZ(6)` so arrival-time 60s clamping never reverses causal order between out-of-order offline card creations and deletions.
   - `learning.client_review_attempt`: `+rating VARCHAR(16)` for lossless 4-point rating (`again | hard | good | easy`) round-tripping.
   - New table `learning.deck_sync_mutation` (`PRIMARY KEY (user_id, client_mutation_id)`) for durable `PUT /api/flashcards/sync/decks/{deckId}` idempotency. Mutation records cascade when the learner profile is deleted.
4. `packages/database/prisma/migrations/20261206120000_flashcard_sync1_followup/migration.sql`
   - `learning.flashcard_variant`: `+admin_takedown_at TIMESTAMPTZ(6)` (plus idempotent backfill from `ops.admin_audit_log`) so learner sync and `PATCH /api/flashcards/decks/{id}` cannot reactivate or fork admin-moderated variants.
   - Idempotent at-rest FSRS-6 cutover reconciliation for any `learning.user_flashcard` row updated by legacy SM-2 between `20261202110000_backfill_user_flashcard_fsrs6` and API reload.

### Rollback Runbook (Pre-`SYNC-1` Binary Compatibility)

Migrations `20261202100000`, `20261202110000`, `20261203120000`, and `20261206120000` are schema-additive, **however a pre-`SYNC-1` Go binary is NOT drop-in compatible with live soft-deleted rows, stable `deck_card.id` identity, or mixed SM-2/FSRS-6 schedules** because:
1. Pre-`SYNC-1` SQL queries do not filter `learning.deck_card.deleted_at IS NULL` and would surface soft-deleted tombstones as active cards.
2. Hard-deleting `WHERE deleted_at IS NOT NULL` without archiving would permanently destroy sync tombstones needed by offline devices.
3. Pre-`SYNC-1` `UpdateDeck` executes `DELETE FROM learning.deck_card WHERE deck_id = $1` and re-inserts retained cards with brand-new UUIDs and `NULL` `client_card_key`, losing `deck_card.id` identity and orphaning `learning.client_review_attempt.deck_card_id` plus deleted-card tombstones.
4. A pre-`SYNC-1` binary writes SM-2 `interval_days` / `ease_factor` while leaving `stability`, `difficulty`, and `last_reviewed_at` non-null and stale for a later FSRS-6 re-deploy.

Therefore, forward-fix is the default operating posture. If an emergency binary rollback to a pre-`SYNC-1` commit is unavoidable, execute this exact repeatable, transactional two-phase runbook (verified by automated SQL integration tests parsing both phases directly from this document in `apps/api-go/internal/httpserver/handler_flashcard_sync_fix10_test.go` and `apps/api-go/internal/httpserver/handler_flashcard_sync_followup_test.go`):
- **Before starting the pre-`SYNC-1` binary (repeatable across multiple rollbacks in one atomic transaction):** record `T_rollback = NOW()`, move all live tombstones into `ops.rollback_deck_card_tombstones` via `DELETE ... RETURNING`, and snapshot all live `learning.deck_card` rows (`WHERE deleted_at IS NULL`) into `ops.rollback_deck_card_live_snapshot` so Phase 2 can reconcile legacy `UpdateDeck` delete-and-recreate UUID replacements and hard deletions:
  ```sql
  BEGIN;
  CREATE TABLE IF NOT EXISTS ops.rollback_deck_card_tombstones (
    LIKE learning.deck_card INCLUDING DEFAULTS,
    CONSTRAINT rollback_deck_card_tombstones_pkey PRIMARY KEY (id)
  );
  ALTER TABLE ops.rollback_deck_card_tombstones
    ADD COLUMN IF NOT EXISTS raw_client_updated_at TIMESTAMPTZ(6),
    ADD COLUMN IF NOT EXISTS raw_deleted_at TIMESTAMPTZ(6);
  WITH moved AS (
    DELETE FROM learning.deck_card WHERE deleted_at IS NOT NULL RETURNING *
  )
  INSERT INTO ops.rollback_deck_card_tombstones
  SELECT * FROM moved
  ON CONFLICT (id) DO UPDATE SET
    card_id = EXCLUDED.card_id,
    client_card_key = EXCLUDED.client_card_key,
    position = EXCLUDED.position,
    updated_at = EXCLUDED.updated_at,
    raw_client_updated_at = EXCLUDED.raw_client_updated_at,
    client_updated_at = EXCLUDED.client_updated_at,
    raw_deleted_at = EXCLUDED.raw_deleted_at,
    deleted_at = EXCLUDED.deleted_at;

  CREATE TABLE IF NOT EXISTS ops.rollback_deck_card_live_snapshot (
    LIKE learning.deck_card INCLUDING DEFAULTS,
    CONSTRAINT rollback_deck_card_live_snapshot_pkey PRIMARY KEY (id)
  );
  ALTER TABLE ops.rollback_deck_card_live_snapshot
    ADD COLUMN IF NOT EXISTS raw_client_updated_at TIMESTAMPTZ(6),
    ADD COLUMN IF NOT EXISTS raw_deleted_at TIMESTAMPTZ(6);
  INSERT INTO ops.rollback_deck_card_live_snapshot
  SELECT * FROM learning.deck_card WHERE deleted_at IS NULL
  ON CONFLICT (id) DO UPDATE SET
    deck_id = EXCLUDED.deck_id,
    card_id = EXCLUDED.card_id,
    client_card_key = EXCLUDED.client_card_key,
    position = EXCLUDED.position,
    created_at = EXCLUDED.created_at,
    updated_at = EXCLUDED.updated_at,
    raw_client_updated_at = EXCLUDED.raw_client_updated_at,
    client_updated_at = EXCLUDED.client_updated_at,
    raw_deleted_at = EXCLUDED.raw_deleted_at,
    deleted_at = EXCLUDED.deleted_at;
  COMMIT;
  ```
- **Before re-deploying the `SYNC-1+` FSRS-6 binary (atomic transaction with live-link reconciliation, explicit LWW collision policy, and zero backup leftovers):**
  1. **Reconcile live links replaced by pre-`SYNC-1` `UpdateDeck`:** for each `(snap.deck_id, snap.card_id)` in `ops.rollback_deck_card_live_snapshot` matching a current live `learning.deck_card` row with `live.id <> snap.id` (where `snap.id` is absent), restore `id = snap.id` and `client_card_key` in place, re-point any rollback-window `learning.client_review_attempt` rows from `live.id` to `snap.id`, and advance `learning.deck.updated_at`. *Limitation:* reconciliation matches on `(deck_id, card_id)`; if a pre-`SYNC-1` `UpdateDeck` edit forked a canonical/shared card into a new variant (`card_id` changed), the original link becomes a tombstone in Step 2 below and the forked variant remains live as a new card (zero data loss, deterministic sync convergence).
  2. **Convert live links deleted during rollback into tombstones:** move any remaining `ops.rollback_deck_card_live_snapshot` rows whose `snap.id` is absent from `learning.deck_card` into `ops.rollback_deck_card_tombstones` with `deleted_at = GREATEST(NOW(), snap.updated_at + INTERVAL '1 microsecond')`, then drain `ops.rollback_deck_card_live_snapshot` (`0` rows left).
  3. **Edit-wins collisions (`live.updated_at > COALESCE(r.client_updated_at, r.deleted_at, r.updated_at)`):** if the learner intentionally re-added/updated the card during the rollback window strictly after the archived tombstone, keep the newer live link active (preserving `client_card_key` if unset) and retire the superseded tombstone from `ops.rollback_deck_card_tombstones`.
  4. **Tombstone-wins collisions (`COALESCE(r.client_updated_at, r.deleted_at, r.updated_at) >= live.updated_at`):** if a colliding live link is older than or equal to the archived tombstone, tombstone the live link in place and retain the original link ID as a second tombstone when the IDs differ. The live link keeps the shared client key. If both links point to the same variant, restore the original ID with an archived copy so both IDs can block stale creations.
  5. **Non-colliding tombstones:** move all remaining rows from `ops.rollback_deck_card_tombstones` back into `learning.deck_card` (leaving `0` rows in both `ops.rollback_*` tables), advance `learning.deck.updated_at` on affected decks, reset stale FSRS-6 columns on rows touched during rollback (`updated_at >= T_rollback`), and re-run the idempotent `20261202110000_backfill_user_flashcard_fsrs6` SQL:
  ```sql
  BEGIN;
  WITH replaced AS (
    SELECT live.id AS old_live_id, snap.id AS orig_id, snap.deck_id, snap.client_card_key AS snap_key
    FROM ops.rollback_deck_card_live_snapshot snap
    JOIN learning.deck_card live
      ON live.deck_id = snap.deck_id
     AND live.card_id = snap.card_id
     AND live.deleted_at IS NULL
     AND live.id <> snap.id
    WHERE NOT EXISTS (SELECT 1 FROM learning.deck_card other WHERE other.id = snap.id)
  ),
  reconciled_links AS (
    UPDATE learning.deck_card live
    SET id = r.orig_id,
        client_card_key = COALESCE(
          live.client_card_key,
          CASE WHEN r.snap_key IS NOT NULL AND NOT EXISTS (
            SELECT 1 FROM learning.deck_card other
            WHERE other.deck_id = live.deck_id AND other.client_card_key = r.snap_key AND other.id <> live.id
          ) THEN r.snap_key END
        )
    FROM replaced r
    WHERE live.id = r.old_live_id
    RETURNING r.old_live_id, r.orig_id, r.deck_id
  ),
  repointed_attempts AS (
    UPDATE learning.client_review_attempt a
    SET deck_card_id = rl.orig_id
    FROM reconciled_links rl
    WHERE a.deck_card_id = rl.old_live_id
  )
  UPDATE learning.deck d
  SET updated_at = GREATEST(NOW(), d.updated_at + INTERVAL '1 microsecond')
  WHERE d.id IN (SELECT DISTINCT deck_id FROM reconciled_links);

  WITH drained_live AS (
    DELETE FROM ops.rollback_deck_card_live_snapshot RETURNING *
  )
  INSERT INTO ops.rollback_deck_card_tombstones (
    id, deck_id, card_id, client_card_key, position, created_at, updated_at,
    raw_client_updated_at, client_updated_at, raw_deleted_at, deleted_at
  )
  SELECT
    snap.id, snap.deck_id, snap.card_id, snap.client_card_key, snap.position, snap.created_at,
    GREATEST(NOW(), snap.updated_at + INTERVAL '1 microsecond'),
    GREATEST(NOW(), COALESCE(snap.raw_client_updated_at, snap.updated_at) + INTERVAL '1 microsecond'),
    GREATEST(NOW(), COALESCE(snap.client_updated_at, snap.updated_at) + INTERVAL '1 microsecond'),
    GREATEST(NOW(), snap.updated_at + INTERVAL '1 microsecond'),
    GREATEST(NOW(), snap.updated_at + INTERVAL '1 microsecond')
  FROM drained_live snap
  WHERE NOT EXISTS (SELECT 1 FROM learning.deck_card live WHERE live.id = snap.id)
  ON CONFLICT (id) DO NOTHING;

  WITH superseded AS (
    DELETE FROM ops.rollback_deck_card_tombstones r
    USING learning.deck_card live
    WHERE (live.id = r.id
           OR (live.deck_id = r.deck_id AND live.card_id = r.card_id)
           OR (live.deck_id = r.deck_id AND r.client_card_key IS NOT NULL AND live.client_card_key = r.client_card_key))
      AND live.updated_at > COALESCE(r.client_updated_at, r.deleted_at, r.updated_at)
    RETURNING live.id AS live_id, r.client_card_key AS archived_key
  )
  UPDATE learning.deck_card dc
  SET client_card_key = COALESCE(dc.client_card_key, s.archived_key)
  FROM superseded s
  WHERE dc.id = s.live_id AND dc.client_card_key IS NULL AND s.archived_key IS NOT NULL
    AND NOT EXISTS (
      SELECT 1 FROM learning.deck_card other
      WHERE other.deck_id = dc.deck_id AND other.client_card_key = s.archived_key AND other.id <> dc.id
    );

  WITH tombstoned_collisions AS (
    SELECT DISTINCT ON (live.id) live.id AS live_id, r.*
    FROM ops.rollback_deck_card_tombstones r
    JOIN learning.deck_card live ON (
      live.id = r.id
      OR (live.deck_id = r.deck_id AND live.card_id = r.card_id)
      OR (live.deck_id = r.deck_id AND r.client_card_key IS NOT NULL AND live.client_card_key = r.client_card_key)
    )
    WHERE COALESCE(r.client_updated_at, r.deleted_at, r.updated_at) >= live.updated_at
    ORDER BY live.id, COALESCE(r.client_updated_at, r.deleted_at, r.updated_at) DESC, r.id
  )
  UPDATE learning.deck_card live
  SET raw_deleted_at = tc.raw_deleted_at,
      deleted_at = tc.deleted_at,
      raw_client_updated_at = COALESCE(tc.raw_client_updated_at, tc.client_updated_at, tc.deleted_at),
      client_updated_at = COALESCE(tc.client_updated_at, tc.deleted_at),
      client_card_key = CASE
        WHEN live.id = tc.id AND live.client_card_key IS NULL AND NOT EXISTS (
          SELECT 1 FROM learning.deck_card other
          WHERE other.deck_id = live.deck_id AND other.client_card_key = tc.client_card_key
        ) THEN tc.client_card_key ELSE live.client_card_key
      END,
      position = -ABS(live.position) - 2000000,
      updated_at = GREATEST(NOW(), live.updated_at + INTERVAL '1 microsecond')
  FROM tombstoned_collisions tc
  WHERE live.id = tc.live_id;

  WITH restored AS (
    DELETE FROM ops.rollback_deck_card_tombstones RETURNING *
  ),
  links AS MATERIALIZED (
    SELECT r.*,
      CASE WHEN EXISTS (
        SELECT 1 FROM learning.deck_card live
        WHERE live.deck_id = r.deck_id AND live.card_id = r.card_id
      ) THEN gen_random_uuid() ELSE r.card_id END AS restored_card_id
    FROM restored r
    WHERE NOT EXISTS (SELECT 1 FROM learning.deck_card live WHERE live.id = r.id)
  ),
  archived_copies AS (
    INSERT INTO learning.flashcard_variant (id, source_type, source_id, front_text, back_text, reading, note, status, updated_at)
    SELECT r.restored_card_id, 'custom', r.deck_id, v.front_text, v.back_text, v.reading, v.note, 'archived', NOW()
    FROM links r JOIN learning.flashcard_variant v ON v.id = r.card_id
    WHERE r.restored_card_id <> r.card_id
    RETURNING id
  ),
  ins AS (
    INSERT INTO learning.deck_card (
      id, deck_id, card_id, client_card_key, position, created_at, updated_at,
      raw_client_updated_at, client_updated_at, raw_deleted_at, deleted_at
    )
    SELECT
      r.id, r.deck_id, r.restored_card_id,
      CASE WHEN NOT EXISTS (
        SELECT 1 FROM learning.deck_card live
        WHERE live.deck_id = r.deck_id AND live.client_card_key = r.client_card_key
      ) THEN r.client_card_key END,
      -(ROW_NUMBER() OVER (PARTITION BY r.deck_id ORDER BY r.id) + 3000000)::int,
      r.created_at, GREATEST(NOW(), r.updated_at + INTERVAL '1 microsecond'),
      r.raw_client_updated_at, r.client_updated_at, r.raw_deleted_at, r.deleted_at
    FROM links r LEFT JOIN archived_copies copy ON copy.id = r.restored_card_id
    WHERE r.restored_card_id = r.card_id OR copy.id IS NOT NULL
    RETURNING deck_id
  )
  UPDATE learning.deck d
  SET updated_at = GREATEST(NOW(), d.updated_at + INTERVAL '1 microsecond')
  WHERE d.id IN (SELECT DISTINCT deck_id FROM ins)
     OR EXISTS (SELECT 1 FROM learning.deck_card dc WHERE dc.deck_id = d.id AND dc.deleted_at IS NOT NULL AND dc.updated_at > d.updated_at);

  UPDATE learning.user_flashcard
  SET stability = NULL, difficulty = NULL, last_reviewed_at = NULL
  WHERE updated_at >= :T_rollback;
  -- Then apply packages/database/prisma/migrations/20261202110000_backfill_user_flashcard_fsrs6/migration.sql
  COMMIT;
  ```

---

## 7. Documented Deviations from `SYNC_DESIGN.md` C.2

1. **Unified FSRS-6 instead of SM-2 bridge (Owner Decision 1):** `learning.user_flashcard` is scheduled directly with FSRS-6 (`fsrs6-default`) across Web `/flashcards`, `POST /api/flashcards/reviews/batch`, and `POST /api/flashcards/reviews/attempts:batch`, rather than keeping an SM-2 bridge. Legacy SM-2 columns (`ease_factor`, `interval_days`, `repetitions`, `lapses`) remain present and non-breaking.
2. **Unified `POST /api/flashcards/reviews/batch` response wrapper (`{"results": [...]}`):** Previously Go returned a bare JSON array `[...]`, which broke both iOS (`BJTReviewSyncAPI.swift`) and Web (`flashcards-client.tsx`). The endpoint now returns `{"results": [...]}` and accepts both `deckCardId` (iOS) and `userFlashcardId` (Web) with full `clientMutationId` idempotency.
3. **`learning.client_review_attempt.user_id` without hard FK to `profile.user_profile`:** Consistent with `learning.deck`, `learning.user_flashcard`, and `learning.review_event` in the `learning` schema (which also carry `user_id UUID NOT NULL` without cross-schema FK constraints), keeping store-level isolation tests uniform. Both `POST /api/auth/delete` (`deleteUserProfile`) and `POST /api/admin/privacy/requests/{id}/erasure-confirm` (`adminPrivacyErasureConfirmHandler`) transactionally purge `learning.client_review_attempt` and `learning.deck_sync_mutation` before deleting `profile.user_profile`.
4. **Web single reviews mirrored into `learning.client_review_attempt`:** `POST /api/flashcards/reviews/{userFlashcardId}` inserts a corresponding `selfRecall` row (`client_mutation_id = "web/<reviewEventId>"`) so iOS clients pulling `GET /api/flashcards/reviews/attempts` stay synchronized with Web review activity.
