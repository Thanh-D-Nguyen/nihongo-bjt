import { describe, expect, it } from "vitest";

import { countCharacters, pilotRatios, pilotSectionValues, ratio } from "./vietnamese-ratio.js";

// WEB-648 pilot standard: the Vietnamese share of the pilot sections tracks
// the level target (J5 60% → J1 15%, ±10 points), and the whole lesson payload
// gets less Vietnamese than before the pilot and less at every higher level.
const TARGET: Record<string, number> = {
  "j5-w01-l01": 0.6,
  "j4-w01-l01": 0.5,
  "j3-w01-l01": 0.35,
  "j2-w01-l01": 0.25,
  "j1-w01-l01": 0.15
};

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

  it("keeps each pilot lesson's pilot sections within 10 points of the level target", () => {
    for (const row of pilotRatios()) {
      const target = TARGET[row.slug];
      expect(target, row.slug).toBeDefined();
      expect(
        Math.abs(row.pilotSections - target!),
        `${row.slug} ${row.pilotSections}`
      ).toBeLessThanOrEqual(0.1);
    }
  });

  it("lowers the payload Vietnamese below the generated base and level by level", () => {
    const rows = pilotRatios();
    expect(rows.map((row) => row.slug)).toEqual(Object.keys(TARGET));
    for (const row of rows) expect(row.payload, row.slug).toBeLessThan(row.before);
    for (let index = 1; index < rows.length; index += 1)
      expect(rows[index]!.payload, rows[index]!.slug).toBeLessThan(rows[index - 1]!.payload);
  });
});
