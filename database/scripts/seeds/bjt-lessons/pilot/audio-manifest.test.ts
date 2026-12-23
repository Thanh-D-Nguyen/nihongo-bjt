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

describe("audio manifest", () => {
  it("prints every pilot dialogue turn as JSON", () => {
    const script = fileURLToPath(new URL("./audio-manifest.ts", import.meta.url));
    const { stdout } = spawnSync(process.execPath, ["--import", "tsx", script], {
      encoding: "utf8"
    });
    expect(stdout).toContain('"uniqueTurns"');
    const { turns } = JSON.parse(stdout) as { turns: Array<{ slug: string; chars: number }> };
    const pilot = turns.filter((turn) => PILOT_SLUGS.includes(turn.slug));
    // The same total as `lesson-audio plan` gave for the five pilot lessons (WEB-648).
    expect(pilot).toHaveLength(50);
    expect(pilot.reduce((sum, turn) => sum + turn.chars, 0)).toBe(1693);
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
