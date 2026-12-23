import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "../levels/index.js";
import {
  countCharacters,
  levelSummaries,
  pilotRatios,
  pilotSectionValues,
  ratio,
  type CharacterCount
} from "./vietnamese-ratio.js";

// WEB-648 pilot standard: the Vietnamese share of the pilot sections tracks
// the level target (J5 60% → J1 15%, ±10 points), and the whole lesson payload
// gets less Vietnamese than before the pilot and less at every higher level.
// Lessons enriched after the pilot meet the target of their level too.
// In percent, so the limit is compared in whole characters: 0.45 - 0.35 > 0.1.
const TARGET: Record<string, number> = { J5: 60, J4: 50, J3: 35, J2: 25, J1: 15 };
const LIMIT = 10;
const withinLimit = ({ vietnamese, japanese }: CharacterCount, target: number) => {
  const all = vietnamese + japanese;
  return all > 0 && Math.abs(100 * vietnamese - target * all) <= LIMIT * all;
};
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
      const unit = ALL_BJT_LESSON_UNITS.find(({ slug }) => slug === row.slug)!;
      const count = countCharacters(pilotSectionValues(unit.lessonContent));
      expect(ratio(count), row.slug).toBe(row.pilotSections);
      expect(withinLimit(count, target!), `${row.slug} ${row.pilotSections}`).toBe(true);
    }
  });

  it("every lesson of the written J5 weeks is enriched with a ten-turn dialogue", () => {
    const J5_WEEKS_WRITTEN = 11;
    const written = ALL_BJT_LESSON_UNITS.filter(
      (unit) => unit.levelCode === "J5" && unit.weekNumber <= J5_WEEKS_WRITTEN
    );
    expect(written).toHaveLength(7 * J5_WEEKS_WRITTEN);
    const incomplete = written.filter((unit) => unit.lessonContent.dialogue?.length !== 10);
    expect(incomplete.map((unit) => unit.slug)).toEqual([]);
  });

  it("accepts a lesson exactly 10 points away and rejects one more character", () => {
    for (const target of Object.values(TARGET)) {
      const high = 10 * (target + LIMIT);
      const low = 10 * (target - LIMIT);
      expect(withinLimit({ vietnamese: high, japanese: 1000 - high }, target)).toBe(true);
      expect(withinLimit({ vietnamese: high + 1, japanese: 999 - high }, target)).toBe(false);
      expect(withinLimit({ vietnamese: low, japanese: 1000 - low }, target)).toBe(true);
      expect(withinLimit({ vietnamese: low - 1, japanese: 1001 - low }, target)).toBe(false);
    }
    expect(withinLimit({ vietnamese: 0, japanese: 0 }, TARGET.J1!)).toBe(false);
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
