// Deploy gate must see a CI run that has just succeeded.
// GitHub's `status=` filter on the workflow-runs list is served from an index
// that can lag a finished run by many minutes, so a gate that relies on it
// refuses to deploy a commit whose CI has already passed.
import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { REPO_ROOT } from "./fixture";

const SHA = "b".repeat(40);

type Run = { head_sha: string; event: string; head_branch: string; status: string; conclusion: string | null };

function run(overrides: Partial<Run> = {}): Run {
  return { head_sha: SHA, event: "push", head_branch: "main", status: "completed", conclusion: "success", ...overrides };
}

// A stub `gh api` that behaves like GitHub with a lagging status index: a request
// filtered by `status=` sees no runs yet; an unfiltered one sees `runs`.
function runGate(runs: Run[]) {
  const dir = mkdtempSync(path.join(os.tmpdir(), "gh-lag-stub-"));
  try {
    writeFileSync(path.join(dir, "runs.json"), JSON.stringify({ total_count: runs.length, workflow_runs: runs }));
    writeFileSync(path.join(dir, "lagging.json"), JSON.stringify({ total_count: 0, workflow_runs: [] }));
    writeFileSync(
      path.join(dir, "gh"),
      [
        "#!/usr/bin/env bash",
        "set -euo pipefail",
        'filter=""; url=""; prev=""',
        'for a in "$@"; do',
        '  if [ "$prev" = "--jq" ]; then filter="$a"; fi',
        '  case "$a" in repos/*) url="$a" ;; esac',
        '  prev="$a"',
        "done",
        `body="${dir}/runs.json"`,
        `case "$url" in *status=*) body="${dir}/lagging.json" ;; esac`,
        'if [ -n "$filter" ]; then jq -r "$filter" "$body"; else cat "$body"; fi',
        ""
      ].join("\n")
    );
    chmodSync(path.join(dir, "gh"), 0o755);
    const r = spawnSync("bash", [path.join(REPO_ROOT, "scripts/quality/verify-ci-passed.sh"), SHA], {
      encoding: "utf8",
      env: { ...process.env, PATH: `${dir}:${process.env.PATH}`, GITHUB_REPOSITORY: "o/r" }
    });
    return r.status;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("Deploy gate reads a CI run that just finished", () => {
  it("deploys when CI succeeded even though the status-filtered index still lags", () => {
    expect(runGate([run()])).toBe(0);
  });

  it("still refuses runs that did not succeed for exactly this SHA on a push to main", () => {
    expect(runGate([])).toBe(1);
    expect(runGate([run({ conclusion: "failure" })])).toBe(1);
    expect(runGate([run({ status: "in_progress", conclusion: null })])).toBe(1);
    expect(runGate([run({ head_sha: "c".repeat(40) })])).toBe(1);
    expect(runGate([run({ event: "pull_request" })])).toBe(1);
    expect(runGate([run({ head_branch: "feature" })])).toBe(1);
  });
});
