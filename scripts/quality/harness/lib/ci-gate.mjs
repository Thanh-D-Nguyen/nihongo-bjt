// Machine-recorded CI evidence (`ci_gate`, CI-648). A suite gate whose policy
// names a CI job (gates.<id>.ci_job) can be satisfied by that job's success in
// this repository's CI workflow, for a commit whose task files equal the task
// fingerprint. Nothing here is typed by a person: the harness fetches the
// run/job from GitHub (`gh api`), and the lifecycle check fetches it again and
// compares, so a hand-edited or invented record fails closed.
//
// The workflow conclusion is recorded but not required: while a task is open
// the lifecycle job of the very same run fails by design (no CLOSED task yet),
// so the binding is to the declared job (e.g. go-checks runs verify-go.sh).
import { spawnSync } from "node:child_process";

import { blobsAt, commitExists, fingerprint, isAncestor } from "./git.mjs";
import { redact, sha256, toolFailure, violation } from "./util.mjs";

const SHA_RE = /^[0-9a-f]{40}$/u;
// Informational only: they may still change after recording (other jobs finishing).
const VOLATILE = new Set(["run_status", "run_conclusion"]);

export const ciConfig = (policy) => policy.raw.ci_evidence ?? null;

/** The CI job that runs this suite gate, or null when the policy does not allow CI evidence for it. */
export function ciJobFor(policy, gate) {
  const def = policy.raw.gates[gate];
  return def?.type === "suite" && typeof def.ci_job === "string" && def.ci_job ? def.ci_job : null;
}

// Allow only the relative paths constructed by fetchObservation.
const ACTIONS_PATH = /^repos\/[\w-]+\/(?!\.{1,2}\/)[\w.-]+\/actions\/runs\/[1-9]\d*(?:\/attempts\/[1-9]\d*(?:\/jobs\?per_page=100)?)?$/u;
const ACCEPT = "Accept: application/vnd.github+json";
const OPTIONS = { encoding: "utf8", timeout: 60_000, maxBuffer: 32 * 1024 * 1024 };

function publicGet(endpoint) {
  // Disable curlrc first so local defaults cannot add credentials or follow redirects.
  const r = spawnSync("curl", [
    "-q", "--silent", "--show-error", "--header", ACCEPT,
    "--write-out", "\\n%{http_code}", `https://api.github.com/${endpoint}`
  ], OPTIONS);
  if (r.error || r.status !== 0) {
    throw toolFailure(`public GET ${endpoint} failed: ${redact(r.error?.message ?? r.stderr, 300)}`);
  }
  if (!r.stdout.endsWith("\n200")) throw toolFailure(`public GET ${endpoint} did not return HTTP 200`);
  return r.stdout.slice(0, -4);
}

export function ghApi(endpoint) {
  if (typeof endpoint !== "string" || !ACTIONS_PATH.test(endpoint)) throw toolFailure("invalid GitHub Actions endpoint");
  const r = spawnSync("gh", ["api", "-H", ACCEPT, endpoint], OPTIONS);
  const body = r.error || r.status !== 0 ? publicGet(endpoint) : r.stdout;
  try {
    return JSON.parse(body);
  } catch {
    throw toolFailure(`GitHub API ${endpoint} returned non-JSON output`);
  }
}

/** What GitHub says about one attempt of a run and the gate's job in it. */
export function fetchObservation(policy, gate, runId, attempt, api = ghApi) {
  const cfg = ciConfig(policy);
  if (!cfg?.repository) throw violation("policy has no ci_evidence.repository; CI evidence is not configured");
  const job = ciJobFor(policy, gate);
  if (!job) throw violation(`gate ${gate} cannot be satisfied by CI evidence (no ci_job in the policy)`);
  if (!/^[1-9][0-9]*$/u.test(String(runId ?? ""))) throw violation("--run must be a numeric GitHub Actions run id");
  const base = `repos/${cfg.repository}/actions/runs/${runId}`;
  const number = attempt ?? api(base).run_attempt;
  if (!Number.isInteger(Number(number)) || Number(number) < 1) throw toolFailure(`run ${runId} has no usable attempt number`);
  const run = api(`${base}/attempts/${number}`);
  const page = api(`${base}/attempts/${number}/jobs?per_page=100`);
  const jobs = page?.jobs;
  if (!Array.isArray(jobs) || page.total_count !== jobs.length) throw toolFailure(`run ${runId} attempt ${number}: incomplete jobs response, cannot establish uniqueness`);
  const named = jobs.filter((j) => j?.name === job);
  return observation(run, named.length === 1 ? named[0] : null, job);
}

export function observation(run, job, expectedJob) {
  return {
    run_id: run?.id ?? null,
    run_attempt: run?.run_attempt ?? null,
    workflow_path: run?.path ?? null,
    repository: run?.repository?.full_name ?? null,
    head_repository: run?.head_repository?.full_name ?? null,
    event: run?.event ?? null,
    head_sha: run?.head_sha ?? null,
    pr_base_sha: run?.event === "pull_request" && run.pull_requests?.length === 1 && run.pull_requests[0]?.head?.sha === run.head_sha
      ? run.pull_requests[0].base?.sha ?? null : null,
    run_url: run?.html_url ?? null,
    run_status: run?.status ?? null,
    run_conclusion: run?.conclusion ?? null,
    job_name: job?.name ?? expectedJob ?? null,
    job_found: Boolean(job),
    job_id: job?.id ?? null,
    job_head_sha: job?.head_sha ?? null,
    job_status: job?.status ?? null,
    job_conclusion: job?.conclusion ?? null,
    job_completed_at: job?.completed_at ?? null,
    job_url: job?.html_url ?? null
  };
}

const stableFields = (obs) => Object.fromEntries(Object.keys(obs).sort().filter((k) => !VOLATILE.has(k)).map((k) => [k, obs[k]]));
export const observationDigest = (obs) => sha256(JSON.stringify(stableFields(obs)));
export const OBSERVATION_FIELDS = Object.keys(observation(null, null, null));

/** Problems with an observation as evidence for `gate`; root is needed for the commit binding. */
export function observationProblems(policy, gate, obs, { root, ownedPaths, fp }) {
  const cfg = ciConfig(policy);
  const job = ciJobFor(policy, gate);
  const problems = [];
  if (!cfg?.repository || !cfg.workflow || !Array.isArray(cfg.events)) return ["policy ci_evidence {repository, workflow, events} is not configured"];
  if (!job) return [`gate ${gate} cannot be satisfied by CI evidence (no ci_job in the policy)`];
  const id = obs.run_id;
  if (obs.repository !== cfg.repository) problems.push(`run ${id} belongs to ${obs.repository}, not ${cfg.repository}`);
  if (obs.head_repository !== cfg.repository) problems.push(`run ${id} head repository ${obs.head_repository} is not ${cfg.repository} (fork runs cannot certify)`);
  if (obs.workflow_path !== cfg.workflow) problems.push(`run ${id} is workflow ${obs.workflow_path}, not ${cfg.workflow}`);
  if (!cfg.events.includes(obs.event)) problems.push(`run ${id} event ${obs.event} is not one of ${cfg.events.join(", ")}`);
  if (!SHA_RE.test(obs.head_sha ?? "")) problems.push(`run ${id} head ${obs.head_sha} is not a full commit SHA`);
  if (!obs.job_found || obs.job_name !== job) problems.push(`run ${id} has no single job ${job}`);
  else {
    if (obs.job_head_sha !== obs.head_sha) problems.push(`job head ${obs.job_head_sha} differs from run head ${obs.head_sha}`);
    if (obs.job_status !== "completed" || obs.job_conclusion !== "success") problems.push(`job ${job} of run ${id} is ${obs.job_status}/${obs.job_conclusion}, not completed/success`);
  }
  const ownedWorkflow = ownedPaths.filter((p) => p === cfg.workflow || p.startsWith(".github/workflows/"));
  if (ownedWorkflow.length) problems.push(`the task owns ${ownedWorkflow.join(", ")}: CI evidence cannot certify a change to the workflow that produces it`);
  if (SHA_RE.test(obs.head_sha ?? "") && root) {
    if (!commitExists(root, obs.head_sha)) problems.push(`run head ${obs.head_sha} is not in local history (fetch it first)`);
    else {
      // Default PR checkout tests a merge. Only accept a head already containing the reported base.
      if (obs.event === "pull_request" && (!SHA_RE.test(obs.pr_base_sha ?? "") || !isAncestor(root, obs.pr_base_sha, obs.head_sha))) {
        problems.push(`run ${id}: missing or unmerged PR base, update the branch and rerun CI`);
      }
      const pins = cfg.trusted_blobs;
      const blobs = blobsAt(root, obs.head_sha, [...new Set([...ownedPaths, ...Object.keys(pins)])]);
      for (const [file, trusted] of Object.entries(pins)) {
        if (blobs[file] !== trusted) problems.push(`untrusted CI content: ${file} at run head ${obs.head_sha.slice(0, 12)}`);
      }
      const owned = Object.fromEntries(ownedPaths.map((file) => [file, blobs[file]]));
      if (fingerprint(owned) !== fp) problems.push(`run head ${obs.head_sha.slice(0, 12)} does not contain the task's files at the verified content (fingerprint mismatch)`);
    }
  }
  return problems;
}

/** Offline (evaluate) validation: structure, self-consistency, policy and fingerprint binding. */
export function ciEvidenceProblems(policy, gate, e, ownedPaths, fp) {
  const problems = [];
  if (e.gate !== gate) problems.push(`evidence is for ${e.gate}`);
  if (OBSERVATION_FIELDS.some((k) => !(k in e))) problems.push("record lacks GitHub observation fields (not written by pnpm quality evidence ci)");
  else if (observationDigest(Object.fromEntries(OBSERVATION_FIELDS.map((k) => [k, e[k]]))) !== e.observation_sha256) problems.push("observation digest does not match the record (edited by hand?)");
  if (e.commit !== e.head_sha) problems.push("certified commit differs from the run head");
  if (e.fingerprint !== fp) problems.push("code changed after the CI run was recorded — record a run for the current content");
  problems.push(...observationProblems(policy, gate, Object.fromEntries(OBSERVATION_FIELDS.map((k) => [k, e[k]])), { root: null, ownedPaths, fp }));
  return problems;
}

/**
 * Live re-verification of every gate an evaluation satisfied with ci_gate
 * evidence: fetch the same run attempt again and require identical facts.
 * `files` are the task's owned blobs (closed.files in CI).
 */
export function reverifyCiGates(policy, root, task, evaluation, files, api = ghApi) {
  const problems = [];
  const fp = fingerprint(files);
  for (const [gate, status] of Object.entries(evaluation.gates)) {
    if (status.status !== "PASS" || status.evidence_kind !== "ci_gate") continue;
    const seq = status.ci_evidence;
    const records = task.evidence.filter((x) => x?.seq === seq);
    const [e] = records;
    if (!Number.isSafeInteger(seq) || seq < 1 || records.length !== 1 || e.kind !== "ci_gate" || e.gate !== gate) {
      problems.push(`gate ${gate}: cannot resolve selected ci_gate evidence sequence ${seq}`);
      continue;
    }
    let obs;
    try {
      obs = fetchObservation(policy, gate, e.run_id, e.run_attempt, api);
    } catch (error) {
      problems.push(`gate ${gate}: ci_gate evidence (run ${e?.run_id}) cannot be re-verified against GitHub — ${error.message} (fails closed)`);
      continue;
    }
    if (process.env.GITHUB_REPOSITORY && process.env.GITHUB_REPOSITORY !== ciConfig(policy).repository) problems.push(`gate ${gate}: CI runs in ${process.env.GITHUB_REPOSITORY}, policy certifies ${ciConfig(policy).repository}`);
    const changed = OBSERVATION_FIELDS.filter((k) => !VOLATILE.has(k) && JSON.stringify(obs[k]) !== JSON.stringify(e[k]));
    if (changed.length || observationDigest(obs) !== e.observation_sha256) problems.push(`gate ${gate}: ci_gate evidence does not match GitHub for run ${e.run_id} (${changed.join(", ") || "digest"}) — hand-edited or forged`);
    for (const p of observationProblems(policy, gate, obs, { root, ownedPaths: Object.keys(files), fp })) problems.push(`gate ${gate}: ci_gate ${p}`);
  }
  return problems;
}
