# Kanji Illustration Hosting & API Integration Report (`KANJI-HOST`)

- **Date:** 2026-12-07
- **Branch:** `kanji-host-2026-12-07`
- **Scope:** Production self-hosting path for original watercolor Kanji WebP illustrations, API resolution across `/api/content/kanji`, `/api/content/kanji/{id}`, and `/api/content/kanji/groups`, plus idempotent validation/ingestion CLI.

---

## 1. Survey of Current Static Asset Serving on `kiokoto.com`

| Mechanism | Current Location / Config | Assessment for 100–2,136 Kanji WebPs (~5–150 MB) |
|---|---|---|
| **OCI Production Topology** (`deploy/oci/docker-compose.oci.yml`, `deploy/oci/Caddyfile`, `docs/deployment/oci.md`) | Single-origin Caddy (`https://kiokoto.com`) routing `/api/*` → `api:4001`, `/admin/*` → `admin:3001`, catch-all → `web:3000`. Persistent block volume mounted at `/srv/kotobawork/data` (`mountpoint -q` verified every release). | No MinIO, S3, or Cloudflare R2 service is provisioned in active OCI compose. `/srv/kotobawork/data/media` is already bind-mounted RW in `api` and RO in `caddy`. |
| **`MEDIA_BASE_PATH` + `/api/media/*`** (`apps/api-go/internal/config/config.go`, `handler_media.go`) | `gocloud.dev/blob/fileblob` rooted at `/srv/kotobawork/data/media`. Private uploads (`<uuid>`, `image-selection/*`) guarded by DB rights checks and Caddy deny rules (`deploy/linux/caddy_security_test.py`). | Proven persistent storage outside Git/Docker images; writable check already enforced on every OCI release (`mktemp /srv/kotobawork/data/media/.deploy-write-check.XXXXXX`). |
| **`content.kanji.stroke_svg_path`** (`handler_kanji_stroke_svg.go`) | Repo-tracked SVGs under `data/generated/kanji-strokes/`, bind-mounted RO from `${OCI_SOURCE_DIR}` into `api` and served via Go API with symlink confinement + XML validation. | Works for small text SVGs, but committing binary raster WebPs to Git bloats repository history and requires full CI + Docker rebuilds per artwork batch. |
| **`apps/web/public/`** (`deploy/oci/Dockerfile.frontend`) | Static files baked into the `web` Docker image at build time via `git archive`. | Unsuitable for large/iterated watercolor batches (Git bloat + frontend rebuild per update). |
| **`content.kanji.image_path`** (`packages/database/prisma/schema.prisma`) | Nullable `TEXT` column on `content.kanji` (added in `20260425033037_phase_00_canonical_quality_fields`), already queried by `getKanjiDetailHandler` and unused in production. | Ideal zero-migration canonical mapping column keyed by `content.kanji.character` (`uq_kanji_character`). |
| **`kanji_group_member.illustration_asset_id`** (`kanji_illustration_assets.go`) | Maps 20 theme-group cards to external `raw.githubusercontent.com/microsoft/fluentui-emoji` PNGs (temporary Phase 2 placeholders). | External dependency; should act only as fallback when original watercolor artwork is not yet ingested for a Kanji. |

### Chosen Self-Host Path & Rationale

**Decision:** Self-host original Kanji WebP files on the existing OCI persistent media volume at **`${MEDIA_BASE_PATH}/kanji-illustrations/`** (`/srv/kotobawork/data/media/kanji-illustrations/`), serve them via the Go API at **`GET /api/media/kanji-illustrations/{filename}`**, store portable relative paths (`kanji-illustrations/u<codepoint>.webp`) in **`content.kanji.image_path`**, and resolve absolute URLs via `KANJI_ILLUSTRATION_BASE_URL` → `${WEB_PUBLIC_URL}/api/media/kanji-illustrations` → `/api/media/kanji-illustrations`.

**Why this path is durable:**
1. **Zero Git or Docker image bloat:** Artwork lives on the persistent `/srv/kotobawork/data` volume, surviving releases/rollbacks and allowing N5 → N1 batch rollouts without rebuilding `web` or `api`.
2. **Zero proxy/network regressions:** `/api/*` is already routed to `api:4001` in OCI Caddy (`deploy/oci/Caddyfile`), Linux Caddy (`deploy/linux/Caddyfile`), GCP Caddy, Next.js dev (`apps/web/next.config.mjs`), and mobile clients. No `/media/*` Caddy rule changes are required, keeping private media isolation (`image-selection/*` and UUID uploads) untouched.
3. **Web + iOS/Android compatible URLs:** On OCI production (`WEB_PUBLIC_URL=https://kiokoto.com`), the API emits absolute HTTPS URLs (`https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp`), which load natively in SwiftUI `AsyncImage`, Flutter `Image.network`, and web `<img>` without client URL-rewriting patches.
4. **Defense-in-depth static streaming:** `GET /api/media/kanji-illustrations/{filename}` enforces strict lowercase ASCII `.webp` allowlist, `filepath.EvalSymlinks` directory confinement, 2 MiB cap, RIFF/WebP container header validation (`VP8`/`VP8L`/`VP8X`), `X-Content-Type-Options: nosniff`, `Content-Security-Policy: default-src 'none'; sandbox`, `Cross-Origin-Resource-Policy: cross-origin`, `ETag` (304 revalidation), and `Cache-Control` (`max-age=86400, stale-while-revalidate=604800`, or `max-age=31536000, immutable` with `?v=`).
5. **1-env-var CDN / Cloudflare R2 exit hatch:** Because DB rows store portable `kanji-illustrations/u7c73.webp` instead of hostnames, migrating to Cloudflare R2 or a CDN later requires only syncing the folder and setting `KANJI_ILLUSTRATION_BASE_URL=https://assets.kiokoto.com/kanji-illustrations` with zero DB edits.

---

## 2. Backend Design & Implementation

### Key Files Added / Modified
- **Shared WebP & filename package:** `apps/api-go/internal/kanjiart/webp.go`, `apps/api-go/internal/kanjiart/webp_test.go`
  - Pure-Go RIFF/WebP header parser (`VP8`, `VP8L`, `VP8X`, zero CGO), strict filename allowlist (`IsValidFilename`), canonical codepoint filename (`米` → `u7c73.webp`), and DB path helper (`kanji-illustrations/u7c73.webp`).
- **Configuration:** `apps/api-go/internal/config/config.go`, `apps/api-go/internal/config/config_test.go`, `.env.example`
  - Added optional `KANJI_ILLUSTRATION_DIR` (defaults to `${MEDIA_BASE_PATH}/kanji-illustrations`) and validated `KANJI_ILLUSTRATION_BASE_URL`.
- **Asset Registry & Resolution Precedence:** `apps/api-go/internal/httpserver/kanji_illustration_assets.go`, `apps/api-go/internal/httpserver/kanji_illustration_assets_test.go`
  - Retained all 20 Microsoft Fluent Emoji 3D (MIT) entries + legacy `test/fluent-emoji-3d/egg` alias untouched.
  - Added `resolveKanjiIllustrationURL(character, imagePath, groupAssetID, baseURL)` with strict priority:
    1. Original `content.kanji.image_path` (`kanji-illustrations/<valid>.webp`, registered asset ID, or safe `https://` URL)
    2. Non-emoji custom `kanji_group_member.illustration_asset_id` override
    3. Optional static character registry (`kanjiOriginalIllustrations`, empty by default so unuploaded files are never advertised as 404s)
    4. Temporary `fluent-emoji-3d/*` fallback via `kanji_group_member.illustration_asset_id`
    5. `nil` (omitted from JSON → clients render Phase 1 radical placeholder)
- **Public Illustration Stream Handler:** `apps/api-go/internal/httpserver/handler_kanji_illustration.go`, `apps/api-go/internal/httpserver/handler_kanji_illustration_test.go`
  - Registered at `GET /api/media/kanji-illustrations/{filename}` in `apps/api-go/internal/httpserver/server.go` and synchronized to `docs/openapi.json` and `docs/api-route-inventory.json`.
- **Kanji Content & Group Handlers:** `apps/api-go/internal/httpserver/handler_kanji.go`, `apps/api-go/internal/httpserver/handler_kanji_groups.go`
  - `GET /api/content/kanji` (and `/api/kanji`, `/api/kanji/search`) now selects `image_path` and emits `illustrationUrl` (`omitempty`) when resolved.
  - `GET /api/content/kanji/{id}` (and `/api/kanji/{id}`) preserves `imagePath` and emits `illustrationUrl` (`omitempty`) when resolved.
  - `GET /api/content/kanji/groups` now joins `k.image_path` and resolves `illustrationUrl` with original watercolor art taking priority over temporary Fluent Emoji 3D placeholders.

---

## 3. Idempotent Image Ingestion CLI & Production Runbook

- **Go CLI:** `apps/api-go/cmd/kanji-illustrations-ingest/main.go` (compiled into the OCI API Docker image in `apps/api-go/Dockerfile`)
- **Local Wrapper:** `scripts/ingest-kanji-illustrations.sh`
- **Tests:** `apps/api-go/cmd/kanji-illustrations-ingest/main_test.go`

### Capabilities
- **Manifest auto-detection:** Accepts `pilot_manifest.json` (`{"items":[...]}`), array (`[{"character","file"}]`), and flat map (`{"米":"u7c73.webp"}`). Automatically resolves portable basenames inside `--source-dir` when manifests originate from another workstation.
- **Validation:** Verifies `.webp` extension, byte bounds (`4096`–`524288` B default), WebP container magic + canvas dimensions (`256`–`2048` px, square enforced by default), duplicate characters, and optional `qcStatus=PASS` gating (`--strict-qc` to hard-fail on non-PASS).
- **Copy-before-DB-update & idempotency:**
  1. Compares SHA-256 against target file; skips unchanged files, otherwise writes temp file + atomic `os.Rename` to `<target-dir>/u<codepoint>.webp`.
  2. Merges provenance (`character`, `codepoint`, `filename`, `imagePath`, `sha256`, `bytes`, `width`, `height`, `format`, `license`, `source`, `updatedAt`) into `<target-dir>/registry.json` without bumping `updatedAt` when unchanged.
  3. Updates `content.kanji.image_path` inside a single PostgreSQL transaction using `WHERE character = $2 AND status = 'active' AND image_path IS DISTINCT FROM $1`. Re-running touches 0 files and 0 DB rows.
- **`--dry-run` safety:** Performs full validation, SHA-256 diff, registry diff, and DB preview with zero filesystem or DB writes.

### OCI Production Ingestion Runbook (after branch merge & deploy)
```bash
# 1. Stage validated WebP batch + manifest on OCI host persistent volume
rsync -avz --progress ~/kanji-art-n5/ kotobawork-prod:/srv/kotobawork/data/media/staging/kanji-n5/

# 2. Dry-run inside oci-api-1 (uses container DATABASE_URL, zero writes)
ssh kotobawork-prod "docker exec oci-api-1 ./kanji-illustrations-ingest \
  --source-dir /srv/kotobawork/data/media/staging/kanji-n5 \
  --manifest /srv/kotobawork/data/media/staging/kanji-n5/manifest.json \
  --target-dir /srv/kotobawork/data/media/kanji-illustrations \
  --dry-run"

# 3. Apply idempotently (copies WebPs, updates registry.json + content.kanji.image_path)
ssh kotobawork-prod "docker exec oci-api-1 ./kanji-illustrations-ingest \
  --source-dir /srv/kotobawork/data/media/staging/kanji-n5 \
  --manifest /srv/kotobawork/data/media/staging/kanji-n5/manifest.json \
  --target-dir /srv/kotobawork/data/media/kanji-illustrations"

# 4. Spot-check live API and image headers
curl -sS -I "https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp"
```

---

## 4. Verification Summary (Local / Test Only — Production DB Untouched)

All checks executed inside worktree `kanji-host-2026-12-07` against local Docker PostgreSQL (`127.0.0.1:15432`, isolated fixture rows cleaned up automatically) and disposable temp target directories; **no production database or host was touched**.

1. **Go unit & integration tests (all PASS):**
   - `go test -v ./internal/kanjiart/... ./internal/config/... ./cmd/kanji-illustrations-ingest/... ./cmd/route-contract/... ./internal/routecontract/...`
     - Verified pure-Go `VP8`/`VP8L`/`VP8X` parsing on synthetic fixtures and all 4 real pilot WebPs in `~/kanji-art-samples/` (`768×768`).
     - Verified config defaults & `KANJI_ILLUSTRATION_BASE_URL` validation.
     - Verified `cmd/route-contract` (`TestGeneratedContractMatchesRouter`) matches updated `docs/openapi.json`.
     - Verified `kanji-illustrations-ingest` dry-run (0 writes), apply run 1, apply run 2 (0 copies, 0 DB rows updated), manifest formats, QC gate, invalid file rejection, and PostgreSQL idempotency (`TestIngestDatabaseIdempotentAgainstTestDB`).
   - `go test -v ./internal/httpserver -run "TestKanji|TestGetKanjiIllustration|TestContentKanji|TestResolveKanji"`
     - `TestGetKanjiIllustrationServesValidWebPAndCaches`: 200 `image/webp`, `nosniff`, `sandbox` CSP, `CORP`, `ETag` → 304 `If-None-Match`, `?v=` immutable `Cache-Control`.
     - `TestGetKanjiIllustrationRejectsUnsafePathsAndCorruptFiles`: traversal, nested slash, uppercase, wrong extension, symlink escape (`403`), missing (`404`), corrupt non-WebP & >2 MiB (`422`).
     - `TestContentKanjiListAndDetailReturnIllustrationURL`: returns absolute `https://kiokoto.com/api/media/kanji-illustrations/u7c73.webp` when `image_path` is set; omits `illustrationUrl` when NULL.
     - `TestKanjiGroupsPrioritizesOriginalArtOverFluentEmoji`: original watercolor `image_path` overrides temporary `fluent-emoji-3d/cooked-rice`; unillustrated card keeps Fluent Emoji fallback; empty card keeps radical placeholder contract.
     - All existing kanji group, stroke SVG, and Fluent Emoji migration tests remain green.
2. **Real 4-file pilot CLI dry-run & local apply (`~/kanji-art-samples/pilot_manifest.json`):**
   - Validated all 4 pilot WebP files:
     - `米` (`U+7C73`) → `kanji-illustrations/u7c73.webp` (`768×768 VP8`, `64,270 B`, SHA-256 `47bbc128...`)
     - `水` (`U+6C34`) → `kanji-illustrations/u6c34.webp` (`768×768 VP8`, `32,844 B`, SHA-256 `292e6324...`)
     - `山` (`U+5C71`) → `kanji-illustrations/u5c71.webp` (`768×768 VP8`, `39,066 B`, SHA-256 `2edab97b...`)
     - `猫` (`U+732B`) → `kanji-illustrations/u732b.webp` (`768×768 VP8`, `65,254 B`, SHA-256 `a891e9da...`)
   - Dry-run: `copied=4 unchanged=0`, 0 files written.
   - Apply run 1 (disposable `/tmp/kanji-host-pilot-verify.*`, `--no-db`): `copied=4 unchanged=0`, `registry.json` generated.
   - Apply run 2 (re-run): `copied=0 unchanged=4`, `registry.json` `changed=false`.
3. **Static & release checks:**
   - `go vet ./...` → PASS
   - `CGO_ENABLED=0 go build ./cmd/api` and `./cmd/kanji-illustrations-ingest` → `BUILD_OK`
   - `python3 deploy/oci/deploy-release.test.py` → all 9 scenarios PASS
