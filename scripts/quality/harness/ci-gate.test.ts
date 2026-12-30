// CI-648: a suite gate that CI already runs (suite_go -> job go-checks) can be
// satisfied by machine-recorded `ci_gate` evidence: the harness itself asks
// GitHub (`gh api`) for the run/job, binds it to a commit whose task files equal
// the task fingerprint, and the lifecycle check re-fetches it. Everything except
// "the declared job succeeded on this repo's CI workflow for exactly these
// files" fails closed. `gh` is a stub on PATH (as in deploy-gate-lag.test.ts).
import { createHash } from "node:crypto";
import { chmodSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ghApi } from "./lib/ci-gate.mjs";
import { CALC_GO, CALC_TEST_GO, addGoTest, makeFixture, type Fixture } from "./fixture";

const REPO = "Thanh-D-Nguyen/nihongo-bjt";
const WORKFLOW = ".github/workflows/ci.yml";
const CALC = "apps/api-go/internal/calc/calc.go";
const CALC_TEST = "apps/api-go/internal/calc/calc_test.go";
const DISCOUNT_TEST = `func TestDiscount(t *testing.T) {
	if got := Discount(200); got != 180 {
		t.Fatalf("discount: got %d want 180", got)
	}
}`;
const DISCOUNT_IMPL = "func Discount(total int) int { if total >= 100 { return total * 9 / 10 }; return total }";

type Json = Record<string, unknown>;
// The GitHub facts a ci_gate record carries (run_status/run_conclusion are informational, not digested).
const OBSERVED = ["run_id", "run_attempt", "workflow_path", "repository", "head_repository", "event", "head_sha", "pr_base_sha", "run_url", "job_name", "job_found", "job_id", "job_head_sha", "job_status", "job_conclusion", "job_completed_at", "job_url"];
const redigest = (e: Json) => {
  const stable = Object.fromEntries(Object.keys(e).filter((k) => OBSERVED.includes(k)).sort().map((k) => [k, e[k]]));
  e.observation_sha256 = createHash("sha256").update(JSON.stringify(stable)).digest("hex");
};

let fx: Fixture | undefined;
let stubDir: string | undefined;
afterEach(() => {
  vi.unstubAllEnvs();
  fx?.cleanup();
  fx = undefined;
  if (stubDir) rmSync(stubDir, { recursive: true, force: true });
  stubDir = undefined;
});

/** Fake GitHub: endpoint path (query stripped) -> JSON body; unknown endpoints are HTTP 404. */
function stubGh(map: Record<string, Json>) {
  stubDir ??= mkdtempSync(path.join(os.tmpdir(), "gh-ci-gate-stub-"));
  writeFileSync(path.join(stubDir, "map.json"), JSON.stringify(map));
  writeFileSync(
    path.join(stubDir, "gh"),
    [
      "#!/usr/bin/env node",
      'const fs = require("node:fs");',
      "const args = process.argv.slice(2);",
      'if (args[0] !== "api") { process.stderr.write("stub gh: only api\\n"); process.exit(2); }',
      'const endpoint = (args.find((a) => a.startsWith("repos/")) ?? "").split("?")[0];',
      `const map = JSON.parse(fs.readFileSync(${JSON.stringify(path.join(stubDir, "map.json"))}, "utf8"));`,
      'if (!(endpoint in map)) { process.stderr.write(`gh: Not Found (HTTP 404) ${endpoint}\\n`); process.exit(1); }',
      "process.stdout.write(JSON.stringify(map[endpoint]));",
      ""
    ].join("\n")
  );
  chmodSync(path.join(stubDir, "gh"), 0o755);
  writeFileSync(path.join(stubDir, "curl"), "#!/bin/sh\nexit 7\n", { mode: 0o755 });
  return { PATH: `${stubDir}:${process.env.PATH}` };
}

function ciRun(id: number, sha: string, over: { run?: Json; job?: Json; jobs?: Json[] } = {}) {
  const run = { id, run_attempt: 1, path: WORKFLOW, head_sha: sha, event: "push", status: "completed", conclusion: "failure", html_url: `https://github.com/${REPO}/actions/runs/${id}`, repository: { full_name: REPO }, head_repository: { full_name: REPO }, ...over.run };
  const job = { id: id * 10, name: "go-checks", head_sha: sha, run_attempt: 1, status: "completed", conclusion: "success", completed_at: "2026-12-23T00:00:00Z", html_url: `https://github.com/${REPO}/actions/runs/${id}/job/${id * 10}`, ...over.job };
  const jobs = over.jobs ?? [job, { id: id * 10 + 1, name: "lifecycle", head_sha: sha, run_attempt: 1, status: "completed", conclusion: "failure" }];
  const base = `repos/${REPO}/actions/runs/${id}`;
  return { [base]: run, [`${base}/attempts/1`]: run, [`${base}/attempts/1/jobs`]: { total_count: jobs.length, jobs } };
}

/** A DOMAIN_LOGIC task with RED/GREEN done and its code committed: only suite_go is left. */
function goTaskCommitted(id = "FX-1") {
  expect(fx!.run("begin", id, "ci gate").code).toBe(0);
  expect(fx!.run("spec", "--acceptance", "discount").code).toBe(0);
  expect(fx!.run("classify", "DOMAIN_LOGIC", "--kind", "modify").code).toBe(0);
  fx!.write(CALC_TEST, addGoTest(CALC_TEST_GO, DISCOUNT_TEST));
  expect(fx!.run("red", "--go", "./internal/calc:TestDiscount", "--expect", "discount: got 200 want 180").code).toBe(0);
  fx!.write(CALC, CALC_GO.replace("func Discount(total int) int { return total }", DISCOUNT_IMPL));
  expect(fx!.run("green").code).toBe(0);
  return fx!.commit(`${id} code`);
}

/** Cheaper: a classified task whose change is committed (no RED needed to probe the recorder). */
function changeCommitted(extra: (f: Fixture) => void = () => {}) {
  expect(fx!.run("begin", "FX-1", "ci gate probe").code).toBe(0);
  expect(fx!.run("spec", "--acceptance", "probe").code).toBe(0);
  expect(fx!.run("classify", "DOMAIN_LOGIC,CI_QUALITY_SYSTEM", "--kind", "modify").code).toBe(0);
  fx!.write(CALC, CALC_GO.replace("func Discount(total int) int { return total }", DISCOUNT_IMPL));
  extra(fx!);
  return fx!.commit("probe code");
}

const ciEvidence = (id = "FX-1") => fx!.task(id).evidence.filter((e: Json) => e.kind === "ci_gate");

describe("CI-648 ci_gate evidence", () => {
  it("CI648-C1 success of go-checks at the certified commit satisfies suite_go, closes, checks and replays", () => {
    fx = makeFixture();
    const sha = goTaskCommitted();
    const env = stubGh(ciRun(101, sha));
    const rec = fx.runWith(env, "evidence", "ci", "--run", "101", "--gate", "suite_go");
    expect(rec.code, `CI648-C1 record ${rec.out}`).toBe(0);
    const [e] = ciEvidence();
    expect(e).toMatchObject({ gate: "suite_go", run_id: 101, head_sha: sha, job_name: "go-checks", job_conclusion: "success", repository: REPO });
    expect(fx.runWith(env, "status").out).toMatch(/suite_go\s+PASS/u);
    const close = fx.runWith(env, "close");
    expect(close.code, close.out).toBe(0);
    expect(fx.task("FX-1").closed.status).toBe("VERIFIED");
    fx.commit("FX-1 closed");
    const check = fx.runWith(env, "check", "--base", fx.base, "--head", "HEAD");
    expect(check.code, check.out).toBe(0);
    const replay = fx.runWith(env, "replay", "--base", fx.base, "--head", "HEAD");
    expect(replay.code, replay.out).toBe(0);
  });

  it("CI648-C2 failed, mismatched, foreign, fork, other-workflow, other-event and missing-job runs are rejected", () => {
    fx = makeFixture();
    const sha = changeCommitted();
    const cases: [string, Record<string, Json>, RegExp][] = [
      ["job failure", ciRun(201, sha, { job: { conclusion: "failure" } }), /go-checks.*failure/u],
      ["job still running", ciRun(202, sha, { job: { status: "in_progress", conclusion: null } }), /go-checks.*in_progress/u],
      ["SHA of other content", ciRun(203, fx.base), /does not contain the task's files/u],
      ["SHA not in history", ciRun(204, "f".repeat(40)), /not in local history/u],
      ["foreign repository", ciRun(205, sha, { run: { repository: { full_name: "evil/nihongo-bjt" } } }), /belongs to evil\/nihongo-bjt/u],
      ["fork head", ciRun(206, sha, { run: { head_repository: { full_name: "evil/nihongo-bjt" } } }), /head repository evil\/nihongo-bjt/u],
      ["other workflow", ciRun(207, sha, { run: { path: ".github/workflows/other.yml" } }), /workflow \.github\/workflows\/other\.yml/u],
      ["other event", ciRun(208, sha, { run: { event: "workflow_dispatch" } }), /event workflow_dispatch/u],
      ["no such job", ciRun(209, sha, { jobs: [] }), /no single job go-checks/u],
      ["job of another SHA", ciRun(210, sha, { job: { head_sha: fx.base } }), /job head/u]
    ];
    for (const [name, map, reason] of cases) {
      const r = fx.runWith(stubGh(map), "evidence", "ci", "--run", String(Object.values(map)[0].id), "--gate", "suite_go");
      expect(r.out, `CI648-C2 ${name}`).toMatch(reason);
      expect(r.code, `CI648-C2 ${name} exit`).not.toBe(0);
    }
    const harness = fx.runWith(stubGh(ciRun(211, sha)), "evidence", "ci", "--run", "211", "--gate", "suite_harness");
    expect(harness.out, "CI648-C2 gate without ci_job").toMatch(/cannot be satisfied by CI evidence/u);
    const missing = fx.runWith(stubGh({}), "evidence", "ci", "--run", "212", "--gate", "suite_go");
    expect(missing.code, `CI648-C2 unreachable run ${missing.out}`).toBe(2);
    expect(ciEvidence(), "CI648-C2 nothing recorded").toEqual([]);
  });

  it("CI648-C3 hand-edited or forged ci_gate evidence fails the lifecycle check, and an unreachable GitHub fails closed", () => {
    fx = makeFixture();
    const sha = goTaskCommitted();
    const runs = { ...ciRun(301, sha), ...ciRun(302, sha, { job: { conclusion: "failure" } }) };
    const env = stubGh(runs);
    const rec = fx.runWith(env, "evidence", "ci", "--run", "301", "--gate", "suite_go");
    expect(rec.code, `CI648-C3 record ${rec.out}`).toBe(0);
    expect(fx.runWith(env, "close").code).toBe(0);
    const closedHead = fx.commit("FX-1 closed");
    expect(fx.runWith(env, "check", "--base", fx.base, "--head", "HEAD").code).toBe(0);

    // A careful forger also recomputes the record's own digest (the algorithm is
    // public), so only the live GitHub re-fetch can catch those edits.
    const tamper = (label: string, reason: RegExp, edit: (e: Json) => void) => {
      fx!.git("reset", "-q", "--hard", closedHead);
      const t = fx!.task("FX-1");
      edit(t.evidence.find((e: Json) => e.kind === "ci_gate"));
      fx!.saveTask("FX-1", t);
      fx!.commit(`tamper ${label}`);
      const r = fx!.runWith(env, "check", "--base", fx!.base, "--head", "HEAD");
      expect(r.code, `CI648-C3 ${label} accepted:\n${r.out}`).not.toBe(0);
      expect(r.out, `CI648-C3 ${label}`).toMatch(reason);
    };
    tamper("edits one field", /observation digest does not match/u, (e) => { e.repository = "evil/x"; });
    tamper("points at a failed run", /does not match GitHub[\s\S]*not completed\/success/u, (e) => { e.run_id = 302; e.job_id = 3020; redigest(e); });
    tamper("points at a run that does not exist", /cannot be re-verified against GitHub/u, (e) => { e.run_id = 999; redigest(e); });
    tamper("rebinds to another commit", /does not match GitHub for run 301 \(head_sha/u, (e) => { e.head_sha = fx!.base; e.commit = fx!.base; e.job_head_sha = fx!.base; redigest(e); });
    tamper("moves to another gate", /gate suite_go: MISSING/u, (e) => { e.gate = "suite_frontend"; });

    fx.git("reset", "-q", "--hard", closedHead);
    const offline = fx.runWith(stubGh({}), "check", "--base", fx.base, "--head", "HEAD");
    expect(offline.code, `CI648-C3 offline check accepted:\n${offline.out}`).not.toBe(0);
    expect(offline.out).toMatch(/cannot be re-verified/u);
  });

  it("CI648-C4 a task that owns the CI workflow cannot certify itself with that workflow", () => {
    fx = makeFixture();
    const sha = changeCommitted((f) => f.write(WORKFLOW, `${f.read(WORKFLOW)}\n# touched\n`));
    const r = fx.runWith(stubGh(ciRun(401, sha)), "evidence", "ci", "--run", "401", "--gate", "suite_go");
    expect(r.out, "CI648-C4 owned workflow").toMatch(/owns \.github\/workflows\/ci\.yml/u);
    expect(r.code).not.toBe(0);
    expect(ciEvidence()).toEqual([]);
  });

  it("CI648-C5 malformed evidence sequences and offline forgeries fail close and check", () => {
    fx = makeFixture();
    const sha = goTaskCommitted();
    const env = stubGh(ciRun(501, sha));
    const rec = fx.runWith(env, "evidence", "ci", "--run", "501");
    expect(rec.code, `CI648-C5 record ${rec.out}`).toBe(0);
    const open = fx.task("FX-1");
    expect(fx.runWith(env, "close").code).toBe(0);
    const closed = fx.task("FX-1");
    const offline = stubGh({});
    for (const seq of [undefined, null, "3", 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1, open.evidence[0].seq, open.evidence.at(-1).seq]) {
      for (const [original, args] of [[open, ["close", "--task", "FX-1"]], [closed, ["check", "--base", fx.base]]] as const) {
        const task = structuredClone(original);
        const record = task.evidence.at(-1);
        Object.assign(record, { seq, head_sha: "f".repeat(40), job_head_sha: "f".repeat(40), commit: "f".repeat(40) });
        redigest(record);
        fx.saveTask("FX-1", task);
        const result = fx.runWith(offline, ...args);
        const label = `CI648-C5 ${args[0]} seq=${seq} ${result.out}`;
        expect(result.code, label).toBe(1);
        expect(result.out, label).toMatch(seq === open.evidence.at(-1).seq ? /cannot be re-verified/u : /evidence sequence/u);
      }
    }
  });

  it("CI648-C6 successful jobs require the trusted workflow and verification scripts even outside task ownership", () => {
    fx = makeFixture();
    const sha = changeCommitted();
    for (const file of [WORKFLOW, "scripts/quality/verify-go.sh", "scripts/quality/provision-test-schema.sh"]) {
      fx.write(file, fx.read(file) + "\n# different contract\n");
      const other = fx.commit("unrelated task changes CI");
      fx.git("restore", "--source", sha, "--", file);
      const r = fx.runWith(stubGh(ciRun(601, other)), "evidence", "ci", "--run", "601");
      expect(r.out, `CI648-C6 ${file} ${r.out}`).toContain(`untrusted CI content: ${file}`);
      expect(r.code).toBe(1);
      fx.commit("restore trusted CI");
    }
    expect(ciEvidence()).toEqual([]);
    const pr = (base: string) => ciRun(602, sha, { run: { event: "pull_request", pull_requests: [{ head: { sha }, base: { sha: base } }] } });
    const record = (base: string) => fx!.runWith(stubGh(pr(base)), "evidence", "ci", "--run", "602");
    expect(record(fx.git("rev-parse", "HEAD")).out).toMatch(/PR base/u);
    expect(record(fx.base).code).toBe(0);
  });

  it("CI648-C7 incomplete jobs pages cannot establish uniqueness", () => {
    fx = makeFixture();
    const sha = changeCommitted();
    const map = ciRun(701, sha);
    const endpoint = `repos/${REPO}/actions/runs/701/attempts/1/jobs`;
    const first = map[endpoint] as Json;
    first.total_count = 101;
    const r = fx.runWith(stubGh(map), "evidence", "ci", "--run", "701");
    expect(r.out, `CI648-C7 ${r.out}`).toMatch(/incomplete jobs/u);
    expect(r.code).toBe(2);
    expect(ciEvidence()).toEqual([]);
  });
});

describe("CI648 public API", () => {
  const endpoint = `repos/${REPO}/actions/runs/42/attempts/1/jobs?per_page=100`;

  function setup(script: string, map: Record<string, Json> = {}) {
    vi.stubEnv("PATH", stubGh(map).PATH);
    writeFileSync(path.join(stubDir!, "curl"), "#!/bin/sh\n" + script);
  }

  it("reads public JSON after gh fails", () => {
    setup(`[ "$1" = -q ] || exit 1
echo "$@" | grep -F 'Accept: application/vnd.github+json' >/dev/null || exit 1
echo "$@" | grep -F 'https://api.github.com/${endpoint}' >/dev/null || exit 1
printf '{"jobs":[]}\\n200'`);
    expect(ghApi(endpoint)).toEqual({ jobs: [] });
  });

  it("reports TOOL_FAILURE for HTTP, transport and JSON failures", () => {
    for (const script of ["exit 7", "echo '{}'; echo 302", "echo '{}'; echo 403", "echo bad; echo 200"]) {
      setup(script);
      expect(() => ghApi(endpoint)).toThrow(expect.objectContaining({ code: 2 }));
    }
  });

  it("rejects injected endpoints before gh", () => {
    for (const bad of ["https://example.org", "//example.org", "repos/../x", "repos/%2e%2e/x", "repos/\\host", "--hostname"]) {
      setup("exit 1", { [bad]: {} });
      expect(() => ghApi(bad)).toThrow(expect.objectContaining({ code: 2 }));
    }
  });

  it("skips public lookup when gh succeeds", () => {
    setup('touch "$0.called"', { [endpoint.split("?")[0]]: { id: 42 } });
    expect(ghApi(endpoint)).toEqual({ id: 42 });
    expect(existsSync(path.join(stubDir!, "curl.called"))).toBe(false);
  });
});
