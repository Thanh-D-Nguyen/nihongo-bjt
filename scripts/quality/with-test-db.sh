#!/usr/bin/env bash
# Run a command against throwaway PostgreSQL and Redis with the canonical
# schema; exports TEST_DATABASE_URL and TEST_REDIS_URL (matching the CI
# services, so Redis integration tests never skip) and removes them afterwards.
# An already-set TEST_REDIS_URL is kept.
#   docker mode (Docker daemon answers): PG17 + redis:8 containers.
#   local mode (no Docker daemon, or WITH_TEST_DB_MODE=local): a uniquely named
#     disposable database on a LOCAL server (WITH_TEST_DB_ADMIN_URL, default
#     postgresql://$USER@127.0.0.1:5432/postgres) plus a private non-persistent
#     redis-server on a free port. No existing database or Redis is touched;
#     the database is dropped on exit, including on failure.
# CI does not use this script (verify-go.sh gets TEST_DATABASE_URL from services).
# Usage: scripts/quality/with-test-db.sh scripts/quality/verify-go.sh
set -euo pipefail

[ "$#" -gt 0 ] || { echo "usage: with-test-db.sh <command> [args...]" >&2; exit 2; }
REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

mode="${WITH_TEST_DB_MODE:-}"
if [ -z "$mode" ]; then
  if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then mode=docker; else mode=local; fi
fi

if [ "$mode" = local ]; then
  admin_url="${WITH_TEST_DB_ADMIN_URL:-postgresql://${USER}@127.0.0.1:5432/postgres}"
  case "$admin_url" in
    postgres*://*@127.0.0.1[:/]* | postgres*://*@localhost[:/]* | postgres*://127.0.0.1[:/]* | postgres*://localhost[:/]*) ;;
    *) echo "with-test-db: local mode only targets a 127.0.0.1/localhost server" >&2; exit 2 ;;
  esac
  db="nihongo_test_$$_$(date +%s)_${RANDOM}"
  redis_pid="" redis_dir=""
  cleanup() {
    if [ -n "$redis_pid" ]; then kill "$redis_pid" >/dev/null 2>&1 || echo "with-test-db: redis $redis_pid was already stopped" >&2; fi
    if [ -n "$redis_dir" ]; then rm -rf "$redis_dir"; fi
    psql "$admin_url" -v ON_ERROR_STOP=1 -qAtc "DROP DATABASE IF EXISTS \"$db\" WITH (FORCE)" >/dev/null \
      || echo "with-test-db: could not drop $db; drop it by hand" >&2
  }
  trap cleanup EXIT
  pg_isready -d "$admin_url" -q || { echo "with-test-db: local PostgreSQL not reachable at $admin_url" >&2; exit 1; }
  psql "$admin_url" -v ON_ERROR_STOP=1 -qAtc "CREATE DATABASE \"$db\"" >/dev/null
  TEST_DATABASE_URL="$(printf '%s' "$admin_url" | sed -E "s#^(postgres(ql)?://[^/]*)/[^?]*#\1/$db#")"
  export TEST_DATABASE_URL
  echo "with-test-db: local mode, disposable database $db" >&2

  if [ -z "${TEST_REDIS_URL:-}" ]; then
    redis_dir="$(mktemp -d)"
    redis_port="$(node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')"
    redis-server --bind 127.0.0.1 --port "$redis_port" --save "" --appendonly no --dir "$redis_dir" >"$redis_dir/redis.log" 2>&1 &
    redis_pid=$!
    for _ in $(seq 1 60); do
      redis-cli -p "$redis_port" ping 2>/dev/null | grep -q PONG && break
      sleep 0.5
    done
    redis-cli -p "$redis_port" ping | grep -q PONG
    export TEST_REDIS_URL="redis://127.0.0.1:$redis_port"
  fi

  bash "$REPO_ROOT/scripts/quality/provision-test-schema.sh" "$TEST_DATABASE_URL"
  "$@"
  exit
fi

name="nihongo-test-db-$$"
docker run -d --rm --name "$name" -p 127.0.0.1::5432 \
  -e POSTGRES_DB=nihongo_bjt -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres \
  postgres:17 >/dev/null
redis_name="nihongo-test-redis-$$"
cleanup() {
  local container
  for container in "$name" "$redis_name"; do
    docker stop "$container" >/dev/null 2>&1 || echo "with-test-db: $container was already stopped" >&2
  done
}
trap cleanup EXIT

if [ -z "${TEST_REDIS_URL:-}" ]; then
  docker run -d --rm --name "$redis_name" -p 127.0.0.1::6379 redis:8-alpine >/dev/null
  for _ in $(seq 1 60); do
    docker exec "$redis_name" redis-cli ping 2>/dev/null | grep -q PONG && break
    sleep 0.5
  done
  docker exec "$redis_name" redis-cli ping | grep -q PONG
  redis_port="$(docker port "$redis_name" 6379/tcp | head -1 | sed 's/.*://')"
  export TEST_REDIS_URL="redis://127.0.0.1:$redis_port"
fi

# TCP readiness inside the container: the entrypoint's init server is socket-only.
for _ in $(seq 1 120); do
  docker exec "$name" pg_isready -h 127.0.0.1 -U postgres -d nihongo_bjt -q && break
  sleep 0.5
done
docker exec "$name" pg_isready -h 127.0.0.1 -U postgres -d nihongo_bjt -q

port="$(docker port "$name" 5432/tcp | head -1 | sed 's/.*://')"
export TEST_DATABASE_URL="postgresql://postgres:postgres@127.0.0.1:$port/nihongo_bjt"
bash "$REPO_ROOT/scripts/quality/provision-test-schema.sh" "$TEST_DATABASE_URL"
"$@"
