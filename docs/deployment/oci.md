# Oracle production delivery

Current installation: Docker Compose project `oci` on Oracle ARM64. Application releases do not recreate PostgreSQL, Redis or Meilisearch. The separate legacy systemd installation is not this delivery target.

## Automatic release

Push to `main` runs the canonical `CI` workflow. Only its successful **push** result for this repository can trigger `Deploy Oracle production`. PR events and failed CI never deploy. The repository runner `kotobawork-oci` has labels `self-hosted,Linux,ARM64,kotobawork-oci`; external contributors require approval before Actions runs. Repository variable `OCI_PUBLIC_HOST` supplies the public TLS hostname. GCP automatic deployment is opt-in through `ENABLE_GCP_AUTO_DEPLOY=true`.

The workflow checks out the exact validated SHA and verifies CI again. `deploy/oci/deploy-release.sh` takes a host lock and checks that the SHA still equals current `main`, including immediately before migrations. An older CI completion therefore cannot downgrade a newer push. Manual dispatch on main uses the same gates.

Learner: `https://<OCI_PUBLIC_HOST>/vi`; Admin: `https://<OCI_PUBLIC_HOST>/admin/vi/login`. Caddy serves both applications and the API on the same TLS origin. Admin Next.js uses `/admin` as its base path. No API, database, Redis or search port is exposed publicly.

## Persistent state and release sequence

- Production secrets: `/srv/kotobawork/deploy/oci/.env.production`, mode 600. Preserve values; never copy them into Git, images or Actions output.
- Persistent data: `/srv/kotobawork/data`, a separately mounted data disk. Deployment refuses if it is not a mount point.
- Immutable source: `/srv/kotobawork/releases/<SHA>`, populated from `git archive` of the validated commit.
- Release images carry the SHA; the Go API embeds the same version. Prior running image IDs are pinned as rollback tags before building.
- Before any build, the script refuses (exit 3, no production change) when `content` has tables but no `_prisma_migrations` — the imported-database baseline below must be completed first.
- Build migrations/API/web/Admin while existing apps serve traffic. Dump PostgreSQL in custom format to `data/backups/releases/` and validate the archive before any migration. Run Prisma migrations followed by the existing Go SQL migrations, without seeds.
- Switch only API/web/Admin/Caddy. Explicitly validate and reload Caddy; changing a bind-mounted file alone does not activate routes. Probe API readiness, learner, Admin login and public HTTPS with bounded requests. Record successful SHA in `/srv/kotobawork/runtime/release-sha`.
- Readiness failure or INT/TERM restores prior application images and Caddy configuration, then reloads Caddy. Database changes remain forward-applied; only backward-compatible expansion is allowed. A database restore is a separate operator decision, never an automatic destructive rollback.

## Initial imported-database baseline

### First-deploy reset (operator-authorized, 2026-10-16)

The imported data was incorrect and the operator explicitly authorized destroying it for the first deployment. Instead of the baseline below, the one-time workflow `Reset Oracle database (one time)` (typed confirmation `WIPE-ORACLE-DATABASE`, main only, shares the host deploy lock) takes a validated `pg_dump` into `data/backups/resets/`, drops and recreates `nihongo_bjt`, then `Deploy Oracle production` runs every migration on the empty schema. The reset (run 38842991971, 2026-10-16) was used for the first deployment and has been removed; restore it from commit 3b87dfda only if a new reset is explicitly authorized.

Afterwards create the first operator with the API image's one-off binary (it also grants the `*` permission to the `super_admin` role). Pass the operator's email, display name and password through the `BOOTSTRAP_ADMIN_EMAIL`, `BOOTSTRAP_ADMIN_DISPLAY_NAME` and `BOOTSTRAP_ADMIN_PASSWORD` environment variables plus the container's `DATABASE_URL`, then run `./bootstrap-admin` inside `oci-api-1` with `docker exec`. This needs a shell on the Oracle host (SSH from an allow-listed IP); until then there are zero admins. Read the password from a private mode-600 file; never put it on a command line that is logged. After importing content, run a full search rebuild so Meilisearch drops documents of the destroyed data.

First operator as performed on 2026-10-16 (no secret ever appears in chat, logs or a command line):

1. SSH to the host (`ssh kotobawork-prod`, user `ubuntu`). Reaching port 22 needs the operator's current IP allowed in **both** the OCI security list `gitea-temp-public-sl` and the host UFW rules (`/etc/ufw/user.rules`); the home IP is dynamic, so update both when it changes.
2. Pipe a script to `bash -s` over SSH. It refuses unless `authz.admin_actor` is empty, generates a 28-character password with `openssl`, writes `~/kotobawork-admin-credentials.txt` (mode 600), passes the values to `docker exec oci-api-1 /app/bootstrap-admin` via inherited environment variables, then proves a real `POST /api/admin/login` returns 200 and `/api/admin/me` lists `*`.
3. Copy the file to the operator's workstation outside any repository with `scp` and `chmod 600` (`~/.kotobawork/oracle-admin.txt`). Change the password after first login; password recovery needs SMTP configured in `.env.production`.

Content is not seeded by releases. Follow [Importing the local content snapshot](oci-content-import.md) to restore the reviewed dictionary and learning content, verify it, and rebuild search. Ordinary pushes preserve that data.

To rebuild search without an admin sign-in, dispatch the manual **Rebuild search index on Oracle** workflow from `main`, only when no deploy is queued (a queued run in the shared `oracle-production` group replaces a pending one). Under the deploy lock it checks that `reporting.v_content_search_documents` is not empty, then runs the serving release's `/app/search-reindex` in a one-off container of the `api` service, so the live API keeps its memory. The command reconciles Meilisearch with that projection, reapplies the index settings and verifies the document count; PostgreSQL is only read. Unlike the admin rebuild it writes no admin audit entry, so the Actions run history is the record. If the job is cancelled or times out, the one-off container may keep running for up to its 30-minute limit; find it with `docker ps --filter label=com.docker.compose.oneoff=True --filter label=com.docker.compose.service=api` and let it finish or stop it before the next deploy.

The BJT lesson curriculum (`pnpm seed:bjt-lessons`) is applied by the manual **Update BJT lessons on Oracle** workflow, never by a release. Dispatch it from `main` after the release that carries the new curriculum is serving, and only when no deploy is queued (a queued run in the shared `oracle-production` group replaces a pending one):

- `dry-run` (default) validates the lessons in that release's migrations image and reads no data.
- `apply` holds the deploy lock, copies `curriculum.bjt_lesson` and its `content.content_version` rows into `ops_backup.*_<backup id>`, prints the 14-digit backup id, then upserts the lessons by slug. Lesson ids and learner progress are kept; titles, content and week/order come from the new curriculum.
- `undo` with that backup id puts back every lesson column except `id` and the saved version rows. Lessons that `apply` created (new slugs) are not removed by `undo`, since learners may already have progress on them. Drop the `ops_backup` tables once the update is confirmed.

## Baseline procedure for an imported database (not used for the first deploy)

The pre-release Oracle database was imported without `_prisma_migrations`. Do not run historical migrations blindly on it, and do not reset it without an operator decision. Before enabling a release on such a database:

1. Take and validate a private PostgreSQL snapshot. Restore it into a disposable PostgreSQL 17 instance.
2. Generate Prisma's forward diff from the restored database to the committed schema. Inspect every statement; reject destructive changes. Apply the reviewed additive SQL transactionally.
3. Require an empty Prisma schema diff before marking the historical migration directories as applied with `prisma migrate resolve --applied <directory>`. This records a verified imported-schema baseline, not execution of historical SQL.
4. Run `prisma migrate deploy` and the Go SQL migrations on the clone. Verify existing row counts and relevant data-dependent backfills/permission additions; schema equivalence alone does not prove historical data transformations ran.
5. Repeat only the reviewed sequence against production after fresh backup and passing release checks. Subsequent CI deployments use ordinary `migrate deploy`.

## Verification

Committed, replayable release gates (all run against the working tree being released):

- `python3 deploy/oci/deploy-release.test.py` — release control flow against isolated command fixtures (CI runs it).
- `python3 scripts/release/oci-image-check.py` — control-flow cases, Compose validation, linux/arm64 builds of all four images and runtime start-up of web/Admin as UID 1000 with every JavaScript asset served.
- `python3 scripts/release/search-check.py` — first index plus query against a disposable real Meilisearch.
- `node scripts/release/browser-release.mjs` — learner and Admin journeys in a real browser against a Caddy-fronted stack built from the same tree (`RELEASE_BASE_URL`, `RELEASE_LEARNER_FILE`, `RELEASE_ADMIN_FILE`).

`python3 deploy/oci/deploy-release.test.py` exercises the release control flow against isolated command fixtures. Validate Compose with required environment names set; never print `docker compose config` with real secrets. Run `bash -n deploy/oci/deploy-release.sh`. Canonical Go/frontend/harness suites and the CLOSED release task remain mandatory before pushing.

After deployment, confirm CI SHA = `runtime/release-sha` = API version; test public learner and Admin login through real UI, session persistence, anonymous guards, static assets, reading preference save/refresh, and backend permission coverage for the operator account. Keep generated credentials only in an ignored mode-600 local file and deliver that file privately to the owner. Existing audit blockers remain audit blockers after a successful deployment.
