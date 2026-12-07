# Independent Re-Review — Lane `KANJI-HOST`

- **Re-Reviewer:** Carbon (Independent Re-Reviewer)
- **Date:** 2026-12-07 (JST)
- **Prior Review:** `docs/kanji-illustrations/REVIEW-kanjihost.md` (`a5cf33c5`, `VERDICT=CHUA_DAT`, `P0=0`, `P1=3`)
- **Fix Report:** `docs/kanji-illustrations/FIX-kanjihost.md`
- **Target Branch & Commit:** `kanji-host-2026-12-07` @ `00451803cb050285ed274024874d34010468d2ab` (`fix(kanji): resolve 3 P1 review blockers and close KANJI-2 lifecycle task`)
- **Base Commit (`main` / `origin/main`):** `784d3fcfff5247b58b0c868319d0f18ebdd26fc1`
- **Lifecycle Task:** `tasks/KANJI-2.json` (`CLOSED` / `VERIFIED`, fingerprint `4d5bdff991f70c905e73ae65d4392754ffe8c8eb43059286aea9b78b4ea80d9c`)

---

## 1. Executive Verdict

- **VERDICT:** **`DAT`** (`ĐẠT`)
- **Open Findings:** **`P0 = 0`** · **`P1 = 0`** (Carry-over non-blocking operational notes: `P2 = 3`)
- **Production Database Safety:** **`0` production DB writes** (independently re-verified against live `https://kiokoto.com` and `origin/main`).

```text
VERDICT=DAT
P0=0
P1=0
PROD_DB_WRITES=0
```

**Summary:** All three `P1` CI/deployment blockers identified in `REVIEW-kanjihost.md` (`P1-1` lifecycle task ownership/closure, `P1-2` `gofmt` formatting, and `P1-3` unbaselined skip when `~/kanji-art-samples` is absent), plus an additional fixture-cleanup ordering bug in `cmd/kanji-illustrations-ingest/main_test.go`, have been cleanly resolved at `00451803`. Independent execution of the full Go quality gate (`with-test-db.sh verify-go.sh` across disposable Docker PostgreSQL 17 + Redis 8), isolated empty-`HOME` skip auditing, ARM64 static builds, OCI release script tests, and Engineering Policy lifecycle `check --ci` + `replay` all pass with zero failures, zero races, and zero skipped tests.

---

## 2. Verification of the 3 `P1` Fixes (+ Bonus Cleanup Fix)

### 2.1. `P1-1` — Engineering Policy Lifecycle Task Record (`tasks/KANJI-2.json`) — **FIXED & VERIFIED**
- **Code & Artifact Inspection:** `tasks/KANJI-2.json` is committed in `CLOSED` state (`status: "VERIFIED"`) with `start_head = 784d3fcfff5247b58b0c868319d0f18ebdd26fc1` (`main`), owning all non-doc changed files (`21` tracked blobs matching `closed.fingerprint = 4d5bdff991f7...`), claiming both updated test files, classifying `API_CONTRACT, INFRASTRUCTURE` (`change_kind: "add"`, `red_exception: "new_component"`), recording all 6 required gates (`acceptance`, `green`, `sensitivity`, `suite_go`, `infra_validation`, `review`), and acknowledging `test_skip_added` on the `TEST_DATABASE_URL` integration guard in `apps/api-go/cmd/kanji-illustrations-ingest/main_test.go`.
- **Independent Rerun:**
  - `node scripts/quality/harness/cli.mjs check --ci --base main --head HEAD` → **`RESULT: PASS — lifecycle invariants hold for this range.`** (`KANJI-2: VERIFIED`)
  - `node scripts/quality/harness/cli.mjs replay --base main --head HEAD` → **`RESULT: PASS — RED/GREEN/sensitivity evidence reproduced.`** (`TestResolveKanjiIllustrationURLPriorityAndSafety` fails under precedence mutation and passes on `HEAD`)

### 2.2. `P1-2` — `gofmt` Violation in `handler_kanji_illustration_test.go:245` — **FIXED & VERIFIED**
- **Code Inspection:** `apps/api-go/internal/httpserver/handler_kanji_illustration_test.go:245-247` is formatted into canonical multi-line `gofmt` layout.
- **Independent Rerun:** `cd apps/api-go && gofmt -l .` outputs zero files (exit `0`), and `verify-go.sh` step `=== gofmt` passes cleanly.

### 2.3. `P1-3` — Unbaselined Skip in `apps/api-go/internal/kanjiart/webp_test.go` (`TestParsePilotSamplesIfPresent`) — **FIXED & VERIFIED**
- **Code Inspection:** All three skip branches were removed from `TestParsePilotSamplesIfPresent` (`apps/api-go/internal/kanjiart/webp_test.go:132-176`; zero skip calls remain in `internal/kanjiart`). When `~/kanji-art-samples` is absent or contains no `.webp` files, the test materializes synthetic `768×768` `VP8`, `VP8L`, and `VP8X` fixtures in `t.TempDir()` and validates `ParseWebP` dimensions on each.
- **Independent Rerun (CI Runner Simulation):** Executed with an isolated empty temporary `HOME` (`HOME="$(mktemp -d)"`, no `~/kanji-art-samples`) piped through `node scripts/quality/check-go-test-report.mjs`:
  - `go test: passed=4 failed=0 skipped=0 exit=0` → **`RESULT: PASS — 4 passed, 0 allowed skip(s).`**

### 2.4. Bonus Fix — LIFO Pool/Row Cleanup in `cmd/kanji-illustrations-ingest/main_test.go` — **VERIFIED**
- **Code Inspection:** `TestIngestDatabaseIdempotentAgainstTestDB` (`main_test.go:216-235`) now registers `t.Cleanup(pool.Close)` before per-row `DELETE FROM content.kanji WHERE id=$1` cleanups (and asserts cleanup errors via `t.Errorf`), ensuring fixture rows are deleted while the connection pool is still open and preventing cross-package test pollution during `verify-go.sh`.

---

## 3. Independent Test & Quality Gate Rerun

| Check | Command | Result |
|---|---|---|
| Go formatting (`P1-2`) | `cd apps/api-go && gofmt -l .` | **PASS** (`0` unformatted files) |
| CI skip audit with empty `HOME` (`P1-3`) | `HOME="$tmp_home" go test -v -count=1 -p 1 -json ./internal/kanjiart` + `check-go-test-report.mjs` | **PASS** (`4 passed, 0 failed, 0 skipped`) |
| Full Go CI gate (`verify-go.sh` + throwaway PG17/Redis 8) | `bash scripts/quality/with-test-db.sh bash scripts/quality/verify-go.sh` | **PASS** (`116` Prisma + `4` Go SQL migrations; `gofmt` PASS; `go vet` PASS; `2,713 passed, 0 failed, 0 skipped`; `go test -race -count=1 -p 1 ./...` PASS across all packages; ARM64 `./cmd/api` build PASS) |
| ARM64 Linux static builds (`api` + `ingest`) | `CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build -o /dev/null ./cmd/api ./cmd/kanji-illustrations-ingest` | **PASS** (`exit 0`) |
| OCI release script suite | `python3 deploy/oci/deploy-release.test.py` | **PASS** (`9/9` scenarios) |
| Engineering lifecycle check (`P1-1`, `ci.yml`) | `node scripts/quality/harness/cli.mjs check --ci --base main --head HEAD` | **PASS** (`KANJI-2: VERIFIED`) |
| Engineering RED/GREEN/sensitivity replay (`ci.yml`) | `node scripts/quality/harness/cli.mjs replay --base main --head HEAD` | **PASS** (`sensitivity` + `green` reproduced) |

---

## 4. Production Database Non-Mutation Re-Verification (`PROD_DB_WRITES = 0`)

Independently re-verified via read-only checks at re-review time:
1. **`origin/main`:** Unchanged at `784d3fcfff5247b58b0c868319d0f18ebdd26fc1`.
2. **Live `GET https://kiokoto.com/api/content/kanji/groups`:** `groups=2`, `total_cards=20`, `fluent_emoji=20`, `kanji_illustrations=0`.
3. **Live Pilot Kanji (`GET https://kiokoto.com/api/content/kanji/{id}`):** `米` (`imagePath='rice'`), `水` (`imagePath='water'`), `山` (`imagePath='mountain'`), `猫` (`imagePath=None`) — all untouched, `illustrationUrl` absent on all 4.
4. **Live Media Route (`GET https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp`):** `HTTP 404` (not yet deployed).

---

## 5. Carry-Over Non-Blocking Notes (`P2 = 3`)

The three `P2` operational/ergonomic notes from `REVIEW-kanjihost.md` remain non-blocking follow-ups (`P2-1`: use `curl -sS -D - -o /dev/null` instead of `curl -I` in `KANJI_HOST_REPORT.md` Step 4 unless `middleware.GetHead` is mounted; `P2-2`: prefer explicit `--source-dir` before absolute `item.File` in `resolveSourceFile`; `P2-3`: add `--chmod=D755,F644` to the runbook `rsync` command). None block CI, merge, or OCI deployment.
