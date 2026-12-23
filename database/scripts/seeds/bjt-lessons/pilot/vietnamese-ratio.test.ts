import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import {
  countCharacters,
  levelSummaries,
  pilotRatios,
  pilotSectionValues,
  ratio
} from "./vietnamese-ratio.js";

// WEB-648 pilot standard: the Vietnamese share of the pilot sections tracks
// the level target (J5 60% → J1 15%, ±10 points), and the whole lesson payload
// gets less Vietnamese than before the pilot and less at every higher level.
// Lessons enriched after the pilot meet the target of their level too.
const TARGET: Record<string, number> = { J5: 0.6, J4: 0.5, J3: 0.35, J2: 0.25, J1: 0.15 };
const PILOT_SLUGS = ["j5-w01-l01", "j4-w01-l01", "j3-w01-l01", "j2-w01-l01", "j1-w01-l01"];

describe("pilot Vietnamese ratio", () => {
  it("counts Latin letters as Vietnamese and kana/kanji as Japanese, ignoring punctuation and machine keys", () => {
    const count = countCharacters({
      vietnamese: "Chào buổi sáng.",
      japanese: "おはよう、ございます。営業部",
      voice: "female",
      audioUrl: "https://cdn.example/a.mp3",
      nested: [{ noteVi: "dùng 「です」" }]
    });
    expect(count).toEqual({ vietnamese: 12 + 4, japanese: 12 + 2 });
    expect(ratio({ vietnamese: 1, japanese: 3 })).toBe(0.25);
    expect(ratio({ vietnamese: 0, japanese: 0 })).toBe(0);
  });

  it("the pilot-section ratio counts turn scripts and translations, not speaker labels or readings", () => {
    const content = {
      dialogue: [
        {
          speakerJa: "新入社員",
          speakerVi: "Nhân viên mới",
          voice: "female",
          japanese: "はい。",
          vietnamese: "Vâng.",
          reading: "はい。"
        }
      ],
      vocabulary: [],
      grammar: [],
      productionTasks: []
    } satisfies Parameters<typeof pilotSectionValues>[0];
    expect(countCharacters(pilotSectionValues(content))).toEqual({ vietnamese: 4, japanese: 2 });
  });

  it("keeps each enriched lesson's pilot sections within 10 points of the level target", () => {
    for (const row of pilotRatios()) {
      const target = TARGET[row.level];
      expect(target, row.slug).toBeDefined();
      expect(
        Math.abs(row.pilotSections - target!),
        `${row.slug} ${row.pilotSections}`
      ).toBeLessThanOrEqual(0.1);
    }
  });

  it("lowers the payload Vietnamese below the generated base and level by level", () => {
    const all = pilotRatios();
    for (const row of all) expect(row.payload, row.slug).toBeLessThan(row.before);
    const rows = all.filter((row) => PILOT_SLUGS.includes(row.slug));
    expect(rows.map((row) => row.slug)).toEqual(PILOT_SLUGS);
    for (let index = 1; index < rows.length; index += 1)
      expect(rows[index]!.payload, rows[index]!.slug).toBeLessThan(rows[index - 1]!.payload);
  });

  it("averages the lessons of a level and adds up their dialogue characters", () => {
    const row = { payload: 0, payloadWithoutReadings: 0, before: 0 };
    expect(
      levelSummaries([
        { ...row, slug: "a", level: "J5", pilotSections: 0.5, dialogueJapaneseCharacters: 100 },
        { ...row, slug: "b", level: "J4", pilotSections: 0.4, dialogueJapaneseCharacters: 30 },
        { ...row, slug: "c", level: "J5", pilotSections: 0.75, dialogueJapaneseCharacters: 50 }
      ])
    ).toEqual([
      { level: "J5", lessons: 2, pilotSections: 0.625, dialogueJapaneseCharacters: 150 },
      { level: "J4", lessons: 1, pilotSections: 0.4, dialogueJapaneseCharacters: 30 }
    ]);
  });

  it("the script prints one summary line per level", () => {
    const script = fileURLToPath(new URL("./vietnamese-ratio.ts", import.meta.url));
    const { stdout } = spawnSync(process.execPath, ["--import", "tsx", script], {
      encoding: "utf8"
    });
    for (const level of Object.keys(TARGET))
      expect(stdout).toMatch(new RegExp(`^${level} +\\d+ +\\d+\\.\\d% +\\d+$`, "m"));
  });
});
