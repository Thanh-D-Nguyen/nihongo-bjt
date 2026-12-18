import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "./levels/index.js";

// Report #6: lesson addresses must describe the lesson. The first five lessons
// of every level used to keep topic names from an older curriculum
// (j5-03-email-writing was "Tôi đến từ Việt Nam").
describe("BJT lesson slugs (report #6)", () => {
  it("names every unit by level, week and position", () => {
    const bad = ALL_BJT_LESSON_UNITS.filter(
      (unit) => !/^(j[1-5]|j1plus)-w\d\d-(l\d\d|review|checkpoint)$/.test(unit.slug)
    ).map((unit) => unit.slug);
    expect(bad, "slugs outside the week/lesson pattern").toEqual([]);
  });

  it("gives week 1 lessons 1-5 the same pattern as later weeks", () => {
    const week1 = ALL_BJT_LESSON_UNITS.filter((unit) => unit.weekNumber === 1 && unit.unitType === "lesson")
      .map((unit) => unit.slug)
      .filter((slug) => slug.startsWith("j5-"));
    expect(week1).toEqual(["j5-w01-l01", "j5-w01-l02", "j5-w01-l03", "j5-w01-l04", "j5-w01-l05"]);
  });
});
