import { describe, expect, it } from "vitest";

import { PILOT_LESSONS } from "../index.js";
import { levelSummaries, pilotRatios } from "../vietnamese-ratio.js";
import { J3_EXPANSION } from "./index.js";

const WEEKS = Array.from({ length: 12 }, (_, index) => `w${String(index + 1).padStart(2, "0")}`);
const UNITS = ["l01", "l02", "l03", "l04", "l05", "review", "checkpoint"];
const SLUGS = WEEKS.flatMap((week) => UNITS.map((unit) => `j3-${week}-${unit}`));
const lessons = Object.entries(J3_EXPANSION);

describe("J3 lessons", () => {
  it("has all 84 lessons", () => {
    const written = Object.keys(PILOT_LESSONS).filter((slug) => slug.startsWith("j3-"));
    expect(written.sort()).toEqual([...SLUGS].sort());
  });

  it("gives every dialogue ten turns, with the person in charge as the female voice", () => {
    for (const [slug, { dialogue }] of lessons) {
      expect(dialogue, slug).toHaveLength(10);
      const women = dialogue.filter((turn) => turn.voice === "female");
      expect(new Set(women.map((turn) => turn.speakerJa)), slug).toEqual(new Set(["担当者"]));
    }
  });

  it("addresses the generated part of a lesson to the person in its dialogue", () => {
    for (const [slug, { dialogue, counterpart }] of lessons) {
      const partner = dialogue.find((turn) => turn.voice === "male")!;
      expect(counterpart?.ja ?? "課長", slug).toBe(partner.speakerJa);
    }
  });

  it("uses each word in its own collocation and example", () => {
    for (const [slug, { vocabulary }] of lessons)
      for (const [word, { collocationJa, exampleJa }] of Object.entries(vocabulary)) {
        expect(collocationJa, `${slug} ${word}`).toContain(word);
        expect(exampleJa, `${slug} ${word}`).toContain(word);
      }
  });

  it("repeats no line, example, prompt or model answer", () => {
    const seen = new Map<string, string>();
    const repeated: string[] = [];
    for (const [slug, lesson] of Object.entries(PILOT_LESSONS)) {
      if (!slug.startsWith("j3-")) continue;
      const texts = [
        ...lesson.dialogue.map((turn) => turn.japanese),
        ...Object.values(lesson.vocabulary).map((word) => word.exampleJa),
        ...lesson.productionTasks.flatMap((task) => [task.promptJa, task.modelJa])
      ];
      for (const text of texts) {
        const first = seen.get(text);
        if (first) repeated.push(`${slug} repeats ${first}: ${text}`);
        else seen.set(text, slug);
      }
    }
    expect(repeated).toEqual([]);
  });

  // Coordinator decision: aim for 32% across J3. Review and checkpoint
  // lessons may need more Vietnamese within the original 35 ± 10 range.
  it("limits Vietnamese to 35% on average and 45% per J3 lesson", () => {
    const rows = pilotRatios().filter((row) => row.level === "J3");
    expect(levelSummaries(rows)[0]!.pilotSections).toBeLessThanOrEqual(0.35);
    for (const row of rows) expect(row.pilotSections, row.slug).toBeLessThanOrEqual(0.45);
  });
});
