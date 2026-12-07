# Fix Report — Lane `KANJI-HOST` (`REVIEW-kanjihost.md` P1 Remediation)

- **Date:** 2026-12-07 (JST)
- **Branch:** `kanji-host-2026-12-07`
- **Review Reference:** `docs/kanji-illustrations/REVIEW-kanjihost.md` (`VERDICT=CHUA_DAT`, `P0=0`, `P1=3`)
- **Lifecycle Task:** `tasks/KANJI-2.json` (`CLOSED` / `VERIFIED`, fingerprint `4d5bdff991f7`)
- **Production DB Writes:** `0` (all verification ran exclusively against throwaway local Docker PostgreSQL 17 + Redis 8; `main` was not pushed)

---

## 1. Fixes Applied

### `P1-1` — Missing closed Engineering Policy lifecycle task record (`tasks/KANJI-2.json`)
- Created, specified, classified (`API_CONTRACT, INFRASTRUCTURE`, `kind: add`, `red_exception: new_component`), and closed `tasks/KANJI-2.json` with `start_head = 784d3fcfff5247b58b0c868319d0f18ebdd26fc1` (`main`), owning all 20 changed files (`claimed` both modified test files).
- Recorded and verified all required gates at final fingerprint `4d5bdff991f7`:
  - `acceptance`: PASS (4 acceptance criteria)
  - `sensitivity`: PASS (`kanji_illustration_assets.go` precedence mutation triggers `TestResolveKanjiIllustrationURLPriorityAndSafety` failure with expected assertion text)
  - `green`: PASS (`TestResolveKanjiIllustrationURLPriorityAndSafety`)
  - `suite_go`: PASS (`bash scripts/quality/with-test-db.sh bash scripts/quality/verify-go.sh` — `2,713 / 2,713` passed, `0` failed, `0` skipped, `-race` clean, ARM64 build clean)
  - `infra_validation`: PASS (`deploy/oci/deploy-release.test.py` `9/9` + `GOOS=linux GOARCH=arm64 CGO_ENABLED=0 go build` for `./cmd/api` and `./cmd/kanji-illustrations-ingest`)
  - `review`: PASS (independent fresh-session review `subagent:780a7606`, `verdict: APPROVE`, `open_findings: 0`)
- Acknowledged the `TEST_DATABASE_URL` integration guard in `apps/api-go/cmd/kanji-illustrations-ingest/main_test.go:209` (matches `handler_auth_test.go:34`; executes with `0` skips in CI `verify-go.sh`).

### `P1-2` — `gofmt` violation in `apps/api-go/internal/httpserver/handler_kanji_illustration_test.go:245`
- Formatted `apps/api-go/internal/httpserver/handler_kanji_illustration_test.go` (and `apps/api-go/internal/kanjiart/webp_test.go`) with `gofmt -w`.
- Verified `cd apps/api-go && gofmt -l .` returns empty output.

### `P1-3` — Unbaselined `t.Skip` in `apps/api-go/internal/kanjiart/webp_test.go` (`TestParsePilotSamplesIfPresent`)
- Removed all 3 `t.Skip(...)` calls from `TestParsePilotSamplesIfPresent`.
- Added synthetic `VP8`, `VP8L`, and `VP8X` `768×768` fixture builders (`makeSyntheticVP8`, `makeSyntheticVP8L`, `makeSyntheticVP8X`); when `~/kanji-art-samples` is absent or empty (e.g. GitHub Actions `ubuntu-latest`), `TestParsePilotSamplesIfPresent` falls back to synthetic fixtures in `t.TempDir()`, matching `cmd/kanji-illustrations-ingest/main_test.go`.
- Verified with an isolated empty `HOME` (`HOME="$(mktemp -d)"`): `internal/kanjiart` runs `4 passed, 0 failed, 0 skipped`.

### Bonus CI Blocker Surfaced During Full `suite_go` Verification
- **Root cause:** `apps/api-go/cmd/kanji-illustrations-ingest/main_test.go` used `defer pool.Close()` alongside `t.Cleanup(func() { pool.Exec(DELETE ...) })`. Because `defer` executes before `t.Cleanup`, the `DELETE` queries ran against a closed pool (silently ignored), leaving orphaned `content.kanji` fixture rows that caused `TestAdminOperationsWave5RequiresPermission/search_rebuild_validates_and_persists_audit` in `./internal/httpserver` to fail during full `verify-go.sh`.
- **Fix:** Replaced `defer pool.Close()` with `t.Cleanup(pool.Close)` registered before row-delete cleanups (so LIFO cleanup deletes fixture rows while the pool is open) and asserted cleanup errors via `t.Errorf`. Full `suite_go` subsequently passed `2,713 / 2,713` with `0` failures and `0` skips.

---

## 2. Verification Summary

| Check | Command | Result |
|---|---|---|
| Go formatting | `cd apps/api-go && gofmt -l .` | **PASS** (empty output) |
| CI skip audit (no `~/kanji-art-samples`) | `HOME="$(mktemp -d)" go test -v -count=1 -p 1 -json ./internal/kanjiart` | **PASS** (`4 passed, 0 failed, 0 skipped`) |
| Targeted `-race` unit & contract tests | `go test -v -race -count=1 ./internal/kanjiart/... ./internal/config/... ./cmd/kanji-illustrations-ingest/... ./cmd/route-contract/... ./internal/routecontract/...` | **PASS** |
| Full Go suite (`verify-go.sh` + throwaway PG17/Redis 8) | `pnpm quality verify` | **PASS** (`2,713 passed, 0 failed, 0 skipped`, `-race` + ARM64 build clean) |
| OCI release tests & ARM64 builds | `deploy/oci/deploy-release.test.py` + `go build ./cmd/api` & `./cmd/kanji-illustrations-ingest` | **PASS** (`9/9` + clean ARM64 builds) |
| Engineering lifecycle check (`ci.yml`) | `pnpm quality check --ci --base main --head HEAD` | **PASS** (`KANJI-2: VERIFIED`) |
| RED/GREEN/sensitivity replay (`ci.yml`) | `pnpm quality replay --base main --head HEAD` | **PASS** (`sensitivity` + `green` reproduced) |
