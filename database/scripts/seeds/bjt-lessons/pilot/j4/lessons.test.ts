import { describe, expect, it } from "vitest";

import { J4_BLUEPRINT } from "../../levels/j4/curriculum.js";
import { PILOT_LESSONS } from "../index.js";
import { J4_EXPANSION } from "./index.js";

describe("J4 lessons", () => {
  it("gives each lesson distinct grammar examples, contrasts and pitfalls", () => {
    const seen = new Map<string, string>();
    const repeated: string[] = [];
    for (const [slug, lesson] of Object.entries(PILOT_LESSONS)) {
      if (!slug.startsWith("j4-")) continue;
      for (const note of Object.values(lesson.grammar)) {
        // Compare the sentences separately so changing only half a pair cannot hide a copy.
        const sentences = [...note.structureJa.split("例：").slice(1), note.contrastJa]
          .flatMap((text) => text.split(/[。？！／]/))
          .map((text) => text.trim())
          .filter(Boolean);
        for (const text of [...Object.values(note), ...sentences]) {
          const first = seen.get(text);
          if (first && first !== slug) repeated.push(`${slug} repeats ${first}: ${text}`);
          else seen.set(text, slug);
        }
      }
    }
    expect(repeated).toEqual([]);
    for (const [slug, lesson] of Object.entries(J4_EXPANSION)) {
      for (const note of Object.values(lesson.grammar)) {
        expect(note.structureJa, slug).toMatch(/例：[^。？！／]+[。？！]/);
      }
    }
  });

  it("says every target phrase as the curriculum writes it", () => {
    const missing = J4_BLUEPRINT.weeks.flatMap(({ week, focuses }) =>
      focuses.flatMap(({ phraseJa }, index) => {
        const slug = `j4-w${String(week).padStart(2, "0")}-l0${index + 1}`;
        const lesson = J4_EXPANSION[slug];
        // j4-w01-l01 is the pilot lesson, kept in ../j4.ts.
        if (!lesson) return slug === "j4-w01-l01" ? [] : [`${slug}: no lesson`];
        return lesson.dialogue.some(({ japanese }) => japanese.includes(phraseJa))
          ? []
          : [`${slug}: ${phraseJa}`];
      })
    );
    expect(missing).toEqual([]);
  });
});
