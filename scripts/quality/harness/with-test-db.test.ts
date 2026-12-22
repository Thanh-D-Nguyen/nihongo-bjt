// CI-648: with-test-db.sh local mode (disposable DB on a LOCAL PostgreSQL +
// private redis-server). Every client it could start (psql, pg_isready, pnpm,
// redis-server, redis-cli) is a recording stub on PATH, so no real database or
// Redis is ever touched — not even by the pre-fix script during RED replay.
import { spawn, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { REPO_ROOT } from "./fixture";

const SCRIPT = path.join(REPO_ROOT, "scripts/quality/with-test-db.sh");
const DB_NAME = /^nihongo_test_[0-9]+_[0-9]+_[0-9]+$/u;
type Call = { tool: string; argv: string[]; env: Record<string, string | null>; parent?: string };

let stub: string | undefined;
afterEach(() => {
  if (stub) rmSync(stub, { recursive: true, force: true });
  stub = undefined;
});

const RECORD = `
const fs = require("node:fs");
const path = require("node:path");
const dir = process.env.WTD_STUB_DIR;
const tool = path.basename(process.argv[1]);
const argv = process.argv.slice(2);
const env = Object.fromEntries(["PGHOST", "PGPORT", "PGUSER", "PGPASSWORD", "PGDATABASE", "PGHOSTADDR", "PGSERVICE", "PGSERVICEFILE", "PGOPTIONS", "DATABASE_URL"].map((k) => [k, process.env[k] ?? null]));
const parent = process.env.WTD_PARENT;
fs.appendFileSync(path.join(dir, "calls.jsonl"), JSON.stringify({ tool, argv, env, parent }) + "\\n");
`;

const STUBS: Record<string, string> = {
  psql: `${RECORD}
const sql = argv[argv.findIndex((a) => /^-[A-Za-z]*c$/u.test(a)) + 1] ?? "";
if (/CREATE DATABASE/u.test(sql) && process.env.WTD_INTERRUPT_CREATE === "1") process.kill(process.ppid, "SIGTERM");
if (/CREATE DATABASE/u.test(sql) && process.env.WTD_FAIL_CREATE === "1") { process.stderr.write("ERROR: database already exists\\n"); process.exit(1); }
`,
  pg_isready: RECORD,
  pnpm: RECORD,
  "redis-server": `${RECORD}
let port = "", rdir = "";
if (argv[0] && fs.existsSync(argv[0])) {
  for (const line of fs.readFileSync(argv[0], "utf8").split("\\n")) {
    const [k, v] = line.trim().split(/\\s+/u);
    if (k === "port") port = v;
    if (k === "dir") rdir = v;
  }
} else {
  port = argv[argv.indexOf("--port") + 1];
  rdir = argv[argv.indexOf("--dir") + 1];
}
// Simulate losing a bind race: a foreign Redis answers while ours is shutting down.
if (process.env.WTD_FOREIGN_REDIS === "1") setTimeout(() => process.exit(1), 1000);
fs.writeFileSync(path.join(dir, "redis-" + port + ".pid"), String(process.pid));
fs.appendFileSync(path.join(dir, "redis-dirs"), rdir + "\\n");
if (process.env.WTD_REDIS_RESIST === "1") {
  process.once("SIGTERM", () => {
    setTimeout(() => { fs.writeFileSync(path.join(dir, "redis-watchdog"), "expired"); process.exit(1); }, 6000);
  });
} else process.on("SIGTERM", () => { fs.appendFileSync(path.join(dir, "redis-stopped"), port + "\\n"); process.exit(0); });
setInterval(() => {}, 1000);
`,
  "redis-cli": `${RECORD}
const port = argv[argv.indexOf("-p") + 1];
const pidFile = path.join(dir, "redis-" + port + ".pid");
if (!fs.existsSync(pidFile)) { process.stderr.write("Could not connect\\n"); process.exit(1); }
const pid = process.env.WTD_FOREIGN_REDIS === "1" ? "1" : fs.readFileSync(pidFile, "utf8");
if (argv.includes("ping")) process.stdout.write("PONG\\n");
else process.stdout.write("# Server\\r\\nredis_version:8.0.0\\r\\nprocess_id:" + pid + "\\r\\n");
`
};

const COMMAND = `
const fs = require("node:fs");
const out = process.env.WTD_STUB_DIR + "/command.json";
// When hanging, also start a grandchild (like bash -> pnpm -> prisma) that must not outlive the run.
if (process.env.WTD_RESIST === "1") {
  process.on("SIGTERM", () => {});
  setTimeout(() => { fs.writeFileSync(out + ".watchdog", "expired"); process.exit(1); }, 12000);
  process.kill(process.ppid, "SIGTERM");
}
const grandchild = process.env.WTD_HANG === "1" ? require("node:child_process").spawn(process.execPath, ["-e", "setInterval(() => {}, 1000)"], { stdio: "ignore" }).pid : null;
fs.writeFileSync(out, JSON.stringify({ TEST_DATABASE_URL: process.env.TEST_DATABASE_URL, TEST_REDIS_URL: process.env.TEST_REDIS_URL, pid: process.pid, grandchild }));
if (process.env.WTD_HANG === "1") setInterval(() => {}, 1000);
`;

function makeStubs() {
  stub = mkdtempSync(path.join(os.tmpdir(), "with-test-db-stub-"));
  for (const [tool, body] of Object.entries(STUBS)) {
    writeFileSync(path.join(stub, tool), `#!/usr/bin/env node\n${body}`);
    chmodSync(path.join(stub, tool), 0o755);
  }
  // Redis is a file-backed stub. Give its port probe a deterministic answer without opening a socket.
  writeFileSync(path.join(stub, "node"), `#!/bin/bash
if [[ "$1" == -e && "$2" == *"createServer().listen(0,"* ]]; then echo 16379; exit 0; fi
exec "$WTD_NODE" "$@"
`);
  chmodSync(path.join(stub, "node"), 0o755);
  // Capture the real provisioning shell arguments at startup, including where ps is sandboxed.
  writeFileSync(path.join(stub, "bash"), '#!/bin/bash\nexport WTD_PARENT="$*"\nexec /bin/bash "$@"\n');
  chmodSync(path.join(stub, "bash"), 0o755);
  writeFileSync(path.join(stub, "command.js"), COMMAND);
  writeFileSync(path.join(stub, "calls.jsonl"), "");
  return stub;
}

function env(dir: string, extra: Record<string, string> = {}) {
  return { ...process.env, PATH: `${dir}:${process.env.PATH}`, WTD_NODE: process.execPath, WTD_STUB_DIR: dir, WITH_TEST_DB_MODE: "local", TEST_REDIS_URL: "redis://127.0.0.1:1", ...extra };
}

const calls = (dir: string): Call[] => readFileSync(path.join(dir, "calls.jsonl"), "utf8").split("\n").filter(Boolean).map((l) => JSON.parse(l));
const sqlOf = (c: Call) => { const i = c.argv.findIndex((a) => /^-[A-Za-z]*c$/u.test(a)); return i < 0 ? "" : c.argv[i + 1] ?? ""; };
const run = (dir: string, extra: Record<string, string> = {}) =>
  spawnSync("bash", [SCRIPT, process.execPath, path.join(dir, "command.js")], { env: env(dir, extra), encoding: "utf8", timeout: 60_000 });

describe("CI-648 with-test-db.sh local mode", () => {
  it("CI648-W1 refuses admin URLs that could reach another server before any client runs", () => {
    const dir = makeStubs();
    for (const url of [
      "postgresql://u@db.example.com:5432/postgres",
      "postgresql://u@127.0.0.1:5432/postgres?host=evil.example",
      "postgresql://u@127.0.0.1/postgres?service=prod",
      "postgresql://u@127.0.0.1/postgres?hostaddr=10.0.0.1",
      "postgresql://u@localhost/postgres?options=-csearch_path%3Devil",
      "postgresql://u@127.0.0.1/postgres#frag",
      "postgresql://x@127.0.0.1:5432@evil.example:5432/postgres",
      "postgresql://u@127.0.0.1:5432,evil.example:5432/postgres",
      "postgresql://u@localhost.evil.example/postgres",
      "postgresql://u@127.0.0.1.nip.io/postgres",
      "postgresql://u@127.0.0.1:99999/postgres",
      "postgresql://u@127.0.0.1/postgres;host=evil",
      "mysql://u@127.0.0.1/postgres"
    ]) {
      writeFileSync(path.join(dir, "calls.jsonl"), "");
      const r = run(dir, { WITH_TEST_DB_ADMIN_URL: url });
      expect(r.status, `CI648-W1 ${url} exit\n${r.stderr}`).toBe(2);
      expect(calls(dir).map((c) => c.tool), `CI648-W1 ${url} reached a client`).toEqual([]);
    }
    const mode = run(dir, { WITH_TEST_DB_MODE: "dokcer" });
    expect(mode.status, `CI648-W1 unknown mode ${mode.stderr}`).toBe(2);
  });

  it("CI648-W2 a loopback URL reaches only 127.0.0.1, ignores hostile PG env and keeps the password out of argv", () => {
    const dir = makeStubs();
    const r = run(dir, { WITH_TEST_DB_ADMIN_URL: "postgresql://tester:s3cr%40t-pw@127.0.0.1:5432/admin", PGHOSTADDR: "10.0.0.1", PGSERVICE: "prod", PGOPTIONS: "-c search_path=evil", PGDATABASE: "prod" });
    expect(r.status, `CI648-W2 exit\n${r.stderr}`).toBe(0);
    const all = calls(dir);
    const pg = all.filter((c) => c.tool === "psql" || c.tool === "pg_isready");
    expect(pg.length, "CI648-W2 clients").toBeGreaterThanOrEqual(3);
    for (const c of all) expect(JSON.stringify([c.argv, c.parent ?? ""]), `CI648-W2 password in ${c.tool} argv`).not.toMatch(/s3cr/u);
    for (const c of pg) {
      expect(c.env, `CI648-W2 ${c.tool} env`).toMatchObject({ PGHOST: "127.0.0.1", PGPORT: "5432", PGUSER: "tester", PGPASSWORD: "s3cr@t-pw", PGDATABASE: "admin", PGHOSTADDR: null, PGSERVICE: null, PGOPTIONS: null });
    }
    const sql = pg.filter((c) => c.tool === "psql").map(sqlOf);
    const created = sql.map((s) => /^CREATE DATABASE "([^"]+)"$/u.exec(s)?.[1]).find(Boolean) ?? "";
    expect(created).toMatch(DB_NAME);
    expect(sql.filter((s) => /DROP DATABASE/u.test(s))).toEqual([`DROP DATABASE IF EXISTS "${created}" WITH (FORCE)`]);
    const seen = JSON.parse(readFileSync(path.join(dir, "command.json"), "utf8"));
    expect(seen.TEST_DATABASE_URL).toBe(`postgresql://tester:s3cr%40t-pw@127.0.0.1:5432/${created}`);
    const prisma = all.filter((c) => c.tool === "pnpm");
    expect(prisma.length).toBeGreaterThan(0);
    for (const c of prisma) expect(c.parent, "CI648-W2 capture provisioning argv").toContain("provision-test-schema.sh");
    for (const c of prisma) expect(c.env.DATABASE_URL).toContain(`/${created}`);
  });

  it("CI648-W3 never drops a database it did not create, and a foreign redis on the port is never used", () => {
    const dir = makeStubs();
    const failed = run(dir, { WTD_FAIL_CREATE: "1" });
    expect(failed.status, "CI648-W3 create failure exit").not.toBe(0);
    const sql = calls(dir).filter((c) => c.tool === "psql").map(sqlOf);
    expect(sql.filter((s) => /DROP/u.test(s)), "CI648-W3 dropped a database it did not create").toEqual([]);

    writeFileSync(path.join(dir, "calls.jsonl"), "");
    const { TEST_REDIS_URL: _keep, ...rest } = env(dir, { WTD_FOREIGN_REDIS: "1" });
    const foreign = spawnSync("bash", [SCRIPT, process.execPath, path.join(dir, "command.js")], { env: rest, encoding: "utf8", timeout: 90_000 });
    expect(existsSync(path.join(dir, "command.json")), `CI648-W3 ran against a foreign redis\n${foreign.stderr}`).toBe(false);
    expect(foreign.status, "CI648-W3 foreign exit").toBe(1);
    expect(foreign.stderr).toContain("a foreign Redis answered");
    expect(calls(dir).filter((c) => c.tool === "psql").map(sqlOf).filter((s) => /DROP DATABASE/u.test(s))).toHaveLength(1);
  });

  it("CI648-W4 SIGTERM during the command drops the database, stops the private redis and removes only its own dir", async () => {
    const dir = makeStubs();
    const { TEST_REDIS_URL: _keep, ...base } = env(dir, { WTD_HANG: "1" });
    const child = spawn("bash", [SCRIPT, process.execPath, path.join(dir, "command.js")], { env: base, stdio: ["ignore", "pipe", "pipe"] });
    let stderr = "";
    child.stderr.on("data", (d) => { stderr += d; });
    const deadline = Date.now() + 60_000;
    while (!existsSync(path.join(dir, "command.json")) && Date.now() < deadline) await new Promise((r) => setTimeout(r, 100));
    expect(existsSync(path.join(dir, "command.json")), `command never started\n${stderr}`).toBe(true);
    const exited = new Promise<number | null>((resolve) => child.on("exit", (code) => resolve(code)));
    child.kill("SIGTERM");
    const code = await Promise.race([exited, new Promise<string>((r) => setTimeout(() => r("timeout"), 20_000))]);
    expect(code, `CI648-W4 script did not exit promptly on SIGTERM\n${stderr}`).not.toBe("timeout");
    const { pid, grandchild } = JSON.parse(readFileSync(path.join(dir, "command.json"), "utf8"));
    await new Promise((r) => setTimeout(r, 500));
    const isAlive = (p: number) => { try { process.kill(p, 0); return true; } catch { return false; } };
    const alive = isAlive(pid);
    const grandAlive = isAlive(grandchild);
    for (const p of [pid, grandchild]) if (isAlive(p)) process.kill(p, "SIGKILL");
    expect(alive, "CI648-W4 interrupted command left running (orphaned)").toBe(false);
    expect(grandAlive, "CI648-W4 a grandchild of the command outlived the run").toBe(false);
    const sql = calls(dir).filter((c) => c.tool === "psql").map(sqlOf);
    const created = sql.map((s) => /^CREATE DATABASE "([^"]+)"$/u.exec(s)?.[1]).find(Boolean);
    expect(sql, `CI648-W4 no drop after SIGTERM\n${stderr}`).toContain(`DROP DATABASE IF EXISTS "${created}" WITH (FORCE)`);
    expect(existsSync(path.join(dir, "redis-stopped")), "CI648-W4 private redis still running").toBe(true);
    const redisDirs = readFileSync(path.join(dir, "redis-dirs"), "utf8").split("\n").filter(Boolean);
    for (const d of redisDirs) {
      expect(path.basename(d), "CI648-W4 redis dir prefix").toMatch(/^with-test-db-redis\./u);
      expect(existsSync(d), `CI648-W4 redis dir ${d} left behind`).toBe(false);
    }
  });

  it("CI648-W5 a direct child ignoring TERM is killed before cleanup", () => {
    const dir = makeStubs();
    const r = run(dir, { WTD_RESIST: "1" });
    expect(existsSync(path.join(dir, "command.json")), r.stderr).toBe(true);
    expect(existsSync(path.join(dir, "command.json.watchdog")), `CI648-W5 exceeded deadline ${r.stderr}`).toBe(false);
    expect(r.stderr, "CI648-W5 bounded shutdown").toContain("forcing still-running");
    expect(r.status).toBe(143);
    const { pid } = JSON.parse(readFileSync(path.join(dir, "command.json"), "utf8"));
    expect(() => process.kill(pid, 0)).toThrow(/ESRCH/u);
    expect(calls(dir).map(sqlOf).filter((s) => s.startsWith("DROP DATABASE"))).toHaveLength(1);
  });

  it("CI648-W7 Redis ignoring TERM cannot block cleanup", () => {
    const dir = makeStubs();
    const r = run(dir, { TEST_REDIS_URL: "", WTD_REDIS_RESIST: "1" });
    expect(existsSync(path.join(dir, "redis-watchdog")), "CI648-W7 exceeded deadline").toBe(false);
    expect(r.status, r.stderr).toBe(0);
    const pid = Number(readFileSync(path.join(dir, "redis-16379.pid"), "utf8"));
    expect(() => process.kill(pid, 0), "CI648-W7 Redis survived cleanup").toThrow(/ESRCH/u);
    expect(existsSync(readFileSync(path.join(dir, "redis-dirs"), "utf8").trim())).toBe(false);
    expect(calls(dir).map(sqlOf).filter((s) => s.startsWith("DROP DATABASE"))).toHaveLength(1);
  }, 75000);

  it("CI648-W6 interruption at CREATE drops exactly the database successfully created", () => {
    const dir = makeStubs();
    for (const fail of ["0", "1"]) {
      writeFileSync(path.join(dir, "calls.jsonl"), "");
      const r = run(dir, { WTD_INTERRUPT_CREATE: "1", WTD_FAIL_CREATE: fail });
      const sql = calls(dir).map(sqlOf);
      const db = sql.find((s) => s.startsWith("CREATE DATABASE"))?.split('"')[1];
      expect(db, "CI648-W6 CREATE").toMatch(DB_NAME);
      expect(sql.filter((s) => s.startsWith("DROP DATABASE")), `CI648-W6 fail=${fail}`).toEqual(fail === "1" ? [] : [`DROP DATABASE IF EXISTS "${db}" WITH (FORCE)`]);
      expect(r.status, "CI648-W6 deferred signal exit").toBe(143);
      expect(existsSync(path.join(dir, "command.json"))).toBe(false);
    }
  });
});
