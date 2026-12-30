import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "../levels/index.js";
import type { ProductionLessonUnit } from "../types.js";
import { PILOT_COMPOUNDS, validatePilotContent } from "./pilot-content-validator.js";

// Random level keys and turns with a fixed seed, so every run checks the same cases.
const HAN = /\p{Script=Han}/u;
const SHARED = Object.entries(PILOT_COMPOUNDS);
/** Letters and kana that no shared word has at its edge. */
const NEW_PARTS = ["食", "堂", "昼", "鍵", "机", "棚", "の", "この", "あと", "お", "は", "って"];
const KANA = [
  ..."あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもらりるれろん"
];

/** mulberry32: numbers from 0 up to 1. */
function randomFrom(seed: number) {
  let state = seed;
  const next = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const below = (n: number) => Math.floor(next() * n);
  return { below, pick: <T>(items: readonly T[]): T => items[below(items.length)]! };
}
type Random = ReturnType<typeof randomFrom>;

const base = ALL_BJT_LESSON_UNITS.find(({ slug }) => slug === "j5-w01-l01")!;
type Turn = { japanese: string; reading: string };

/** The J5 pilot content as later lessons of the level, each with its own first turn. */
const lessons = (turns: Turn[]): ProductionLessonUnit[] =>
  turns.map((turn, i) => ({
    ...base,
    slug: `j5-fuzz-${i}`,
    seedKey: `fuzz:${i}`,
    lessonContent: {
      ...base.lessonContent,
      dialogue: base.lessonContent.dialogue!.map((line, at) => (at ? line : { ...line, ...turn }))
    }
  }));

const CODES = ["PILOT_LEVEL_READING", "PILOT_DIALOGUE_READING"];

/** The level keys that are reported, and the turns whose reading is. */
function check(turns: Turn[], J5: Record<string, string>) {
  const issues = validatePilotContent(lessons(turns), { J5 });
  const reported = new Set(issues.map(({ seedKey }) => seedKey));
  expect(issues.filter(({ code }) => !CODES.includes(code))).toEqual([]);
  return {
    keys: issues.flatMap(({ message }) => /^J5 reading "(.*?)"/u.exec(message)?.[1] ?? []),
    turns: turns.filter((_, i) => reported.has(`fuzz:${i}`))
  };
}

/** Kana as written, one to three random kana for each kanji. */
const anyReading = (word: string, { below, pick }: Random) =>
  [...word]
    .map((c) => (HAN.test(c) ? Array.from({ length: 1 + below(3) }, () => pick(KANA)).join("") : c))
    .join("");

const CASES = 1000;
/** Distinct cases of one kind. */
function distinct<T>(make: () => [string, T] | undefined): Map<string, T> {
  const cases = new Map<string, T>();
  for (let tries = 0; cases.size < CASES && tries < CASES * 40; tries++) {
    const made = make();
    if (made && !cases.has(made[0])) cases.set(...made);
  }
  return cases;
}

describe("fuzz: level keys that cross a shared word", () => {
  const parts = (random: Random) =>
    Array.from({ length: 1 + random.below(2) }, () => random.pick(NEW_PARTS)).join("");
  /** Each kind makes a key from a shared word. */
  const kinds: Record<string, (word: string, random: Random) => string | undefined> = {
    "contains the shared word": (word, random) => {
      const [before, after] = random.pick([
        [1, 0],
        [0, 1],
        [1, 1]
      ] as const);
      return (before ? parts(random) : "") + word + (after ? parts(random) : "");
    },
    "is part of the shared word": (word, random) => {
      const start = random.below(word.length);
      const part = word.slice(start, start + 1 + random.below(word.length - start));
      return HAN.test(part) ? part : undefined;
    },
    "overlaps an edge of the shared word": (word, random) => {
      const cut = 1 + random.below(Math.max(1, word.length - 1));
      const atStart = random.below(2) === 1;
      const common = atStart ? word.slice(0, cut) : word.slice(-cut);
      if (!HAN.test(common)) return undefined;
      return atStart ? parts(random) + common : common + parts(random);
    }
  };

  // The shared words have only so many parts, so all of them are used there.
  it.each([
    ["contains the shared word", 1000],
    ["is part of the shared word", 400],
    ["overlaps an edge of the shared word", 1000]
  ])(
    "a key that %s is reported and changes no turn",
    (kind, count) => {
      const random = randomFrom(20261223);
      const keys = distinct(() => {
        const [shared, kana] = random.pick(SHARED);
        const key = kinds[kind]!(shared, random);
        if (!key) return undefined;
        // Half of the keys that are a shared word with new kana have its right reading.
        const right = key.replace(shared, kana);
        const reading = !HAN.test(right) && random.below(2) ? right : anyReading(key, random);
        return [key, { shared, kana, reading }];
      });
      expect(keys.size).toBeGreaterThanOrEqual(count);

      const table = Object.fromEntries([...keys].map(([key, { reading }]) => [key, reading]));
      // Turns where the key would match, with the right and with a wrong reading.
      const turns = [...keys].flatMap(([key, { shared, kana }]) => {
        const lead = /^[ぁ-ゖ]*/u.exec(key)![0];
        const tail = /[ぁ-ゖ]*$/u.exec(key)![0];
        const wrong = kana + random.pick(KANA);
        return [kana, wrong].map((read) => ({
          japanese: `${lead}${shared}${tail}、です。`,
          reading: `${lead}${read}${tail}、です。`
        }));
      });
      const without = check(turns, {});
      const withKeys = check(turns, table);
      expect(new Set(withKeys.keys)).toEqual(new Set(keys.keys()));
      expect(withKeys.turns).toEqual(without.turns);
      // The control: the right half passes and the wrong half does not.
      expect(without.turns).toEqual(turns.filter((_, i) => i % 2 === 1));
    },
    30_000
  );
});

describe("fuzz: turns with overlapping shared words", () => {
  type Chain = { japanese: string; reading: string; common: string[]; last: [string, string] };
  const words = SHARED.filter(
    ([word]) => [...word].length > 1 && [...word].every((c) => HAN.test(c))
  );

  /** The chain with one more word, or undefined when the two do not share one reading. */
  function extend(chain: Chain, [word, kana]: [string, string], size: number): Chain | undefined {
    const [last, lastKana] = chain.last;
    if (size >= last.length || size >= word.length) return undefined;
    if (!last.endsWith(word.slice(0, size))) return undefined;
    const common = Array.from({ length: kana.length }, (_, i) => kana.slice(0, i + 1)).filter(
      (part) =>
        lastKana.endsWith(part) &&
        part.length >= size &&
        lastKana.length - part.length >= last.length - size &&
        kana.length - part.length >= word.length - size
    );
    if (common.length !== 1) return undefined;
    return {
      japanese: chain.japanese + word.slice(size),
      reading: chain.reading + kana.slice(common[0]!.length),
      common: [...chain.common, common[0]!],
      last: [word, kana]
    };
  }
  const start = (word: [string, string]): Chain => ({
    japanese: word[0],
    reading: word[1],
    common: [],
    last: word
  });
  const longer = (chain: Chain) =>
    words.flatMap((word) => [1, 2, 3].flatMap((size) => extend(chain, word, size) ?? []));
  const pairs = words.flatMap((word) => longer(start(word)));
  // Words that overlap in one more word (合意 + 意思決定 + 定例会議).
  const chains = [...pairs, ...pairs.flatMap(longer)].filter(
    ({ japanese }) => !words.some(([word]) => word === japanese)
  );

  it("the shared readings have overlapping words to test with", () => {
    const readings = new Map(chains.map(({ japanese, reading }) => [japanese, reading]));
    expect(readings.get("開発部長")).toBe("かいはつぶちょう");
    expect(readings.get("各部門横断")).toBe("かくぶもんおうだん");
    expect(chains.length).toBeGreaterThan(40);
  });

  it("the right reading passes, and a repeated, added or missing kana does not", () => {
    const random = randomFrom(420);
    const cases = distinct(() => {
      const picked = Array.from({ length: 1 + random.below(3) }, () => random.pick(chains));
      const glue = picked.map(() => random.pick(["の", "と", "も、", "や"]));
      const say = (read: string[]) => read.map((part, i) => part + glue[i]).join("") + "です。";
      const right = picked.map(({ reading }) => reading);
      const at = random.below(picked.length);
      const { common, reading } = picked[at]!;
      const change = (read: string) => say(right.map((part, i) => (i === at ? read : part)));
      const twice = random.pick(common);
      const cut = 1 + random.below(reading.length);
      // The common part a second time, where the two words meet.
      const meet = reading.indexOf(twice) + twice.length;
      return [
        say(picked.map(({ japanese }) => japanese)),
        {
          right: say(right),
          wrong: {
            repeated: change(reading.slice(0, meet) + twice + reading.slice(meet)),
            separated: change(
              reading.slice(0, meet) + random.pick(KANA) + twice + reading.slice(meet)
            ),
            added: change(reading.slice(0, cut) + random.pick(KANA) + reading.slice(cut)),
            missing: change(reading.slice(0, cut - 1) + reading.slice(cut))
          }
        }
      ];
    });
    expect(cases.size).toBe(CASES);
    const rights = [...cases].map(([japanese, { right }]) => ({ japanese, reading: right }));
    const wrongs = [...cases].flatMap(([japanese, { wrong }]) =>
      Object.values(wrong).map((reading) => ({ japanese, reading }))
    );
    expect(wrongs).toHaveLength(4 * CASES);
    expect(check(rights, {}).turns).toEqual([]);
    expect(check(wrongs, {}).turns).toEqual(wrongs);
    // As level keys the same words are reported, whatever the reading, and help no turn.
    const keys = Object.fromEntries(
      chains.map(({ japanese, reading }) => [japanese, reading + "あ"])
    );
    const withKeys = check(wrongs, keys);
    expect(new Set(withKeys.keys)).toEqual(new Set(Object.keys(keys)));
    expect(withKeys.turns).toEqual(wrongs);
  }, 30_000);
});
