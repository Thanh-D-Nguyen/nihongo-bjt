# SYNC-1 Follow-Up Notes (`SYNC-5` on `sync1-followup-2026-12-06`)

- **Date:** 2026-12-06 (JST)
- **Branch:** `sync1-followup-2026-12-06` (branched from `main` at `e8462dc582b4613e641cb3d3e9daea42d3d6e049`; not merged, not pushed)
- **Lifecycle Task:** `tasks/SYNC-5.json` — `CLOSED` (`status: VERIFIED`, `fingerprint: 9b2bf6b7a2dd`, `20` owned files)
- **Classification:** `DOMAIN_LOGIC, API_CONTRACT, DATABASE, GENERATED, CROSS_CUTTING` / `change_kind: bugfix`
- **Independent Review:** Round 1 (`bash /tmp/claude_review_cmd.sh`, `CHANGES_REQUESTED`, 1 blocker) → fixed all findings → Round 2 (`bash /tmp/claude_review_cmd.sh`, `APPROVE`, `open_findings: 0`, bound to `fingerprint: 9b2bf6b7a2dd`). Note: default `/tmp/agy_review_cmd.sh` stalled >10 min with zero turns from the spawned session, so the fresh-session independent review ran via `QUALITY_REVIEW_CMD="bash /tmp/claude_review_cmd.sh"` (same wrapper used on `SYNC-4`).

---

## Per-Finding Status (`8 / 8` Resolved & Verified)

| # | Severity | Summary | Status | Implementation & Verification |
| --- | --- | --- | --- | --- |
| **F-1** | Blocker | Task classification & replayable `VALID_RED` (not `characterization`) | **CLOSED** | Historical `tasks/SYNC-1.json` left untouched in `main` history (`d127f2d5`). Opened fresh `tasks/SYNC-5.json` with `change_kind: bugfix`, `6` compile-safe `VALID_RED` regression targets verified against `e8462dc5`, `GREEN` verified, independent `APPROVE`, and `CLOSED` as `VERIFIED`. |
| **F-2** | Blocker | Admin-archived custom variant reactivation & sync snapshot exposure | **CLOSED** | Added `learning.flashcard_variant.admin_takedown_at` (`20261206120000_flashcard_sync1_followup/migration.sql` + `schema.prisma` + regenerated Prisma client). Updated `adminFlashcardVariantTransitionHandler` to canonicalize UUIDs, toggle `admin_takedown_at`, and advance affected deck watermarks in deterministic owner/deck order. Updated `loadDeckCard`, `UpsertSyncDeck`, `loadDeckSyncSnapshotTx`, `PullSyncChanges`, `CloneDeck`, and `card_count` queries so admin-moderated variants cannot be revived or forked, appear tombstoned in sync feeds, and are excluded from live counts/clones. Pinned by `TestSync1FollowupAdminArchivedVariantPreservedAcrossSyncAndSnapshots` (`red_target`). |
| **F-3** | Major | FSRS-6 backfill cutover race (legacy SM-2 write between migrate & reload) | **CLOSED** | Left deployed `20261202110000_backfill_user_flashcard_fsrs6/migration.sql` untouched (preserving production checksums). Added runtime detection (`resolveEffectiveFSRSBaseline` querying `MAX(review_event.reviewed_at)` under `FOR UPDATE OF uf`) across `SubmitReview`, `ApplyBatchReviewItem`, and `PushReviewAttemptsBatch` (with `intervalDays > 0` guard preserving admin `force_reintroduce`), plus indexed idempotent at-rest reconciliation in `20261206120000_flashcard_sync1_followup/migration.sql`. Pinned by `TestSync1FollowupLegacySM2ReviewBetweenBackfillAndActivation` (`red_target`), `TestSync1FollowupSQLMigrationHealsCutoverSM2RowIdempotently`, and `TestResolveEffectiveFSRSBaselinePreservesAdminForceReintroduce`. |
| **F-4** | Major | Rollback runbook live-link snapshot/reconciliation & contract-parsed tests | **CLOSED** | Updated `docs/FLASHCARD_SYNC_P1_CONTRACT.md` Phase 1 SQL to snapshot live `learning.deck_card` rows into `ops.rollback_deck_card_live_snapshot` and Phase 2 SQL to reconcile legacy `UpdateDeck` `(deck_id, card_id)` UUID replacements, repoint rollback-window `client_review_attempt` rows, convert omitted live rows into tombstones, and drain both backup tables. Updated `handler_flashcard_sync_fix10_test.go` and added `TestSync1FollowupRollbackRunbookReconcilesLegacyUpdateDeck` to parse both Phase 1 and Phase 2 directly from `docs/FLASHCARD_SYNC_P1_CONTRACT.md` with fail-fast scoping guards and execute an actual legacy delete-and-recreate `UpdateDeck` edit. |
| **F-5** | Major | Keyless `PUT /sync/decks` sparse-position retry idempotency | **CLOSED** | Added shared `decideSyncCard` LWW/moderation decision helper and precomputed normalized post-LWW target positions (`0..N-1`) in `UpsertSyncDeck` so exact keyless retries with sparse positions (e.g. `10, 25`) compare equal to stored normalized positions (`0, 1`) and skip DB writes/watermark bumps, while genuine sparse reorders still apply. Pinned by `TestSync1FollowupKeylessSyncPutSparsePositionRetryIdempotent` (`red_target`). |
| **F-6** | Major | `reviews/batch` exact retry after variant fork (post-lock alignment) | **CLOSED** | Primary pre-lock path fixed in `SYNC-4` (`e8462dc5`); aligned the post-lock re-check in `ApplyBatchReviewItem` (`apps/api-go/internal/flashcardreview/sync.go`) to delegate to `batchMutationTargetsDifferentCardTx`. Pinned by deterministic `pg_locks`-synchronized `TestSync1FollowupReviewBatchPostLockDedupeSurvivesVariantFork` (`red_target`, covering both post-lock `duplicate` after fork and cross-card `invalid`). |
| **F-7** | Major | Tombstoned custom card resurrection loses primary image | **CLOSED** | Updated `archiveOrphanedCustomCards` (`apps/api-go/internal/flashcarddeck/store.go`) to unlink `learning.card_media_link` only when zero `learning.deck_card` rows (including tombstones) reference the variant. Scoped active-link count assertion in `handler_flashcard_deck_image_url_test.go:93` to `AND dc.deleted_at IS NULL` to match the post-`SYNC-1` tombstone contract (no assertion count reduction). Pinned by `TestSync1FollowupTombstonedCardResurrectionPreservesPrimaryImage` (`red_target`, covering both `PATCH` and `PUT /sync/decks` delete/resurrect plus `removePrimaryImage: true`). |
| **F-8** | Major | Account deletion & privacy erasure leave sync table rows | **CLOSED** | Updated both `adminPrivacyErasureConfirmHandler` (`handler_privacy.go`) and `deleteUserProfile` (`handler_lifecycle.go`, wrapped in a transaction) to explicitly delete from `learning.client_review_attempt` and `learning.deck_sync_mutation` before deleting `profile.user_profile`. Documented in `docs/FLASHCARD_SYNC_P1_CONTRACT.md`. Pinned by `TestSync1FollowupAccountDeletionAndPrivacyErasurePurgeSyncTables` (`red_target`). |

---

## Local Verification Results (Committed Branch `sync1-followup-2026-12-06`)

- `pnpm quality red`: `6 / 6` targets `VALID_RED` in `replay_worktree` against `e8462dc5`.
- `pnpm quality green`: `6 / 6` targets `PASS`.
- `suite_go` (`scripts/quality/verify-go.sh` via throwaway PostgreSQL 17): `PASS` — `gofmt`, `go vet ./...`, `1927 / 1927` tests passed (`0` skipped, `0` unexpected skips), SQL conformance (`1470` literals found, `1421` checked, `0` new drift), full `go test -race -count=1 -p 1 ./...`, and `GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build ./cmd/api`.
- `suite_frontend` (`scripts/quality/verify-frontend.sh`): `PASS` — `pnpm typecheck`, `check-frontend-debt.mjs` (`810 / 810` tests passed, `0` skipped, `0` new lint/test debt), `pnpm build`.
- Independent review (`bash /tmp/claude_review_cmd.sh`): `APPROVE` (`open_findings: 0`).
  - *Non-blocking minor notes from Round 2 review for future backlog:*
    1. `SubmitReview` still lacks a supersession guard for back-dated `reviewedAt` (pre-existing gap).
    2. The secondary `intervalDays > 0` staleness heuristic in `resolveEffectiveFSRSBaseline` is conservative defense-in-depth alongside `review_event` timestamp detection.
    3. Retaining `card_media_link` on permanently tombstoned cards prevents `ON DELETE RESTRICT` asset deletion until a tombstone GC policy is introduced.
    4. Pre-`90644d14` `UpdateDeck` preserved retained IDs via `keptDeckCardIDs` (only pre-`SYNC-1` `66be7982` deleted and recreated all links); Phase 2 reconciliation is a safe no-op when IDs are retained.

---

## Exact Remaining Ship Steps (Coordinator / Owner)

1. **Review branch diff & merge order vs `ugc-backend-2026-12-05` (`UGC-1`):**
   - Inspect `git log --stat e8462dc5..sync1-followup-2026-12-06` and verify `git status` leaves `.build/` and `apps/web/tsconfig.tsbuildinfo` untracked/unstaged.
   - Coordinate merge order with `ugc-backend-2026-12-05`: whichever branch merges to `main` second **must** rebase/merge onto the updated `origin/main`, regenerate Prisma client if `schema.prisma` changed, re-run `pnpm quality verify` + fresh independent review + `pnpm quality close` (or open a refresh closure), and pass `replay --ci --base <new_main_sha>`. Never squash dependent tasks together (`ENGINEERING_POLICY.md` §16.6).
2. **Push branch / open PR to `main`:**
   - Push `sync1-followup-2026-12-06` and open PR targeting `main` (or fast-forward merge to `main` per repo workflow).
3. **Wait for GitHub Actions CI (`ci.yml`) green on the exact commit SHA:**
   - Verify all 3 required jobs pass:
     - `checks` (`prisma:validate`, `prisma migrate deploy`, `prisma:migrate:check`, `verify-frontend.sh`)
     - `go-checks` (`provision-test-schema.sh` + `verify-go.sh`)
     - `lifecycle` (`cli.mjs check --ci`, `verify-harness.sh`, `cli.mjs replay --ci`)
4. **GCP Production Release (`deploy-gcp.yml` → `deploy/gcp/deploy-release.sh`):**
   - Confirm `verify-ci-passed.sh "$DEPLOY_SHA"` passes, `backup-postgres.sh` completes, `prisma migrate deploy` applies `20261206120000_flashcard_sync1_followup` cleanly with zero checksum mismatch, `pnpm build` + `pm2 startOrReload` succeed, and readiness check returns `200 OK`.
5. **Post-deploy read-only smoke checks:**
   - `curl -i https://api.34-87-55-1.sslip.io/api/health/ready` → `200 OK`
   - `curl -i https://api.34-87-55-1.sslip.io/api/flashcards/reviews/sync-capabilities` → `401 Unauthorized`
   - `curl -i https://api.34-87-55-1.sslip.io/api/flashcards/sync/changes` → `401 Unauthorized`
