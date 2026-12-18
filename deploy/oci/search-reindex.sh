#!/usr/bin/env bash
# Operator-dispatched full rebuild of the content search index on Oracle.
#
# Run by the manual "Rebuild search index on Oracle" workflow. It reconciles
# Meilisearch with the canonical PostgreSQL search projection
# (reporting.v_content_search_documents) and verifies the document count,
# using the serving release's /app/search-reindex. PostgreSQL is only read.
#
# The rebuild runs in its own one-off container from the release's api image,
# so loading every document never competes with the live api-server for the
# api container's memory.
set -euo pipefail

base="${OCI_BASE:-/srv/kotobawork}"

# docker-compose.oci.yml requires these for every service, as the deploy
# workflow passes them from repository variables.
: "${OCI_PUBLIC_HOST:?OCI_PUBLIC_HOST is required}"
: "${GOOGLE_OAUTH_CLIENT_ID:?GOOGLE_OAUTH_CLIENT_ID is required}"
: "${APPLE_OAUTH_CLIENT_IDS:?APPLE_OAUTH_CLIENT_IDS is required}"

# Same lock as releases, so a deploy and a rebuild never overlap.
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

printf 'Serving release: %s\n' "$release_sha"

# Fail fast rather than let compose build a missing image on the host.
if ! docker image inspect "kotobawork-oci-api:$release_sha" > /dev/null; then
  printf 'The api image for release %s is not on this host.\n' "$release_sha" >&2
  exit 5
fi

# An empty projection would make the rebuild delete every indexed document.
documents="$(docker exec -u postgres oci-postgres-1 psql -U postgres -d nihongo_bjt -v ON_ERROR_STOP=1 -Atq \
  -c "SELECT count(*) FROM reporting.v_content_search_documents;")"
if [[ ! "$documents" =~ ^[0-9]+$ ]] || [ "$documents" -eq 0 ]; then
  printf 'The search projection returned "%s" documents; refusing to rebuild and empty the index.\n' "$documents" >&2
  exit 4
fi
printf 'Search projection: %s documents.\n' "$documents"

# The image's ENTRYPOINT is ./api-server, so the binary must replace it;
# words after the service name would only become api-server arguments.
"${compose[@]}" run --rm --no-deps -T --entrypoint /app/search-reindex -e GOMEMLIMIT=400MiB api
