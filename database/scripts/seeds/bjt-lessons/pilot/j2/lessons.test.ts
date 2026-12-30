import { describe, expect, it } from "vitest";

import { J2_BLUEPRINT } from "../../levels/j2/curriculum.js";
import { PILOT_LESSONS } from "../index.js";
import { J2_EXPANSION } from "./index.js";

const WEEKS = Array.from({ length: 12 }, (_, index) => `w${String(index + 1).padStart(2, "0")}`);
const UNITS = ["l01", "l02", "l03", "l04", "l05", "review", "checkpoint"];
const SLUGS = WEEKS.flatMap((week) => UNITS.map((unit) => `j2-${week}-${unit}`));
const lessons = Object.entries(J2_EXPANSION);

describe("J2 lessons", () => {
  it("has all 84 lessons", () => {
    const written = Object.keys(PILOT_LESSONS).filter((slug) => slug.startsWith("j2-"));
    expect(written.sort()).toEqual([...SLUGS].sort());
  });

  it("gives every dialogue ten turns, with the person in charge as the male voice", () => {
    for (const [slug, { dialogue }] of lessons) {
      expect(dialogue, slug).toHaveLength(10);
      expect(
        dialogue.map(({ voice }) => voice),
        slug
      ).toEqual(Array.from({ length: 10 }, (_, i) => (i % 2 === 0 ? "female" : "male")));
      const leaders = dialogue.filter((turn) => turn.voice === "male");
      expect(new Set(leaders.map((turn) => turn.speakerJa)), slug).toEqual(
        new Set(["プロジェクトリーダー"])
      );
    }
  });

  it("uses the spoken focus of each new teaching unit", () => {
    for (const [slug, { dialogue }] of lessons) {
      const match = /^j2-w(\d+)-l(\d+)$/.exec(slug);
      if (!match) continue;
      const week = J2_BLUEPRINT.weeks[Number(match[1]) - 1]!;
      const phrase = week.focuses[Number(match[2]) - 1]!.phraseJa;
      // The phrase as written. Only 一五％ is spelt out: a voice could read it いちご.
      const spoken = phrase.replace("一五％", "十五パーセント");
      expect(
        dialogue.some(({ japanese }) => japanese.includes(spoken)),
        slug
      ).toBe(true);
    }
  });

  it("addresses the generated part of a lesson to the person in its dialogue", () => {
    for (const [slug, { dialogue, counterpart }] of lessons) {
      const partner = dialogue.find((turn) => turn.voice === "female")!;
      expect(counterpart?.ja ?? "部門長", slug).toBe(partner.speakerJa);
    }
  });

  it("uses each word in its own collocation and example", () => {
    for (const [slug, { vocabulary }] of lessons)
      for (const [word, { collocationJa, exampleJa }] of Object.entries(vocabulary)) {
        expect(collocationJa, `${slug} ${word}`).toContain(word);
        expect(exampleJa, `${slug} ${word}`).toContain(word);
      }
  });

  it("translates every phrase of a collocation", () => {
    for (const [slug, { vocabulary }] of lessons)
      for (const [word, { collocationJa, collocationVi }] of Object.entries(vocabulary))
        expect(collocationVi.split(" / "), `${slug} ${word}`).toHaveLength(
          collocationJa.split("／").length
        );
  });

  it("reads 本日中 like 当日中 and 今月中 in every level", () => {
    const turns = Object.values(PILOT_LESSONS)
      .flatMap(({ dialogue }) => dialogue)
      .filter(({ japanese }) => japanese.includes("本日中"));
    expect(turns.length).toBeGreaterThan(0);
    for (const { japanese, reading } of turns)
      expect(reading, japanese).toContain("ほんじつちゅう");
  });

  it("explains and contrasts each grammar point anew in every lesson", () => {
    const texts = lessons.flatMap(([, { grammar }]) =>
      Object.values(grammar).flatMap(({ structureJa, contrastJa }) => [structureJa, contrastJa])
    );
    expect(new Set(texts).size).toBe(texts.length);
    // A frame with one swapped noun phrase is no new contrast either.
    const frames = lessons.flatMap(([, { grammar }]) =>
      Object.values(grammar).map(({ contrastJa }) => contrastJa.match(/（[^）]*）/gu)!.join(""))
    );
    expect(new Set(frames).size).toBe(frames.length);
  });

  it("repeats no line, example, prompt or model answer", () => {
    const seen = new Map<string, string>();
    const repeated: string[] = [];
    for (const [slug, lesson] of Object.entries(PILOT_LESSONS)) {
      if (!slug.startsWith("j2-")) continue;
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
});
