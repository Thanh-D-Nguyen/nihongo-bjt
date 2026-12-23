import { describe, expect, it } from "vitest";

import { ALL_BJT_LESSON_UNITS } from "../levels/index.js";
import type { ProductionLessonUnit } from "../types.js";
import { validateBjtLessons } from "./index.js";
import { validatePilotContent } from "./pilot-content-validator.js";

const unit = (slug: string) => ALL_BJT_LESSON_UNITS.find((item) => item.slug === slug)!;
const pilot = unit("j5-w01-l01");
const lesson = pilot.lessonContent;
const dialogue = lesson.dialogue!;
const tasks = lesson.productionTasks!;

// Exercise malformed JSON through the same validation chain as the seed.
function codes(changes: Record<string, unknown>) {
  const broken = { ...pilot, lessonContent: { ...lesson, ...changes } } as ProductionLessonUnit;
  return validateBjtLessons([broken]).errors.map(({ code }) => code);
}

function changeTurn(changes: Record<string, unknown>, index = 0) {
  return { dialogue: dialogue.map((turn, i) => (i === index ? { ...turn, ...changes } : turn)) };
}

/** The J5 pilot content as a later lesson of the level, with its first turn changed. */
const expansion = (changes: Record<string, unknown>) => [
  { ...pilot, slug: "j5-w01-l02", lessonContent: { ...lesson, ...changeTurn(changes) } }
];

/** Each issue as its code and what it names: the level key or the turn. */
const readingIssues = (units: ProductionLessonUnit[], J5: Record<string, string>) =>
  validatePilotContent(units, { J5 }).map(({ code, message }) => [
    code,
    code === "PILOT_LEVEL_READING"
      ? /^J5 reading "(.*?)"/u.exec(message)?.[1]
      : message.split(" ")[0]
  ]);

describe("pilot content validation", () => {
  it.each(["j5", "j4", "j3", "j2", "j1"])(
    "requires enrichment on the designated %s slug",
    (level) => {
      const designated = unit(level + "-w01-l01");
      // J1+ has no enrichment lane, so this lesson stays without any.
      const plain = unit("j1plus-w01-l02");
      const stripped = { ...designated, lessonContent: plain.lessonContent };
      expect(validatePilotContent([plain])).toEqual([]);
      expect(validatePilotContent([stripped]).map(({ code }) => code)).toEqual(
        expect.arrayContaining([
          "PILOT_DIALOGUE_TURNS",
          "PILOT_PRODUCTION_TASKS",
          "PILOT_VOCABULARY_ENRICHMENT",
          "PILOT_GRAMMAR_ENRICHMENT"
        ])
      );
    }
  );

  it("reports a missing lesson document before the curriculum checks traverse it", () => {
    const broken = { ...pilot, lessonContent: null } as unknown as ProductionLessonUnit;
    expect(validateBjtLessons([broken]).errors.map(({ code }) => code)).toContain("PILOT_CONTENT");
  });

  it.each([
    {},
    { ...lesson.workplaceScenario, contextJa: 42 },
    { ...lesson.workplaceScenario, desiredOutcomeVi: null }
  ])("reports an incomplete workplace scenario without throwing (case %#)", (workplaceScenario) => {
    const broken = {
      ...pilot,
      lessonContent: { ...lesson, workplaceScenario }
    } as unknown as ProductionLessonUnit;
    expect(() => validateBjtLessons([broken])).not.toThrow();
    expect(codes({ workplaceScenario })).toContain("THIN_SCENARIO");
  });

  it("rejects a token reading for a long kanji phrase", () => {
    expect(codes(changeTurn({ japanese: "技術開発部長", reading: "あ" }))).toContain(
      "PILOT_DIALOGUE_READING"
    );
  });

  it("rejects a plausible reading when the compound has no reference", () => {
    expect(
      codes(
        changeTurn({ japanese: "技術開発部長です。", reading: "ぎじゅつかいはつぶちょうです。" })
      )
    ).toContain("PILOT_DIALOGUE_READING");
  });

  it("reads a compound from the readings of the lesson's own level only", () => {
    const turn = {
      japanese: "技術開発部長が来たそうです。",
      reading: "ぎじゅつかいはつぶちょうがきたそうです。"
    };
    const lessons = expansion(turn);
    const readings = { 技術開発部長: "ぎじゅつかいはつぶちょう", 来た: "きた" };
    expect(validatePilotContent(lessons, { J5: readings })).toEqual([]);
    expect(validatePilotContent(lessons, { J4: readings }).map(({ code }) => code)).toEqual([
      "PILOT_DIALOGUE_READING"
    ]);
  });

  it("prefers the longer form when a level reading extends a shared one", () => {
    // The shared readings have 大人 and 方; a level may add a form with kana.
    const turn = { japanese: "行く方がいいです。", reading: "いくほうがいいです。" };
    const readings = { 行く: "いく", 方が: "かたが", 方がいい: "ほうがいい" };
    expect(validatePilotContent(expansion(turn), { J5: readings })).toEqual([]);
  });

  it("reports a level reading that replaces a shared one", () => {
    const wrong = expansion({ japanese: "悪化します。", reading: "あかします。" });
    expect(readingIssues(wrong, { 悪化: "あか" })).toEqual([
      ["PILOT_LEVEL_READING", "悪化"],
      ["PILOT_DIALOGUE_READING", "dialogue[0]"]
    ]);
    // The shared reading still decides, and repeating it is no conflict.
    const right = expansion({ japanese: "悪化します。", reading: "あっかします。" });
    expect(readingIssues(right, { 悪化: "あか" })).toEqual([["PILOT_LEVEL_READING", "悪化"]]);
    expect(readingIssues(right, { 悪化: "あっか" })).toEqual([]);
  });

  it("reports a longer level key that hides a shared reading", () => {
    const japanese = "新入社員の方ですか。";
    const wrong = expansion({ japanese, reading: "しゃいんのかたですか。" });
    expect(readingIssues(wrong, { 新入社員の: "しゃいんの" })).toEqual([
      ["PILOT_LEVEL_READING", "新入社員の"],
      ["PILOT_DIALOGUE_READING", "dialogue[0]"]
    ]);
    for (const [word, reading] of [
      ["新入社員教育", "しゃいんきょういく"],
      ["会議室", "かいきしつ"],
      ["この大人", "このこども"],
      ["新しい案", "しんしいあん"]
    ] as const)
      expect(readingIssues([pilot], { [word]: reading }), word).toEqual([
        ["PILOT_LEVEL_READING", word]
      ]);
  });

  it("accepts a longer level key that keeps or voices the shared reading", () => {
    const readings = {
      新入社員の: "しんにゅうしゃいんの",
      営業部長: "えいぎょうぶちょう",
      株式会社: "かぶしきがいしゃ",
      // One kanji has several readings; the kana after it decides.
      話す: "はなす",
      行く: "いく"
    };
    expect(readingIssues([pilot], readings)).toEqual([]);
  });

  it("reports a longer level key that adds, drops, swaps or voices a shared reading", () => {
    // Without the key each of these turns is an error, so the key may not make it pass.
    for (const [word, reading] of [
      ["悪化した", "あっかかした"],
      ["悪化のため", "あっかかのため"],
      ["悪化が悪化", "あっかがあか"],
      ["悪化が悪化", "あかがあっか"],
      ["会議の資料", "しりょうのかいぎ"],
      ["会議と会議の資料", "かいぎとしりょうのしりょう"],
      ["会議の資料", "かいぎのしりょうう"],
      ["会議資料の", "かいぎいしりょうの"],
      ["新入社員の", "じんにゅうしゃいんの"],
      ["会社の", "がいしゃの"],
      ["営業会議の", "えいぎょうがいぎの"],
      ["営業部長", "えいぎょうぶあ"]
    ] as const) {
      const turn = { japanese: `${word}です。`, reading: `${reading}です。` };
      expect(readingIssues(expansion(turn), {}), word).toEqual([
        ["PILOT_DIALOGUE_READING", "dialogue[0]"]
      ]);
      expect(readingIssues(expansion(turn), { [word]: reading }), word).toEqual([
        ["PILOT_LEVEL_READING", word],
        ["PILOT_DIALOGUE_READING", "dialogue[0]"]
      ]);
    }
  });

  it("accepts a longer level key that reads every shared word in its place", () => {
    const readings = {
      悪化した: "あっかした",
      悪化が悪化: "あっかがあっか",
      会議の資料: "かいぎのしりょう",
      // Shared words overlap: 営業, 営業部, 部長 and 部門.
      営業部長の: "えいぎょうぶちょうの",
      営業部門の: "えいぎょうぶもんの",
      定例会議室: "ていれいかいぎしつ",
      // 会社 is voiced after some kanji and not after others.
      保険会社の: "ほけんがいしゃの",
      協力会社側: "きょうりょくがいしゃがわ",
      前会社: "ぜんかいしゃ",
      // 上が is no shared word inside 以上.
      以上が: "いじょうが"
    };
    expect(readingIssues([pilot], readings)).toEqual([]);
    const turn = { japanese: "会議の資料です。", reading: "かいぎのしりょうです。" };
    expect(readingIssues(expansion(turn), readings)).toEqual([]);
  });

  it("does not let a level key split a run of kanji", () => {
    const turn = { japanese: "会議の資料です。", reading: "かいぎのありょうです。" };
    expect(readingIssues(expansion(turn), { の資: "のあ", 料: "りょう" })).toEqual([
      ["PILOT_DIALOGUE_READING", "dialogue[0]"]
    ]);
  });

  it.each([
    ["ありがとう", "あ"],
    ["かな(", "かな"],
    ["新(", "しん"],
    ["新.", "しん"],
    ["A社", "えーしゃ"],
    ["新 案", "しんあん"],
    ["", "あ"],
    ["新案", ""],
    ["新案", "新案"],
    ["新案", "shin'an"],
    ["新案", "しん あん"],
    ["新案", "ー"],
    // The kana of a key is read as written.
    ["行く", "いき"],
    ["お金", "かね"]
  ])("reports the malformed level reading %j: %j without throwing", (word, reading) => {
    expect(readingIssues([pilot], { [word]: reading })).toEqual([["PILOT_LEVEL_READING", word]]);
  });

  it("does not let a kana key shorten a kana turn", () => {
    const cut = expansion({ japanese: "ありがとうございます。", reading: "あございます。" });
    expect(readingIssues(cut, { ありがとう: "あ" })).toContainEqual([
      "PILOT_DIALOGUE_READING",
      "dialogue[0]"
    ]);
  });

  it("checks the pilot lesson with the shared readings only", () => {
    // Turn 1 is 新入社員の方ですか。, where 方 is かた.
    const readings = { 方です: "ほうです" };
    expect(readingIssues([pilot], readings)).toEqual([]);
    expect(readingIssues(expansion({}), readings)).toEqual([
      ["PILOT_DIALOGUE_READING", "dialogue[1]"]
    ]);
  });

  // `lesson-audio plan` names and prices a clip by CleanLessonText
  // (apps/api-go/internal/ttsaudio/lesson.go); the manifest uses the text as it is.
  it("reports a turn text that is not what the clip speaks", () => {
    for (const japanese of [
      " おはようございます。",
      "おはようございます。　",
      "（はい。）",
      "はい（笑）。",
      "【電話】はい。",
      "はい。\nおはようございます。",
      "社員：はい。",
      "社員: はい。",
      "営業　部：はい。",
      "10:24 社員：はい。",
      // Go takes "会議は10" for a speaker and speaks only "30です。".
      "会議は10:30です。"
    ])
      expect(codes(changeTurn({ japanese })), japanese).toContain("PILOT_DIALOGUE_CLIP_TEXT");
  });

  it("accepts a turn text that the clip speaks unchanged", () => {
    for (const japanese of [
      "おはようございます。",
      "件名：会議です。",
      "10:30です。",
      "「はい」、そうです。",
      "はい。次の会議：明日です。"
    ])
      expect(codes(changeTurn({ japanese })), japanese).not.toContain("PILOT_DIALOGUE_CLIP_TEXT");
  });

  it("rejects a truncated 新入社員 reading even when the vocabulary agrees", () => {
    const vocabulary = lesson.vocabulary.map((word) =>
      word.japanese === "新入社員" ? { ...word, reading: "しゃいん" } : word
    );
    expect(vocabulary).toContainEqual(
      expect.objectContaining({ japanese: "新入社員", reading: "しゃいん" })
    );
    const reading = dialogue[1]!.reading.replace("しんにゅうしゃいん", "しゃいん");
    expect(codes({ vocabulary, ...changeTurn({ reading }, 1) })).toContain(
      "PILOT_DIALOGUE_READING"
    );
  });

  it("rejects an unknown compound even when the vocabulary supplies its reading", () => {
    const word = {
      ...lesson.vocabulary[0],
      japanese: "技術開発部長",
      reading: "ぎじゅつかいはつぶちょう"
    };
    const vocabulary = [word, ...lesson.vocabulary.slice(1)];
    const turn = { japanese: word.japanese + "です。", reading: word.reading + "です。" };
    expect(codes({ vocabulary, ...changeTurn(turn) })).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([
    ["会議はZoomです。", "かいぎはです。"],
    ["会議はZoomです。", "かいぎはずーむです。"],
    ["AIです。", "です。"],
    ["ＡＩです。", "です。"],
    ["会議は＋です。", "かいぎはです。"],
    ["３枚％です。", "さんまいです。"],
    ["会議は٣です。", "かいぎはです。"]
  ])("rejects an unmapped token in %s with reading %s", (japanese, reading) => {
    expect(codes(changeTurn({ japanese, reading }))).toContain("PILOT_DIALOGUE_READING");
  });

  it("ignores dialogue punctuation and spacing around a supported time", () => {
    const turn = { japanese: "「会議は １０：００ですか？」", reading: "かいぎはじゅうじですか" };
    expect(codes(changeTurn(turn))).not.toContain("PILOT_DIALOGUE_READING");
  });

  it.each(["しゃいん", "にゅうしゃいん"])(
    "rejects the truncated reading %s for 新入社員 in the J5 dialogue",
    (partial) => {
      const reading = dialogue[1]!.reading.replace("しんにゅうしゃいん", partial);
      expect(codes(changeTurn({ reading }, 1))).toContain("PILOT_DIALOGUE_READING");
    }
  );

  it.each([
    ["名前と名前です。", "なまえとなまえです。", "なまえとまえです。"],
    ["こちらは図書館です。", "こちらはとしょかんです。", "こちらはとしょです。"],
    ["今日は明日と違います。", "きょうはあしたとちがいます。", "きょうはあとちがいます。"],
    ["大人です。", "おとなです。", "おです。"]
  ])("checks each compound in %s independently", (japanese, complete, partial) => {
    expect(codes(changeTurn({ japanese, reading: complete }))).not.toContain(
      "PILOT_DIALOGUE_READING"
    );
    expect(codes(changeTurn({ japanese, reading: partial }))).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([
    ["j5", "かた", "か"],
    ["j4", "いっかげつ", "いかつ"],
    ["j5", "えいぎょうぶ", "ぎょうぶ"],
    ["j4", "しゅにん", "にん"],
    ["j3", "かくにん", "にん"],
    ["j2", "かいはつぶ", "かいはつ"],
    ["j1", "けっさいけんげん", "けんげん"]
  ])("rejects a truncated compound outside the %s vocabulary", (level, full, partial) => {
    const original = unit(level + "-w01-l01");
    const content = original.lessonContent;
    const dialogue = content.dialogue!.map((turn) => ({
      ...turn,
      reading: turn.reading.replace(full, partial)
    }));
    const broken = { ...original, lessonContent: { ...content, dialogue } };
    expect(validatePilotContent([broken])).toContainEqual(
      expect.objectContaining({ code: "PILOT_DIALOGUE_READING", seedKey: original.seedKey })
    );
  });

  it("rejects every single-kana deletion across all pilot turns", () => {
    const accepted: string[] = [];
    let turns = 0;
    // The five pilot lessons; the readings of every other lesson are compared the same way.
    for (const level of ["j5", "j4", "j3", "j2", "j1"]) {
      const original = unit(level + "-w01-l01");
      const content = original.lessonContent;
      const lines = content.dialogue ?? [];
      for (const [index, turn] of lines.entries()) {
        turns++;
        for (const { index: pos } of turn.reading.matchAll(/[ぁ-ゖァ-ヺー]/gu)) {
          const reading = turn.reading.slice(0, pos) + turn.reading.slice(pos + 1);
          const dialogue = lines.map((line, i) => (i === index ? { ...line, reading } : line));
          const broken = { ...original, lessonContent: { ...content, dialogue } };
          const issues = validatePilotContent([broken]);
          if (!issues.some(({ code }) => code === "PILOT_DIALOGUE_READING"))
            accepted.push(`${original.slug} dialogue[${index}] at ${pos}`);
        }
      }
    }
    expect(turns).toBe(50);
    expect(accepted).toEqual([]);
  });

  it.each([
    ["1時間です。", "いちじかんです。", "いちじかです。"],
    ["4 時間です。", "よじかんです。", "よじかです。"],
    ["1本です。", "いっぽんです。", "いちほんです。"],
    ["1 本です。", "いっぽんです。", "いちほんです。"],
    ["1 人です。", "ひとりです。", "いちにんです。"],
    ["３　つです。", "みっつです。", "さんつです。"],
    ["6\t分です。", "ろっぷんです。", "ろくふんです。"],
    ["3本です。", "さんぼんです。", "さんほんです。"],
    ["6本です。", "ろっぽんです。", "ろくほんです。"],
    ["300本です。", "さんびゃっぽんです。", "さんびゃくほんです。"],
    ["600本です。", "ろっぴゃっぽんです。", "ろっぴゃくほんです。"],
    ["800本です。", "はっぴゃっぽんです。", "はっぴゃくほんです。"],
    ["300分です。", "さんびゃっぷんです。", "さんびゃくふんです。"],
    ["600分です。", "ろっぴゃっぷんです。", "ろっぴゃくふんです。"],
    ["800分です。", "はっぴゃっぷんです。", "はっぴゃくふんです。"],
    ["4月です。", "しがつです。", "よんがつです。"],
    ["9月20日です。", "くがつはつかです。", "きゅうがつにじゅうにちです。"],
    [
      "2024年7月1日です。",
      "にせんにじゅうよねんしちがつついたちです。",
      "にせんにじゅうよんねんなながついちにちです。"
    ],
    ["会議は10:30です。", "かいぎはじゅうじさんじゅっぷんです。", "かいぎはじゅうさんじゅうです。"],
    ["10:00です。", "じゅうじです。", "じゅうぜろです。"],
    ["０９：０５です。", "くじごふんです。", "くごです。"],
    ["3です。", "さんです。", "です。"],
    ["3つあります。", "みっつあります。", "つあります。"],
    ["２人です。", "ふたりです。", "にんです。"],
    ["資料は3枚です。", "しりょうはさんまいです。", "しりょうはまいです。"],
    ["会議は15時です。", "かいぎはじゅうごじです。", "かいぎはじです。"],
    ["会議は15時です。", "かいぎはじゅうごじです。", "かいぎはごじです。"],
    ["09時05分です。", "くじごふんです。", "くじふんです。"],
    ["4時30分です。", "よじさんじゅっぷんです。", "よじぷんです。"],
    ["合計は800円です。", "ごうけいははっぴゃくえんです。", "ごうけいはえんです。"],
    // Thousands and ten-thousands: a stem ending in ん voices 本 (but よん does not).
    ["3000本です。", "さんぜんぼんです。", "さんぜんほんです。"],
    ["1000本です。", "せんぼんです。", "せんほんです。"],
    ["6000本です。", "ろくせんぼんです。", "ろくせんほんです。"],
    ["8000本です。", "はっせんぼんです。", "はっせんほんです。"],
    ["10000本です。", "いちまんぼんです。", "いちまんほんです。"],
    ["4本です。", "よんほんです。", "よんぼんです。"],
    ["3000分です。", "さんぜんぷんです。", "さんぜんふんです。"],
    ["8000分です。", "はっせんぷんです。", "はっせんふんです。"],
    // Hour zero is read れいじ (canonical form; ぜろじ is not accepted).
    ["会議は00:05です。", "かいぎはれいじごふんです。", "かいぎはぜろじごふんです。"],
    ["00:00です。", "れいじです。", "ぜろじです。"],
    ["00:30です。", "れいじさんじゅっぷんです。", "さんじゅっぷんです。"],
    ["0時です。", "れいじです。", "ぜろじです。"]
  ])("requires the complete numeric reading of %s (case %#)", (japanese, complete, partial) => {
    expect(codes(changeTurn({ japanese, reading: complete }))).not.toContain(
      "PILOT_DIALOGUE_READING"
    );
    expect(codes(changeTurn({ japanese, reading: partial }))).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([
    ["1.5です。", "いちごです。"],
    ["1/2です。", "いちにです。"],
    ["10:60です。", "じゅうろくじゅうです。"],
    ["1〜2です。", "いちにです。"],
    ["1×2です。", "いちにです。"],
    ["1%です。", "いちです。"],
    ["1冊です。", "いちさつです。"],
    ["1 冊です。", "いちさつです。"]
  ])("rejects unsupported numeric notation %s", (japanese, reading) => {
    expect(codes(changeTurn({ japanese, reading }))).toContain("PILOT_DIALOGUE_READING");
  });

  const row = lesson.activities[1]!;
  it.each([
    null,
    false,
    42,
    "invalid",
    [],
    {},
    { ...row, options: [null] },
    ...[
      "prompt",
      "scenarioJa",
      "stimulusText",
      "id",
      "answer",
      "questionType",
      "difficulty"
    ].flatMap((key) =>
      [null, undefined, 1, { toString: false }].map((value) => ({ ...row, [key]: value }))
    ),
    { ...row, options: [{ ...row.options[0], isCorrect: "yes" }] },
    { ...row, options: [{ ...row.options[0], key: {} }] }
  ])("reports a malformed activity without losing valid rows (case %#)", (value) => {
    const activities = lesson.activities.map((row, i) => (i === 1 ? value : row));
    const broken = { ...pilot, lessonContent: { ...lesson, activities } } as ProductionLessonUnit;
    const validate = () => validateBjtLessons([broken]);
    expect(validate).not.toThrow();
    const report = validate();
    expect(report.errors).toContainEqual({
      severity: "error",
      code: "INVALID_ACTIVITY",
      message: expect.stringContaining("activities[1]"),
      level: pilot.levelCode,
      seedKey: pilot.seedKey
    });
    expect(report.levels[pilot.levelCode]?.exerciseCount).toBe(activities.length - 1);
  });

  it("still checks partial enrichment on a regular lesson", () => {
    const plain = unit("j1plus-w01-l02");
    const vocabulary = plain.lessonContent.vocabulary.map((word) => ({
      ...word,
      exampleJa: "例です。"
    }));
    const partial = { ...plain, lessonContent: { ...plain.lessonContent, vocabulary } };
    expect(validatePilotContent([partial]).map(({ code }) => code)).toContain(
      "PILOT_DIALOGUE_TURNS"
    );
  });

  it.each([
    ["dialogue", "invalid", "PILOT_DIALOGUE_TURNS"],
    ["dialogue", [null, ...dialogue.slice(1)], "PILOT_DIALOGUE_TEXT"],
    ["productionTasks", {}, "PILOT_PRODUCTION_TASKS"],
    ["productionTasks", [tasks[0], null], "PILOT_PRODUCTION_TASKS"],
    ["grammar", null, "PILOT_GRAMMAR_ENRICHMENT"],
    ["grammar", [[], lesson.grammar[1]], "PILOT_GRAMMAR_ENRICHMENT"],
    ["vocabulary", "invalid", "PILOT_VOCABULARY_ENRICHMENT"],
    ["vocabulary", [null, ...lesson.vocabulary.slice(1)], "PILOT_VOCABULARY_ENRICHMENT"]
  ] as const)("reports malformed %s without throwing (%#)", (field, value, expected) => {
    expect(codes({ [field]: value })).toContain(expected);
  });

  it.each(["あ", "・", "ー", "おはよう", "おはようございません。", "おはようございますabc", null])(
    "rejects a non-kana, incomplete or mismatched reading %s",
    (reading) => {
      expect(codes(changeTurn({ reading }))).toContain("PILOT_DIALOGUE_READING");
    }
  );

  it.each([
    "おはようございます。のかたですか。",
    "おはようございます。しんにゅうしゃいんのかたです。"
  ])("requires the kanji reading and unchanged kana ending %s", (reading) => {
    expect(codes(changeTurn({ reading }, 1))).toContain("PILOT_DIALOGUE_READING");
  });

  it.each([
    { japanese: "hello" },
    { vietnamese: "こんにちは" },
    { vietnamese: "はい a" },
    { speakerJa: "staff" },
    { speakerVi: "社員" },
    { japanese: "日本語 chào" }
  ])("checks the script of each turn field %j", (change) => {
    expect(codes(changeTurn(change))).toContain("PILOT_DIALOGUE_TEXT");
  });

  it("rejects a changed Vietnamese role for a returning speaker", () => {
    expect(codes(changeTurn({ speakerVi: "Trưởng phòng" }, 2))).toContain(
      "PILOT_DIALOGUE_SPEAKERS"
    );
  });

  it("rejects a Vietnamese label shared by both speakers", () => {
    expect(
      codes({ dialogue: dialogue.map((turn) => ({ ...turn, speakerVi: "Nhân viên" })) })
    ).toContain("PILOT_DIALOGUE_SPEAKERS");
  });

  it("rejects a second speaker distinguished only by trailing spaces in both labels", () => {
    const female = dialogue.find((turn) => turn.voice === "female")!;
    const turns = dialogue.map((turn) =>
      turn.voice === "male"
        ? { ...turn, speakerJa: female.speakerJa + " ", speakerVi: female.speakerVi + " " }
        : turn
    );
    expect(codes({ dialogue: turns })).toContain("PILOT_DIALOGUE_SPEAKERS");
  });

  it("requires distinct Vietnamese labels after normalization", () => {
    const turns = dialogue.map((turn) => ({
      ...turn,
      speakerVi: turn.voice === "male" ? "Ｎhân　　viên" : "Nhân viên"
    }));
    expect(codes({ dialogue: turns })).toContain("PILOT_DIALOGUE_SPEAKERS");
  });

  it("recognizes a returning speaker across width and whitespace variants", () => {
    const turns = dialogue.map((turn, index) => {
      if (turn.voice !== "female") return turn;
      return index === 0
        ? { ...turn, speakerJa: " スタッフ　 Ａ ", speakerVi: " Ｎhân\t  viên " }
        : { ...turn, speakerJa: "スタッフ A", speakerVi: "Nhân viên" };
    });
    expect(
      validatePilotContent([{ ...pilot, lessonContent: { ...lesson, dialogue: turns } }])
    ).toEqual([]);
  });

  it("rejects a returning speaker changing voice", () => {
    expect(codes(changeTurn({ voice: "male" }, 2))).toContain("PILOT_DIALOGUE_VOICES");
  });

  it.each([{ modelJa: "abc" }, { modelVi: "はい" }, { promptJa: "123" }, { promptVi: "…" }])(
    "checks the script of each production field %j",
    (change) => {
      expect(codes({ productionTasks: [{ ...tasks[0], ...change }, tasks[1]] })).toContain(
        "PILOT_PRODUCTION_TASKS"
      );
    }
  );

  it.each([{ exampleJa: "ABC" }, { collocationVi: "仕事" }])("checks vocabulary %j", (change) => {
    expect(
      codes({ vocabulary: [{ ...lesson.vocabulary[0], ...change }, ...lesson.vocabulary.slice(1)] })
    ).toContain("PILOT_VOCABULARY_ENRICHMENT");
  });

  it.each([{ structureJa: "abc" }, { pitfallVi: "です" }])("checks grammar %j", (change) => {
    expect(codes({ grammar: [{ ...lesson.grammar[0], ...change }, lesson.grammar[1]] })).toContain(
      "PILOT_GRAMMAR_ENRICHMENT"
    );
  });
});
