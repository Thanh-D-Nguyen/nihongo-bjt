import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import type { PilotLesson } from "./index.js";

const PILOT_SLUGS = ["j5-w01-l01", "j4-w01-l01", "j3-w01-l01", "j2-w01-l01", "j1-w01-l01"];

const lesson = (...turns: Array<["female" | "male", string]>): PilotLesson => ({
  dialogue: turns.map(([voice, japanese]) => ({
    speakerJa: "社員",
    speakerVi: "Nhân viên",
    voice,
    japanese,
    vietnamese: "Vâng.",
    reading: "はい。"
  })),
  vocabulary: {},
  grammar: {},
  productionTasks: []
});

/** The JSON a script prints. The default 1 MiB buffer is too small for 420 lessons. */
function printed(...args: string[]) {
  const { error, status, stderr, stdout } = spawnSync(
    process.execPath,
    ["--import", "tsx", ...args],
    { encoding: "utf8", maxBuffer: 32 * 1024 * 1024 }
  );
  expect(error).toBeUndefined();
  expect(stdout, "Expected manifest JSON with total.uniqueTurns").not.toBe("");
  const json: unknown = JSON.parse(stdout);
  expect(status, stderr).toBe(0);
  return { bytes: Buffer.byteLength(stdout), json };
}

const script = new URL("./audio-manifest.ts", import.meta.url);

describe("audio manifest", () => {
  it("prints every pilot dialogue turn as JSON", () => {
    const { json } = printed(fileURLToPath(script));
    expect(json).toHaveProperty("total.uniqueTurns");
    const { turns } = json as { turns: Array<{ slug: string; chars: number }> };
    const pilot = turns.filter((turn) => PILOT_SLUGS.includes(turn.slug));
    // The same total as `lesson-audio plan` gave for the five pilot lessons (WEB-648).
    expect(pilot).toHaveLength(50);
    expect(pilot.reduce((sum, turn) => sum + turn.chars, 0)).toBe(1693);
  });

  it("reads the manifest of 420 lessons with twelve turns, above 1 MiB", () => {
    const { bytes, json } = printed(
      "--input-type=module",
      "--eval",
      `import { audioManifest } from ${JSON.stringify(script.href)};
      const lessons = Object.fromEntries(Array.from({ length: 420 }, (_, lesson) => [
        "j5-fixture-" + lesson,
        { dialogue: Array.from({ length: 12 }, (_, turn) => ({
          voice: turn % 2 ? "male" : "female",
          japanese: lesson + "番の" + turn + "行目です。" + "確認をお願いいたします。".repeat(4)
        })) }
      ]));
      console.log(JSON.stringify(audioManifest(lessons), null, 2));`
    );
    expect(bytes).toBeGreaterThan(1024 * 1024);
    expect(json).toMatchObject({ total: { lessons: 420, turns: 5040, uniqueTurns: 5040 } });
  });

  it("counts a line once per voice and estimates credits from the unique lines", async () => {
    const { audioManifest } = await import("./audio-manifest.js");
    const manifest = audioManifest({
      "j5-w01-l01": lesson(["female", "はい。"], ["male", "はい。"], ["female", "はい。"]),
      "j4-w01-l01": lesson(["female", "はい。"], ["male", "𠮷田です。"])
    });
    expect(manifest.levels).toEqual({
      J5: {
        lessons: 1,
        turns: 3,
        characters: 9,
        uniqueTurns: 2,
        uniqueCharacters: 6,
        estimatedCredits: 1.2
      },
      // The line J5 already has is not generated again; a surrogate pair is one character.
      J4: {
        lessons: 1,
        turns: 2,
        characters: 8,
        uniqueTurns: 1,
        uniqueCharacters: 5,
        estimatedCredits: 1
      }
    });
    expect(manifest.total).toEqual({
      lessons: 2,
      turns: 5,
      characters: 17,
      uniqueTurns: 3,
      uniqueCharacters: 11,
      estimatedCredits: 2.2
    });
    expect(manifest.turns[2]).toEqual({
      slug: "j5-w01-l01",
      level: "J5",
      turnIndex: 2,
      voice: "female",
      japanese: "はい。",
      chars: 3,
      duplicate: true
    });
  });
});
