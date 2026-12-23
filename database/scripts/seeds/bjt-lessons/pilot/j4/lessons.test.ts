import { describe, expect, it } from "vitest";

import { J4_BLUEPRINT } from "../../levels/j4/curriculum.js";
import { J4_EXPANSION } from "./index.js";

describe("J4 lessons", () => {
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
