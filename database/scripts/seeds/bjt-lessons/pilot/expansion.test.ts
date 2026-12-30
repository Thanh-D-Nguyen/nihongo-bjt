import { readdirSync } from "node:fs";

import { describe, expect, it, vi } from "vitest";

import { PILOT_LESSONS, type PilotLesson } from "./index.js";

// The 415 lessons after the pilot: one file per week, so the level lanes never
// edit the same file. A slug in the wrong file, or a misspelt one, would be
// left out of the seed without an error, so every key is checked here.
const weekFiles = readdirSync(new URL(".", import.meta.url), { recursive: true, encoding: "utf8" })
  .filter((path) => /^j\d\/w[^/]*\.ts$/.test(path))
  .map((path) => `./${path}`)
  .sort();
const LEVELS = ["j1", "j2", "j3", "j4", "j5"];
const WEEKS = Array.from({ length: 12 }, (_, index) => `w${String(index + 1).padStart(2, "0")}`);
const UNITS = ["l01", "l02", "l03", "l04", "l05", "review", "checkpoint"];

describe("expansion week files", () => {
  it("has twelve week files for every level", () => {
    expect(weekFiles).toEqual(
      LEVELS.flatMap((level) => WEEKS.map((week) => `./${level}/${week}.ts`))
    );
  });

  it("holds only lessons of its own week, all of them in PILOT_LESSONS", async () => {
    for (const path of weekFiles) {
      const module: Record<string, Record<string, PilotLesson>> = await import(
        new URL(path, import.meta.url).href
      );
      const [, level, week] = /(j\d)\/(w\d\d)/.exec(path)!;
      const name = `${level}_${week}`.toUpperCase();
      expect(Object.keys(module), path).toEqual([name]);
      // w01-l01 is the pilot lesson of the level and stays in ../<level>.ts.
      const own = UNITS.map((unit) => `${level}-${week}-${unit}`).filter(
        (slug) => !slug.endsWith("-w01-l01")
      );
      for (const [slug, lesson] of Object.entries(module[name]!)) {
        expect(own, `${path} ${slug}`).toContain(slug);
        expect(PILOT_LESSONS[slug], `${slug} is wired into PILOT_LESSONS`).toBe(lesson);
      }
    }
  });

  // An empty week file gives the check above nothing to look for, so here every one holds a lesson.
  it("wires every week file into PILOT_LESSONS, also while it is empty", async () => {
    const lessons = Object.fromEntries(
      LEVELS.flatMap((level) => WEEKS.map((week) => [`${level}-${week}-l02`, {} as PilotLesson]))
    );
    const file = (path: string) => new URL(path, import.meta.url).pathname;
    vi.resetModules();
    try {
      for (const [slug, lesson] of Object.entries(lessons)) {
        const [level, week] = slug.split("-") as [string, string];
        vi.doMock(file(`./${level}/${week}.ts`), () => ({
          [`${level}_${week}`.toUpperCase()]: { [slug]: lesson }
        }));
      }
      const fresh = await import("./index.js");
      const unwired = Object.keys(lessons).filter(
        (slug) => fresh.PILOT_LESSONS[slug] !== lessons[slug]
      );
      expect(unwired).toEqual([]);
    } finally {
      for (const path of weekFiles) vi.doUnmock(file(path));
      vi.resetModules();
    }
  });
});
