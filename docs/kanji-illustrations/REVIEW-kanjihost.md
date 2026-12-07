# Independent Review — Lane `KANJI-HOST`

- **Reviewer:** Carbon (Independent Reviewer)
- **Date:** 2026-12-07 (JST)
- **Prompt Spec:** `/tmp/prompt_flashcard_p79.txt`
- **Target Branch & Commit:** `kanji-host-2026-12-07` @ `208afe19` (`feat(kanji): add self-hosted kanji illustration delivery, API resolution, and idempotent ingest CLI`)
- **Base Commit (`main` / `origin/main`):** `784d3fcfff5247b58b0c868319d0f18ebdd26fc1`
- **Diff Scope:** `19` files changed (`+2,434 / -61`)

---

## 1. Executive Verdict

- **VERDICT:** **`CHUA_DAT`** (`CHƯA ĐẠT`)
- **Open Findings:** **`P0 = 0`** · **`P1 = 3`** (Non-blocking polish notes: `P2 = 3`)
- **Production Database Safety:** **`0` production DB writes** (independently verified against live `https://kiokoto.com` and `origin/main`).

```text
VERDICT=CHUA_DAT
P0=0
P1=3
PROD_DB_WRITES=0
```

**Summary:** The self-hosting architecture, WebP container validation, path-confined public streaming handler (`GET /api/media/kanji-illustrations/{filename}`), API `illustrationUrl` precedence across `/api/content/kanji`, `/api/content/kanji/{id}`, and `/api/content/kanji/groups`, idempotent `kanji-illustrations-ingest` CLI, OpenAPI/route-inventory sync, and zero-production-write discipline are all well-designed and pass unit + disposable PostgreSQL 17 `-race` integration testing (`P0 = 0`). However, **three mandatory CI gate failures (`P1-1`, `P1-2`, `P1-3`) will cause GitHub Actions CI (`.github/workflows/ci.yml`: `go-checks` and `lifecycle`) to fail on `main` and hard-block Oracle production deployment (`.github/workflows/deploy-oci.yml` via `verify-ci-passed.sh`)** if merged as-is.

---

## 2. Production Database Non-Mutation Verification (`PROD_DB_WRITES = 0`)

Independently verified via read-only inspection of git state, code paths, and live `https://kiokoto.com` endpoints:

1. **Live Theme Groups (`GET https://kiokoto.com/api/content/kanji/groups`):** Returns `2` groups (`an-uong`, `dong-vat`) with **`20 / 20`** cards still serving `KANJI-1` pinned Microsoft Fluent Emoji 3D URLs (`https://raw.githubusercontent.com/microsoft/fluentui-emoji/e8a613a0...`); **`0`** cards reference `kanji-illustrations/*`.
2. **Live Pilot Kanji Rows (`GET https://kiokoto.com/api/content/kanji` & `/api/content/kanji/{id}`):** All 4 pilot characters (`米`, `水`, `山`, `猫`) retain their untouched pre-existing production DB values and omit `illustrationUrl`:
   - `米` (`baf0a157-8ae1-4d92-a3bf-210b3bb6e22a`): `imagePath = "rice"`, `illustrationUrl` absent
   - `水` (`1a7f29ad-ca7f-43d9-a3d4-b31d27bd663e`): `imagePath = "water"`, `illustrationUrl` absent
   - `山` (`ef5a195f-e84c-4d3e-acda-f870f10b9aec`): `imagePath = "mountain"`, `illustrationUrl` absent
   - `猫` (`8ab224e0-4da5-4d7c-abc8-cdc90e5658cc`): `imagePath = null`, `illustrationUrl` absent
3. **Live Media Route (`GET https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp`):** Returns `HTTP 404` (not yet deployed).
4. **Git & Test Isolation:** `origin/main` remains at `784d3fcf`; no production hostnames, SSH targets, or credentials are invoked by any code or test; all DB tests execute strictly against local `TEST_DATABASE_URL` with per-test cleanup or throwaway Docker PostgreSQL 17 containers bound to `127.0.0.1`.

---

## 3. Requirement-by-Requirement Audit (`/tmp/prompt_flashcard_p79.txt`)

### 3.1. Static Asset Survey & Self-Host Architecture (Requirement 1 — PASS)
- `docs/kanji-illustrations/KANJI_HOST_REPORT.md` accurately surveys OCI single-origin Caddy (`deploy/oci/Caddyfile`, `deploy/oci/docker-compose.oci.yml`), `MEDIA_BASE_PATH` (`/srv/kotobawork/data/media`), `stroke_svg_path`, `apps/web/public`, `content.kanji.image_path`, and `kanji_illustration_assets.go`.
- Storing WebPs on the existing persistent volume at `${MEDIA_BASE_PATH}/kanji-illustrations/` and serving them through `GET /api/media/kanji-illustrations/{filename}` avoids Git/Docker image bloat, requires zero Caddy/BFF proxy changes (`/api/*` already routes to `api:4001` in OCI Caddy, Linux Caddy, and `apps/web/next.config.mjs`), keeps private user media isolation intact, emits absolute HTTPS URLs (`${WEB_PUBLIC_URL}/api/media/kanji-illustrations/u7c73.webp`) compatible with Web, iOS, and Flutter, and preserves a zero-migration CDN/Cloudflare R2 exit hatch via `KANJI_ILLUSTRATION_BASE_URL`.

### 3.2. Registry, API Resolution & Streaming Security (Requirement 2 — PASS)
- **Precedence (`apps/api-go/internal/httpserver/kanji_illustration_assets.go`):** `resolveKanjiIllustrationURL` enforces strict priority:
  1. Original `content.kanji.image_path` (`kanji-illustrations/<valid>.webp`, registered asset key, or validated `https://` URL without userinfo)
  2. Non-emoji custom `kanji_group_member.illustration_asset_id`
  3. Optional static character registry (`kanjiOriginalIllustrations`, empty by default so unuploaded files are never advertised as 404s)
  4. Temporary `fluent-emoji-3d/*` fallback on `kanji_group_member`
  5. `nil` (`illustrationUrl` omitted → client renders Phase 1 radical placeholder)
- **Legacy `image_path` Compatibility:** Live production `content.kanji` rows currently contain dormant bare English tokens (`'rice'`, `'water'`, `'mountain'`, `'tea'`, etc., unused by any Web/Flutter/admin client). Because `resolveKanjiImagePathURL` fails closed (`nil`) on unrecognized bare strings, deploying this code before running ingestion does **not** emit broken URLs and cleanly falls back to Fluent Emoji 3D on `/api/content/kanji/groups`.
- **API Coverage (`handler_kanji.go`, `handler_kanji_groups.go`, `server.go`):** `GET /api/content/kanji` (plus `/api/kanji` and `/api/kanji/search`), `GET /api/content/kanji/{id}` (plus `/api/kanji/{id}`), and `GET /api/content/kanji/groups` all wire `deps.Config` and resolve `illustrationUrl`. `docs/openapi.json` and `docs/api-route-inventory.json` are synchronized (`659` operations).
- **Streaming Hardening (`handler_kanji_illustration.go`, `internal/kanjiart/webp.go`):** Enforces strict lowercase ASCII `.webp` filename allowlist (`IsValidFilename`), `filepath.EvalSymlinks` directory confinement (`403` on symlink escape or traversal), `2 MiB` cap, pure-Go RIFF/WebP header validation (`VP8`, `VP8L`, `VP8X`), `Content-Type: image/webp`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'; sandbox`, `Cross-Origin-Resource-Policy: cross-origin`, SHA-256 `ETag` (`304` conditional GET), and `Cache-Control` (`max-age=86400, stale-while-revalidate=604800`, upgraded to `max-age=31536000, immutable` when `?v=` is present).

### 3.3. Idempotent Ingestion CLI & Dockerfile Packaging (Requirement 3 — PASS)
- `apps/api-go/cmd/kanji-illustrations-ingest/main.go` (wrapped by `scripts/ingest-kanji-illustrations.sh` and compiled into the runtime image in `apps/api-go/Dockerfile`) parses `{items:[...]}` (`pilot_manifest.json`), `[{character,file}]`, and `{character:file}` manifests, validates byte size (`4,096`–`524,288` B default), WebP container headers + square pixel dimensions (`256`–`2,048` px), duplicate characters, and `qcStatus` (`--strict-qc` supported).
- Copies atomically (`CreateTemp` + `Chmod(0644)` + `Rename`) before touching PostgreSQL, updates `<target-dir>/registry.json` without churning `updatedAt` when SHA-256/metadata are unchanged, and updates `content.kanji.image_path` in a single transaction with `WHERE character = $2 AND status = 'active' AND image_path IS DISTINCT FROM $1`. `--dry-run` performs zero disk or DB writes.

### 3.4. Independent Test & Quality Gate Rerun (Requirement 4)

Executed independently against both unit environments and a clean disposable Docker PostgreSQL 17 + Redis 8 stack (`scripts/quality/with-test-db.sh`, applying all `116` Prisma migrations + `4` Go SQL migrations):

| Check | Command | Result |
|---|---|---|
| Go formatting (`verify-go.sh` step 1) | `cd apps/api-go && gofmt -l .` | **FAIL (`P1-2`)** — `internal/httpserver/handler_kanji_illustration_test.go` unformatted |
| Go static analysis | `cd apps/api-go && go vet ./...` | **PASS** (`exit 0`) |
| ARM64 Linux static builds (`api` + `ingest`) | `CGO_ENABLED=0 GOOS=linux GOARCH=arm64 go build ./cmd/api` & `./cmd/kanji-illustrations-ingest` | **PASS** (`exit 0`) |
| OCI release script suite | `python3 deploy/oci/deploy-release.test.py` | **PASS** (`9/9` scenarios) |
| Unit + route-contract tests (`-race`) | `go test -v -race -count=1 ./internal/kanjiart/... ./internal/config/... ./cmd/kanji-illustrations-ingest/... ./cmd/route-contract/... ./internal/routecontract/...` | **PASS locally** (`TestGeneratedContractMatchesRouter` green) |
| CI skip audit simulation (`HOME` without `~/kanji-art-samples`) | `HOME="$tmp" go test -count=1 -p 1 -json ./internal/kanjiart` + `node scripts/quality/check-go-test-report.mjs` | **FAIL (`P1-3`)** — `VIOLATION`: `internal/kanjiart::TestParsePilotSamplesIfPresent` skips |
| Kanji HTTP & PostgreSQL 17 integration (`-race`) | `with-test-db.sh`: `go test -v -race -count=1 ./internal/httpserver -run "TestKanji\|TestGetKanjiIllustration\|TestContentKanji\|TestResolveKanji"` + `./cmd/kanji-illustrations-ingest/...` | **PASS** (`17/17` top-level tests + `23/23` subtests, `0` races) |
| SQL ↔ canonical schema conformance | `with-test-db.sh`: `go test -v -count=1 ./internal/postgres -run "TestSQL"` | **PASS** (`1,484` SQL literals found, `1,435` checked, `0` new drift) |
| Real 4-file pilot (`~/kanji-art-samples`) dry-run + disposable PG17 apply × 2 | `go run ./cmd/kanji-illustrations-ingest` against throwaway PG17 (`127.0.0.1:53208`) seeded with legacy `'rice'`/`'water'`/`'mountain'`/`NULL` | **PASS** — dry-run: `0` files, legacy DB values untouched; apply 1: `copied=4, updated=4`; apply 2: `copied=0, unchanged=4, db updated=0, registry changed=false` |
| Engineering lifecycle CI check (`ci.yml`: `lifecycle`) | `pnpm quality check --base main` | **FAIL (`P1-1`)** — `VIOLATION`: `UNOWNED: 16 changed file(s) are not covered by any closed task` |

---

## 4. Findings (`P0` / `P1` / `P2`)

### `P0` (Critical / Production Mutation / Security / Data Loss)
- **None (`0`)**

### `P1` (CI / Merge / Deployment Blockers — `3` items)

1. **`P1-1` — Missing closed Engineering Policy lifecycle task record (`tasks/<ID>.json`) fails CI `lifecycle` job and blocks Oracle deploy:**
   - **Evidence:** Running `pnpm quality check --base main` (`node scripts/quality/harness/cli.mjs check --base main`) fails with exit code `1`:
     `UNOWNED: 16 changed file(s) are not covered by any closed task in this range: .env.example, apps/api-go/Dockerfile, apps/api-go/cmd/kanji-illustrations-ingest/main.go, ...`
   - **Impact:** `.github/workflows/ci.yml` (`lifecycle` job, lines 162 & 170) runs `cli.mjs check --ci` and `cli.mjs replay --ci` on every PR and push to `main`, and `.github/workflows/deploy-oci.yml` (lines 22 & 45) blocks deployment unless `CI` succeeded (`scripts/quality/verify-ci-passed.sh "$DEPLOY_SHA"`). Compare `KANJI-1` (`784d3fcf`), which committed `tasks/KANJI-1.json` (`CLOSED` / `VERIFIED`).
   - **Fix:** Record and close the task through the lifecycle harness (`pnpm quality begin` → `spec` → `classify` → `red`/`sensitivity` → `green` → `verify` → `review` → `close`) and commit `tasks/<ID>.json` on the branch before merging to `main`.

2. **`P1-2` — `gofmt` violation in `apps/api-go/internal/httpserver/handler_kanji_illustration_test.go:245` fails CI `go-checks` job:**
   - **Evidence:** `cd apps/api-go && gofmt -l .` outputs `internal/httpserver/handler_kanji_illustration_test.go` (single-line `t.Cleanup(func() { _, _ = db.Exec(...) })` at line 245 differs from canonical multi-line `gofmt` output).
   - **Impact:** `scripts/quality/verify-go.sh:26-31` (executed by `.github/workflows/ci.yml:104`) immediately exits `1` (`FAIL: unformatted files`) before running tests.
   - **Fix:** Run `gofmt -w apps/api-go/internal/httpserver/handler_kanji_illustration_test.go`.

3. **`P1-3` — Unbaselined `t.Skip` in `apps/api-go/internal/kanjiart/webp_test.go:121-152` (`TestParsePilotSamplesIfPresent`) fails CI Go skip audit:**
   - **Evidence:** On workstations where `~/kanji-art-samples` exists, `TestParsePilotSamplesIfPresent` passes without skipping. On GitHub Actions `ubuntu-latest` runners (reproduced locally with `HOME="$(mktemp -d)"`), `webp_test.go:129` executes `t.Skip("pilot samples directory not present")`. Because `scripts/quality/go-test-skips-baseline.json` enforces `"allowed_skips": {}`, `node scripts/quality/check-go-test-report.mjs` (`verify-go.sh:47`) exits `1`:
     `RESULT: VIOLATION — 1 test(s) skipped that are not in go-test-skips-baseline.json — skipped tests are not verification`
     (In addition, introducing `t.Skip` triggers high-risk diff enforcement in `cli.mjs check --ci` per `docs/engineering/ENGINEERING_POLICY.md` §16.5.)
   - **Fix:** Fall back to synthetic `VP8`/`VP8L`/`VP8X` fixtures when `~/kanji-art-samples` is absent instead of calling `t.Skip(...)` — matching the pattern already used in `apps/api-go/cmd/kanji-illustrations-ingest/main_test.go:52-78`.

### `P2` (Non-blocking Operational & Ergonomic Notes — `3` items)

1. **`P2-1` — `HEAD` (`curl -I`) against `/api/media/kanji-illustrations/{filename}` returns `405 Method Not Allowed` (`docs/kanji-illustrations/KANJI_HOST_REPORT.md:91`, `handler_kanji_illustration.go:31`, `server.go:293`):**
   - `handler_kanji_illustration.go:31` checks `r.Method != http.MethodGet && r.Method != http.MethodHead`, and Step 4 of the OCI runbook (`KANJI_HOST_REPORT.md:91`) tells operators to run `curl -sS -I "https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp"`. Because `NewRouter` registers `r.Get(...)` without `chi`'s `middleware.GetHead` (and `internal/routecontract` forbids bare `r.Head(...)`) while OCI Caddy forwards `HEAD` unchanged, `curl -I` receives `HTTP/2 405` (`allow: GET`). Update the runbook spot-check to `curl -sS -D - -o /dev/null "..."` (or mount `middleware.GetHead` if router-wide `HEAD` support is intended).
2. **`P2-2` — `resolveSourceFile` prioritizes absolute `item.File` over `--source-dir` (`apps/api-go/cmd/kanji-illustrations-ingest/main.go:391-402`):**
   - When a manifest records absolute workstation paths (such as `pilot_manifest.json`), `candidates[0]` is `fileRef` before `filepath.Join(sourceDir, filepath.Base(fileRef))`. On the same workstation, passing an explicit `--source-dir` still reads from `fileRef` if it exists, and relative `../` segments in `item.File` are not confined to `sourceDir`. Prefer `filepath.Join(sourceDir, filepath.Base(fileRef))` first when `--source-dir` is explicitly supplied.
3. **`P2-3` — OCI runbook `rsync -avz` permissions for non-root `appuser` (`docs/kanji-illustrations/KANJI_HOST_REPORT.md:75`):**
   - `oci-api-1` runs as `appuser` (`apps/api-go/Dockerfile:44`). Adding `--chmod=D755,F644` to `rsync -avz` in the runbook ensures staged WebP files uploaded by the SSH user are always world-readable inside `oci-api-1`.
