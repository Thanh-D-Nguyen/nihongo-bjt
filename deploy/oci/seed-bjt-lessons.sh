#!/usr/bin/env bash
# Operator-dispatched update of the BJT lesson curriculum on Oracle.
#
# Releases never seed production (deploy-release.sh). This script is the one
# reviewed way to apply `pnpm seed:bjt-lessons` there, run by the manual
# "Update BJT lessons on Oracle" workflow from the release that is serving.
#
#   dry-run  validate the lesson content in the release image; no DB access
#   apply    copy curriculum.bjt_lesson and its content_version rows into
#            ops_backup.*_<id>, then run the seed (upsert by slug, ids kept)
#   undo ID  put back the lesson rows and their content_version rows saved by
#            the apply run that printed backup id ID
set -euo pipefail

mode="${1:-}"
backup_id="${2:-}"
base="${OCI_BASE:-/srv/kotobawork}"

case "$mode" in
  dry-run | apply) ;;
  undo)
    if [[ ! "$backup_id" =~ ^[0-9]{14}$ ]]; then
      printf 'undo needs the 14-digit backup id printed by an apply run (got "%s").\n' "$backup_id" >&2
      exit 2
    fi
    ;;
  *)
    printf 'Unknown mode "%s"; expected dry-run, apply or undo.\n' "$mode" >&2
    exit 2
    ;;
esac

# docker-compose.oci.yml requires these for every service, as the deploy
# workflow passes them from repository variables.
: "${OCI_PUBLIC_HOST:?OCI_PUBLIC_HOST is required}"
: "${GOOGLE_OAUTH_CLIENT_ID:?GOOGLE_OAUTH_CLIENT_ID is required}"
: "${APPLE_OAUTH_CLIENT_IDS:?APPLE_OAUTH_CLIENT_IDS is required}"

# Same lock as releases, so a deploy and a lesson update never overlap.
exec 9>"$base/runtime/deploy.lock"
flock -w 600 9

release_sha="$(cat "$base/runtime/release-sha")"
if [[ ! "$release_sha" =~ ^[0-9a-f]{40}$ ]]; then
  printf 'No valid serving release recorded in %s/runtime/release-sha.\n' "$base" >&2
  exit 3
fi
export OCI_ENV_FILE="$base/deploy/oci/.env.production"
export OCI_RELEASE_SHA="$release_sha"
export OCI_SOURCE_DIR="$base/releases/$release_sha"
compose=(docker compose --project-name oci --env-file "$OCI_ENV_FILE" -f "$OCI_SOURCE_DIR/deploy/oci/docker-compose.oci.yml")

psql_prod() {
  docker exec -u postgres oci-postgres-1 psql -U postgres -d nihongo_bjt -v ON_ERROR_STOP=1 -Atq -c "$1"
}

run_seed() {
  "${compose[@]}" --profile tools run --rm --no-deps migrations pnpm seed:bjt-lessons "$@"
}

printf 'Serving release: %s\n' "$release_sha"

if [ "$mode" = dry-run ]; then
  run_seed --dry-run
  printf 'Dry run only: production data was not read or changed.\n'
  exit 0
fi

if [ "$mode" = apply ]; then
  stamp="$(date -u +%Y%m%d%H%M%S)"
  psql_prod "BEGIN;
CREATE SCHEMA IF NOT EXISTS ops_backup;
CREATE TABLE ops_backup.bjt_lesson_${stamp} AS TABLE curriculum.bjt_lesson;
CREATE TABLE ops_backup.bjt_lesson_versions_${stamp} AS
  SELECT * FROM content.content_version WHERE entity_type = 'bjt_lesson';
COMMIT;"
  printf 'Backup id: %s (ops_backup.bjt_lesson_%s, ops_backup.bjt_lesson_versions_%s)\n' "$stamp" "$stamp" "$stamp"
  run_seed
  psql_prod "SELECT content_version, count(*) FROM curriculum.bjt_lesson GROUP BY 1 ORDER BY 1;"
  printf 'Lessons updated. To undo, dispatch the workflow with mode undo and backup id %s.\n' "$stamp"
  exit 0
fi

# undo: restore every column but id (progress rows point at the id), then put
# the bjt_lesson content_version rows back exactly as they were. Backed-up rows
# first move to parking values so that unique slug, seed_key and
# (level_code, sort_order) never collide while rows swap places.
psql_prod "BEGIN;
UPDATE curriculum.bjt_lesson l
   SET sort_order = -1000000 - b.sort_order, slug = 'undo-' || l.id, seed_key = 'undo-' || l.id
  FROM ops_backup.bjt_lesson_${backup_id} b
 WHERE l.id = b.id;
DO \$undo\$
DECLARE cols text;
BEGIN
  SELECT string_agg(format('%I = b.%I', column_name, column_name), ', ')
    INTO cols
    FROM information_schema.columns
   WHERE table_schema = 'curriculum' AND table_name = 'bjt_lesson' AND column_name <> 'id';
  EXECUTE format('UPDATE curriculum.bjt_lesson l SET %s FROM ops_backup.%I b WHERE l.id = b.id',
                 cols, 'bjt_lesson_${backup_id}');
END
\$undo\$;
DELETE FROM content.content_version WHERE entity_type = 'bjt_lesson';
INSERT INTO content.content_version SELECT * FROM ops_backup.bjt_lesson_versions_${backup_id};
COMMIT;"
psql_prod "SELECT content_version, count(*) FROM curriculum.bjt_lesson GROUP BY 1 ORDER BY 1;"
printf 'Lessons restored from backup %s.\n' "$backup_id"
