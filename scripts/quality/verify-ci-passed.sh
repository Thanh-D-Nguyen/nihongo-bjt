#!/usr/bin/env bash
# Release gate: refuse to deploy a commit unless the CI workflow concluded
# "success" for exactly that SHA on a push to main. Artifact identity is the
# immutable commit SHA, never a branch name.
# Usage (GitHub Actions): GH_TOKEN=... GITHUB_REPOSITORY=owner/repo scripts/quality/verify-ci-passed.sh <sha>
set -euo pipefail

sha="${1:?usage: verify-ci-passed.sh <commit-sha>}"
repo="${GITHUB_REPOSITORY:?GITHUB_REPOSITORY is not set}"
case "$sha" in
  *[!0-9a-f]* | "") echo "::error::not a full commit SHA: $sha" >&2; exit 2 ;;
esac
[ "${#sha}" -eq 40 ] || { echo "::error::not a full 40-character commit SHA: $sha" >&2; exit 2; }

# Filter on the run fields here rather than with the list's status= query:
# GitHub serves status= from an index that can lag a finished run by many
# minutes, which made the gate refuse commits whose CI had already passed.
filter='[.workflow_runs[] | select(.head_sha == "'"$sha"'" and .event == "push" and .head_branch == "main" and .status == "completed" and .conclusion == "success")] | length'
count="$(gh api "repos/$repo/actions/workflows/ci.yml/runs?head_sha=$sha&event=push&branch=main&per_page=100" --jq "$filter")"
case "$count" in
  '' | *[!0-9]*) echo "::error::unexpected response from the GitHub API: $count" >&2; exit 2 ;;
esac
if [ "$count" -lt 1 ]; then
  echo "::error::CI has not succeeded for $sha on a push to main; refusing to deploy" >&2
  exit 1
fi
echo "CI succeeded for $sha (push to main) — deploying exactly this commit."
