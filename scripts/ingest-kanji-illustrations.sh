#!/usr/bin/env bash
# Wrapper for apps/api-go/cmd/kanji-illustrations-ingest.
# Validates WebP dimensions/size, copies idempotently to target media dir,
# updates registry.json, and updates content.kanji.image_path in PostgreSQL.
#
# Examples:
#   # Preview a generated batch from a staged directory with canonical WebP filenames:
#   bash scripts/ingest-kanji-illustrations.sh \
#     --source-dir ~/kanji-art/n5 \
#     --manifest ~/kanji-art/manifests/n5_results_manifest.json \
#     --target-dir /tmp/kanji-media-test \
#     --no-db --dry-run
#
#   # Dry-run against local pilot samples (zero disk/DB writes):
#   bash scripts/ingest-kanji-illustrations.sh \
#     --source-dir ~/kanji-art-samples \
#     --manifest ~/kanji-art-samples/pilot_manifest.json \
#     --target-dir /tmp/kanji-media-test \
#     --no-db --dry-run
#
#   # OCI production run (after rsyncing staged WebPs + manifest to host):
#   docker exec oci-api-1 ./kanji-illustrations-ingest \
#     --source-dir /srv/kotobawork/data/media/staging/kanji-n5 \
#     --manifest /srv/kotobawork/data/media/staging/kanji-n5/manifest.json \
#     --target-dir /srv/kotobawork/data/media/kanji-illustrations \
#     --dry-run
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$repo_root/apps/api-go"
exec go run ./cmd/kanji-illustrations-ingest "$@"
