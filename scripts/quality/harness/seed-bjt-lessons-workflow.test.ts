// SEED-1: releases never seed production, so the BJT lesson curriculum on
// Oracle only changes through a manual workflow. It must default to a dry
// run, back the lesson rows up before writing, and be able to undo.
import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { REPO_ROOT } from "./fixture";

const WORKFLOW = path.join(REPO_ROOT, ".github/workflows/seed-bjt-lessons.yml");
const SCRIPT = path.join(REPO_ROOT, "deploy/oci/seed-bjt-lessons.sh");
const SHA = "0123456789abcdef0123456789abcdef01234567";
const COMPOSE_VARS = {
  OCI_PUBLIC_HOST: "lessons.example.test",
  GOOGLE_OAUTH_CLIENT_ID: "google-client",
  APPLE_OAUTH_CLIENT_IDS: "apple-client",
};
const roots: string[] = [];
afterEach(() => {
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});

function fakeHost(): { base: string; log: string; bin: string } {
  const root = mkdtempSync(path.join(tmpdir(), "seed-bjt-lessons-"));
  roots.push(root);
  const base = path.join(root, "srv");
  mkdirSync(path.join(base, "runtime"), { recursive: true });
  writeFileSync(path.join(base, "runtime/release-sha"), `${SHA}\n`);
  const bin = path.join(root, "bin");
  mkdirSync(bin);
  const log = path.join(root, "docker.log");
  // One record per docker call (ended by RS); arguments joined by US, so
  // multi-line SQL arguments survive intact.
  writeFileSync(
    path.join(bin, "docker"),
    `#!/usr/bin/env bash\n(IFS=$'\\x1f'; printf 'env=%s,%s,%s\\x1f%s\\x1e' "$OCI_PUBLIC_HOST" "$GOOGLE_OAUTH_CLIENT_ID" "$APPLE_OAUTH_CLIENT_IDS" "$*") >> "${log}"\n`
  );
  chmodSync(path.join(bin, "docker"), 0o755);
  return { base, log, bin };
}

function runScript(args: string[], extraEnv: Record<string, string> = COMPOSE_VARS) {
  const host = fakeHost();
  const result = spawnSync("bash", [SCRIPT, ...args], {
    cwd: REPO_ROOT,
    encoding: "utf8",
    timeout: 30_000,
    env: { PATH: `${host.bin}:${process.env.PATH ?? ""}`, OCI_BASE: host.base, ...extraEnv },
  });
  const calls = existsSync(host.log)
    ? readFileSync(host.log, "utf8").split("\x1e").filter(Boolean).map((line) => line.split("\x1f"))
    : [];
  return { result, calls };
}

const isSeed = (call: string[]) => call.includes("seed:bjt-lessons");
const isPsql = (call: string[]) => call.includes("psql");

describe("BJT lesson update workflow for Oracle", () => {
  it("is manual, main-only, serialised with deploys and runs the serving release's script", () => {
    expect(existsSync(WORKFLOW), "seed workflow missing").toBe(true);
    const workflow = readFileSync(WORKFLOW, "utf8");
    const triggers = workflow.slice(workflow.indexOf("\non:"), workflow.indexOf("\npermissions:"));
    expect(triggers).toContain("workflow_dispatch:");
    for (const auto of ["push:", "pull_request", "schedule:", "workflow_run:"]) {
      expect(triggers.includes(auto), `the lesson update must not run on ${auto}`).toBe(false);
    }
    expect(workflow).toMatch(/default: dry-run/);
    expect(workflow).toContain("if: github.ref == 'refs/heads/main'");
    expect(workflow).toContain("group: oracle-production");
    expect(workflow).toContain("cancel-in-progress: false");
    expect(workflow).toContain("environment: oracle-production");
    expect(workflow).toContain("runs-on: [self-hosted, Linux, ARM64, kotobawork-oci]");
    expect(workflow).toContain('bash "/srv/kotobawork/releases/$sha/deploy/oci/seed-bjt-lessons.sh" "$MODE" "$BACKUP_ID"');
    const runBlock = workflow.slice(workflow.indexOf("run: |"));
    expect(runBlock, "inputs must reach the shell through env, not inline").not.toMatch(/\$\{\{/);
    for (const name of Object.keys(COMPOSE_VARS)) {
      expect(workflow, `the step must pass ${name} like deploy-oci.yml`).toContain(`${name}: \${{ vars.${name} }}`);
    }
  });

  it("dry-run only validates content in the release image and never touches the database", () => {
    const { result, calls } = runScript(["dry-run"]);
    expect(result.status, result.stderr).toBe(0);
    expect(calls.filter(isPsql)).toEqual([]);
    const seeds = calls.filter(isSeed);
    expect(seeds).toHaveLength(1);
    expect(seeds[0]).toContain("--dry-run");
    expect(seeds[0]).toContain("migrations");
    expect(seeds[0].join(" ")).toContain(`releases/${SHA}/deploy/oci/docker-compose.oci.yml`);
    expect(seeds[0][0], "compose must receive the variables docker-compose.oci.yml requires").toBe(
      "env=lessons.example.test,google-client,apple-client"
    );
  });

  it("apply backs up lessons and their versions before writing, then seeds", () => {
    const { result, calls } = runScript(["apply"]);
    expect(result.status, result.stderr).toBe(0);
    const backupAt = calls.findIndex((call) => isPsql(call) && call.join(" ").includes("CREATE TABLE ops_backup.bjt_lesson_"));
    const seedAt = calls.findIndex(isSeed);
    expect(backupAt, "apply must back up curriculum.bjt_lesson").toBeGreaterThanOrEqual(0);
    expect(seedAt, "the seed must run after the backup").toBeGreaterThan(backupAt);
    const backupSql = calls[backupAt].join(" ");
    expect(backupSql).toContain("AS TABLE curriculum.bjt_lesson");
    expect(backupSql).toContain("FROM content.content_version WHERE entity_type = 'bjt_lesson'");
    expect(calls[seedAt]).not.toContain("--dry-run");
    expect(result.stdout).toMatch(/Backup id: \d{14} /);
  });

  it("undo restores the named backup and refuses a malformed id", () => {
    const bad = runScript(["undo", "1; DROP TABLE x"]);
    expect(bad.result.status).toBe(2);
    expect(bad.calls).toEqual([]);

    const { result, calls } = runScript(["undo", "20261218010203"]);
    expect(result.status, result.stderr).toBe(0);
    expect(calls.filter(isSeed)).toEqual([]);
    const restore = calls.find((call) => isPsql(call) && call.join(" ").includes("UPDATE curriculum.bjt_lesson"));
    expect(restore, "undo must update lessons from the backup").toBeDefined();
    const sql = restore!.join(" ");
    expect(sql).toContain("'bjt_lesson_20261218010203'");
    expect(sql).toContain("column_name <> 'id'");
    const parkAt = sql.indexOf("slug = 'undo-' || l.id");
    expect(parkAt, "undo must park rows so unique slug and order never collide").toBeGreaterThanOrEqual(0);
    expect(parkAt).toBeLessThan(sql.indexOf("EXECUTE format"));
    expect(sql).toContain("INSERT INTO content.content_version SELECT * FROM ops_backup.bjt_lesson_versions_20261218010203");
  });

  it("stops before any docker call when a compose variable is missing", () => {
    const { result, calls } = runScript(["apply"], { GOOGLE_OAUTH_CLIENT_ID: "g", APPLE_OAUTH_CLIENT_IDS: "a" });
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain("OCI_PUBLIC_HOST is required");
    expect(calls).toEqual([]);
  });

  it("rejects an unknown mode before doing anything", () => {
    const { result, calls } = runScript(["seed-everything"]);
    expect(result.status).toBe(2);
    expect(calls).toEqual([]);
  });
});
