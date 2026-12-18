// SEARCH-181: content fixes reach PostgreSQL on Oracle, but Meilisearch keeps
// the old documents until a full rebuild runs. The rebuild must be possible
// from a manual workflow, serialised with deploys, using the reconcile-and-
// verify command the repo already has, in a container of its own.
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { REPO_ROOT } from "./fixture";

const WORKFLOW = path.join(REPO_ROOT, ".github/workflows/search-reindex.yml");
const SCRIPT = path.join(REPO_ROOT, "deploy/oci/search-reindex.sh");
const DOCKERFILE = path.join(REPO_ROOT, "apps/api-go/Dockerfile");
const SHA = "0123456789abcdef0123456789abcdef01234567";
const COMPOSE_VARS = {
  OCI_PUBLIC_HOST: "search.example.test",
  GOOGLE_OAUTH_CLIENT_ID: "google-client",
  APPLE_OAUTH_CLIENT_IDS: "apple-client",
};
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

// A fake host whose docker logs each call with whether the deploy lock is held
// at that moment (probed with a real non-blocking flock), answers the
// projection count with FAKE_COUNT and fails the rebuild with FAKE_REBUILD_EXIT.
function runScript(extraEnv: Record<string, string> = {}, vars: Record<string, string> = COMPOSE_VARS) {
  const root = mkdtempSync(path.join(tmpdir(), "search-reindex-"));
  roots.push(root);
  const base = path.join(root, "srv");
  mkdirSync(path.join(base, "runtime"), { recursive: true });
  writeFileSync(path.join(base, "runtime/release-sha"), `${SHA}\n`);
  const bin = path.join(root, "bin");
  mkdirSync(bin);
  const log = path.join(root, "docker.log");
  writeFileSync(
    path.join(bin, "docker"),
    [
      "#!/usr/bin/env bash",
      `if flock -n "${base}/runtime/deploy.lock" true; then held=no; else held=yes; fi`,
      `(IFS=$'\\x1f'; printf 'held=%s\\x1fenv=%s,%s,%s\\x1f%s\\x1e' "$held" "$OCI_PUBLIC_HOST" "$GOOGLE_OAUTH_CLIENT_ID" "$APPLE_OAUTH_CLIENT_IDS" "$*") >> "${log}"`,
      'case "$*" in',
      '  *v_content_search_documents*) echo "${FAKE_COUNT:-556706}" ;;',
      '  "image inspect"*) exit "${FAKE_INSPECT_EXIT:-0}" ;;',
      '  *"--entrypoint /app/search-reindex"*) exit "${FAKE_REBUILD_EXIT:-0}" ;;',
      "esac",
      "",
    ].join("\n")
  );
  chmodSync(path.join(bin, "docker"), 0o755);
  const result = spawnSync("bash", [SCRIPT], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    timeout: 30_000,
    env: { PATH: `${bin}:${process.env.PATH ?? ""}`, OCI_BASE: base, ...vars, ...extraEnv },
  });
  const calls = existsSync(log)
    ? readFileSync(log, "utf8").split("\x1e").filter(Boolean).map((line) => line.split("\x1f"))
    : [];
  return { result, calls };
}

const isRebuild = (call: string[]) => call.join(" ").includes("--entrypoint /app/search-reindex");

describe("Search rebuild workflow for Oracle", () => {
  it("is manual, main-only and serialised with deploys", () => {
    expect(existsSync(WORKFLOW), "search reindex workflow missing").toBe(true);
    const workflow = readFileSync(WORKFLOW, "utf8");
    const onAt = workflow.search(/^on:/m);
    const jobsAt = workflow.search(/^jobs:/m);
    expect(onAt).toBeGreaterThanOrEqual(0);
    // The on: block runs until the next top-level key, wherever it sits.
    const afterOn = workflow.slice(onAt).split("\n");
    const end = afterOn.findIndex((line, i) => i > 0 && /^\S/.test(line));
    const triggers = afterOn.slice(0, end < 0 ? undefined : end).join("\n");
    expect(triggers).toContain("workflow_dispatch");
    expect(triggers).not.toMatch(/\b(schedule|push|pull_request|workflow_run)\b/);
    expect(workflow).toMatch(/concurrency:\n\s+group: oracle-production\n\s+cancel-in-progress: false/);
    expect(workflow).toContain("contents: read");
    const jobs = workflow.slice(jobsAt);
    expect(jobs.match(/^ {2}\S[^\n]*:\s*$/gm), "exactly one job").toHaveLength(1);
    expect(jobs).toContain("if: github.ref == 'refs/heads/main'");
    expect(jobs).toContain("runs-on: [self-hosted, Linux, ARM64, kotobawork-oci]");
    expect(jobs).toContain("environment: oracle-production");
    expect(jobs).toContain('bash "/srv/kotobawork/releases/$sha/deploy/oci/search-reindex.sh"');
    expect(workflow.slice(workflow.indexOf("run: |")), "no expressions in the run block").not.toMatch(/\$\{\{/);
    for (const name of Object.keys(COMPOSE_VARS)) {
      expect(workflow, `the step must pass ${name} like deploy-oci.yml`).toContain(`${name}: \${{ vars.${name} }}`);
    }
  });

  it("rebuilds in a one-off api container while holding the deploy lock", () => {
    const { result, calls } = runScript();
    expect(result.status, result.stderr).toBe(0);
    const rebuilds = calls.filter(isRebuild);
    expect(rebuilds).toHaveLength(1);
    const [held, env, ...args] = rebuilds[0];
    expect(held, "the rebuild must run while the deploy lock is held").toBe("held=yes");
    expect(env).toBe("env=search.example.test,google-client,apple-client");
    const command = args.join(" ");
    expect(command).toContain(`releases/${SHA}/deploy/oci/docker-compose.oci.yml`);
    // The image's ENTRYPOINT is ./api-server: the binary must replace it, and
    // nothing may follow the service name (it would become api-server args).
    expect(command).toMatch(/ run --rm --no-deps -T .*--entrypoint \/app\/search-reindex .*\bapi$/);
    const inspectAt = calls.findIndex((call) => call.join(" ").includes(`image inspect kotobawork-oci-api:${SHA}`));
    expect(inspectAt, "the release image must be checked before the rebuild").toBeGreaterThanOrEqual(0);
    expect(inspectAt).toBeLessThan(calls.findIndex(isRebuild));
    expect(command, "never inside the live api-server container").not.toContain("exec oci-api-1");
  });

  it("refuses to rebuild from an empty projection", () => {
    const { result, calls } = runScript({ FAKE_COUNT: "0" });
    expect(result.status).toBe(4);
    expect(calls.filter(isRebuild)).toEqual([]);
  });

  it("stops when the release image is missing instead of building it", () => {
    const { result, calls } = runScript({ FAKE_INSPECT_EXIT: "1" });
    expect(result.status).toBe(5);
    expect(calls.filter(isRebuild)).toEqual([]);
  });

  it("fails when the rebuild fails", () => {
    const { result, calls } = runScript({ FAKE_REBUILD_EXIT: "7" });
    expect(calls.filter(isRebuild)).toHaveLength(1);
    expect(result.status).toBe(7);
  });

  it("stops before any docker call when a compose variable is missing", () => {
    const { result, calls } = runScript({}, { GOOGLE_OAUTH_CLIENT_ID: "g", APPLE_OAUTH_CLIENT_IDS: "a" });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("OCI_PUBLIC_HOST is required");
    expect(calls).toEqual([]);
  });

  it("ships the search-reindex binary in the API image", () => {
    const source = readFileSync(DOCKERFILE, "utf8");
    const [builder, runtime] = source.split(/^FROM alpine/m);
    expect(builder).toMatch(/-o search-reindex \.\/cmd\/search-reindex\b/);
    expect(runtime).toMatch(/^COPY --from=builder \/build\/search-reindex \.$/m);
  });
});
