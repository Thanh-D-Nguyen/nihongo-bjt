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
#     the database is dropped on exit, including on failure and INT/TERM/HUP.
#     The admin URL must be exactly postgres[ql]://[user[:password]@]host[:port][/db]
#     with host 127.0.0.1 or localhost: no query (?host=, ?service=, ?options=),
#     fragment, multi-host or other userinfo. Clients get it through PG* env
#     (never argv), hostile PG* variables are cleared, and only a database this
#     run created (nihongo_test_<pid>_<epoch>_<random>) is ever dropped.
# CI does not use this script (verify-go.sh gets TEST_DATABASE_URL from services).
# Usage: scripts/quality/with-test-db.sh scripts/quality/verify-go.sh
set -euo pipefail

[ "$#" -gt 0 ] || { echo "usage: with-test-db.sh <command> [args...]" >&2; exit 2; }
REPO_ROOT="$(cd "$(dirname "$0")/../.." && pwd)"

mode="${WITH_TEST_DB_MODE:-}"
case "$mode" in
  docker | local) ;;
  "") if command -v docker >/dev/null 2>&1 && docker info >/dev/null 2>&1; then mode=docker; else mode=local; fi ;;
  *) echo "with-test-db: WITH_TEST_DB_MODE must be docker or local (got '$mode')" >&2; exit 2 ;;
esac

# The command runs as a background child (stdin kept) so INT/TERM/HUP reach the
# traps at once; the EXIT trap stops it before removing what it was using.
child_pid=""
run_child() {
  local status=0
  # Without a controlling input terminal, isolate the command group so even
  # grandchildren can be signalled when the host restricts process listing.
  if ! [ -t 0 ]; then set -m; fi
  "$@" <&0 &
  child_pid=$!
  set +m
  wait "$child_pid" || status=$?
  child_pid=""
  return "$status"
}
descendants() {
  local pid
  for pid in $(pgrep -P "$1" 2>/dev/null); do
    echo "$pid"
    descendants "$pid"
  done
}
stop_child() {
  local status=0 tree pid alive=""
  if [ -n "$child_pid" ] && kill -0 "$child_pid" 2>/dev/null; then
    # The whole tree (e.g. bash -> pnpm -> prisma), so nothing outlives the database it uses.
    tree="$(descendants "$child_pid" | tr '\n' ' ')"
    if kill -0 -- "-$child_pid" 2>/dev/null; then tree="-$child_pid $tree"; else tree="$child_pid $tree"; fi
    for pid in $tree; do kill -TERM -- "$pid" 2>/dev/null || echo "with-test-db: process $pid had already exited" >&2; done
    for _ in $(seq 1 20); do
      alive=""
      for pid in $tree; do if kill -0 -- "$pid" 2>/dev/null; then alive="$alive $pid"; fi; done
      [ -n "$alive" ] || break
      sleep 0.25
    done
    if [ -n "$alive" ]; then
      echo "with-test-db: forcing still-running process(es)$alive" >&2
      for pid in $alive; do kill -KILL -- "$pid" 2>/dev/null || echo "with-test-db: process $pid exited meanwhile" >&2; done
    fi
    # Reap only after the bounded grace period and any required escalation.
    wait "$child_pid" 2>/dev/null || status=$?
    echo "with-test-db: interrupted command stopped (status $status)" >&2
  fi
  child_pid=""
}
exit_on_signal() {
  trap 'exit 129' HUP
  trap 'exit 130' INT
  trap 'exit 143' TERM
}
exit_on_signal

if [ "$mode" = local ]; then
  admin_url="${WITH_TEST_DB_ADMIN_URL:-postgresql://${USER:-$(id -un)}@127.0.0.1:5432/postgres}"
  # Groups: 3 user, 5 percent-encoded password, 7 host, 9 port, 11 database.
  url_re='^postgres(ql)?://(([A-Za-z0-9._-]+)(:(([A-Za-z0-9._~-]|%[0-9A-Fa-f]{2})*))?@)?(127\.0\.0\.1|localhost)(:([0-9]{1,5}))?(/([A-Za-z0-9_]+))?$'
  if ! [[ "$admin_url" =~ $url_re ]]; then
    echo "with-test-db: local mode only targets 127.0.0.1/localhost; WITH_TEST_DB_ADMIN_URL must be postgres[ql]://[user[:password]@](127.0.0.1|localhost)[:port][/db] without query, fragment or extra hosts" >&2
    exit 2
  fi
  pg_user="${BASH_REMATCH[3]:-${USER:-$(id -un)}}"
  pg_pass_enc="${BASH_REMATCH[5]}"
  pg_host="${BASH_REMATCH[7]}"
  pg_port="${BASH_REMATCH[9]:-5432}"
  admin_db="${BASH_REMATCH[11]:-postgres}"
  user_re='^[A-Za-z0-9._-]+$'
  if ! [[ "$pg_user" =~ $user_re ]] || [ "$((10#$pg_port))" -lt 1 ] || [ "$((10#$pg_port))" -gt 65535 ]; then
    echo "with-test-db: invalid user or port in WITH_TEST_DB_ADMIN_URL" >&2
    exit 2
  fi

  # libpq lets these override or redirect the connection; never inherit them.
  unset PGHOSTADDR PGSERVICE PGSERVICEFILE PGSYSCONFDIR PGOPTIONS PGDATABASE PGPASSWORD
  export PGHOST="$pg_host" PGPORT="$pg_port" PGUSER="$pg_user"
  if [ -n "$pg_pass_enc" ]; then
    PGPASSWORD="$(printf '%b' "${pg_pass_enc//\%/\\x}")"
    export PGPASSWORD
  fi
  admin_sql() { PGDATABASE="$admin_db" psql --no-psqlrc -v ON_ERROR_STOP=1 -qAt -c "$1" >/dev/null; }

  db="nihongo_test_$$_$(date +%s)_${RANDOM}"
  db_re='^nihongo_test_[0-9]+_[0-9]+_[0-9]+$'
  [[ "$db" =~ $db_re ]] || { echo "with-test-db: generated an unexpected database name" >&2; exit 2; }
  tmp_root="${TMPDIR:-/tmp}"
  redis_prefix="${tmp_root%/}/with-test-db-redis"
  created=0 cleaned=0 redis_pid="" redis_dir=""
  stop_redis() {
    [ -n "$redis_pid" ] || return 0
    local status=0
    if kill -TERM "$redis_pid" 2>/dev/null; then
      for _ in $(seq 1 20); do
        kill -0 "$redis_pid" 2>/dev/null || break
        sleep 0.1
      done
      if kill -0 "$redis_pid" 2>/dev/null; then
        kill -KILL "$redis_pid" 2>/dev/null || echo "with-test-db: redis $redis_pid exited meanwhile" >&2
      fi
    fi
    wait "$redis_pid" 2>/dev/null || status=$?
    echo "with-test-db: private redis $redis_pid stopped (status $status)" >&2
    redis_pid=""
  }
  cleanup() {
    [ "$cleaned" = 0 ] || return 0
    cleaned=1
    stop_child
    stop_redis
    case "$redis_dir" in
      "") ;;
      "$redis_prefix".*) if [ -d "$redis_dir" ]; then rm -rf -- "$redis_dir"; fi ;;
      *) echo "with-test-db: refusing to remove unexpected directory $redis_dir" >&2 ;;
    esac
    # Only the database this run created, re-checked against the generated pattern.
    if [ "$created" = 1 ] && [[ "$db" =~ $db_re ]]; then
      admin_sql "DROP DATABASE IF EXISTS \"$db\" WITH (FORCE)" || echo "with-test-db: could not drop $db; drop it by hand" >&2
    fi
  }
  trap cleanup EXIT
  PGDATABASE="$admin_db" pg_isready -q || { echo "with-test-db: local PostgreSQL not reachable at $pg_host:$pg_port" >&2; exit 1; }
  # Bash dispatches pending signals immediately after foreground psql returns.
  # Defer exit until its result has established whether we own this database.
  pending=0 create_status=0
  trap 'pending=129' HUP
  trap 'pending=130' INT
  trap 'pending=143' TERM
  if admin_sql "CREATE DATABASE \"$db\""; then created=1; else create_status=$?; fi
  exit_on_signal
  if [ "$pending" -ne 0 ]; then exit "$pending"; fi
  if [ "$create_status" -ne 0 ]; then exit "$create_status"; fi
  TEST_DATABASE_URL="postgresql://${pg_user}${pg_pass_enc:+:$pg_pass_enc}@${pg_host}:${pg_port}/${db}"
  export TEST_DATABASE_URL
  echo "with-test-db: local mode, disposable database $db on $pg_host:$pg_port" >&2

  if [ -z "${TEST_REDIS_URL:-}" ]; then
    redis_dir="$(mktemp -d "$redis_prefix.XXXXXX")"
    chmod 700 "$redis_dir"
    redis_ok=0
    for attempt in 1 2 3 4 5; do
      redis_port="$(node -e 'const s=require("net").createServer().listen(0,"127.0.0.1",()=>{console.log(s.address().port);s.close()})')"
      printf 'bind 127.0.0.1\nport %s\nsave ""\nappendonly no\ndir %s\n' "$redis_port" "$redis_dir" >"$redis_dir/redis.conf"
      redis-server "$redis_dir/redis.conf" >"$redis_dir/redis.log" 2>&1 &
      redis_pid=$!
      # The port may be taken between probe and bind: accept only a server that
      # reports OUR process id, never a foreign Redis that answers on the port.
      for _ in $(seq 1 60); do
        kill -0 "$redis_pid" 2>/dev/null || break
        if [ "$(redis-cli -h 127.0.0.1 -p "$redis_port" info server 2>/dev/null | tr -d '\r' | sed -n 's/^process_id://p')" = "$redis_pid" ]; then
          redis_ok=1
          break
        fi
        sleep 0.5
      done
      [ "$redis_ok" = 0 ] || break
      echo "with-test-db: private redis attempt $attempt on port $redis_port failed" >&2
      stop_redis
    done
    if [ "$redis_ok" != 1 ]; then
      echo "with-test-db: could not start a private redis-server (port race or a foreign Redis answered)" >&2
      exit 1
    fi
    export TEST_REDIS_URL="redis://127.0.0.1:$redis_port"
  fi

  # No argument: the URL (and any password) reaches provisioning through the environment.
  run_child bash "$REPO_ROOT/scripts/quality/provision-test-schema.sh"
  run_child "$@"
  exit
fi

name="nihongo-test-db-$$"
docker run -d --rm --name "$name" -p 127.0.0.1::5432 \
  -e POSTGRES_DB=nihongo_bjt -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres \
  postgres:17 >/dev/null
redis_name="nihongo-test-redis-$$"
cleanup() {
  local container
  stop_child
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
run_child "$@"
