import type { FocusSeed, LevelBlueprint, WeekSeed } from "../types.js";

export const BLANK = "＿＿＿＿";

/** Trims a Vietnamese fragment so it can sit inside a sentence: no trailing stop, no capital start. */
export function clause(text: string): string {
  const trimmed = text.trim().replace(/[.。!！?？;；]+$/u, "");
  const [first = "", second = ""] = Array.from(trimmed);
  if (first && first !== first.toLowerCase() && second && second === second.toLowerCase())
    return first.toLowerCase() + trimmed.slice(first.length);
  return trimmed;
}

/** Turns a fragment into one Vietnamese sentence: capital start and exactly one closing stop. */
export function sentence(text: string): string {
  const trimmed = text.trim().replace(/[.。]+$/u, "");
  const first = Array.from(trimmed)[0] ?? "";
  const body = first.toUpperCase() + trimmed.slice(first.length);
  return /[!?！？]$/u.test(body) ? body : `${body}.`;
}

export interface SceneRoles {
  speakerJa: string;
  speakerVi: string;
  counterpartJa: string;
  counterpartVi: string;
}

export function sceneRoles(blueprint: LevelBlueprint, week: WeekSeed): SceneRoles {
  return {
    speakerJa: blueprint.speakerRoleJa,
    speakerVi: blueprint.speakerRoleVi,
    counterpartJa: week.counterpartRoleJa ?? blueprint.counterpartRoleJa,
    counterpartVi: week.counterpartRoleVi ?? blueprint.counterpartRoleVi
  };
}

/** Who says the focus line and who answers it. */
export function lineOwners(roles: SceneRoles, focus: FocusSeed) {
  const counterpartSays = focus.saidBy === "counterpart";
  return {
    phraseJa: counterpartSays ? roles.counterpartJa : roles.speakerJa,
    phraseVi: counterpartSays ? roles.counterpartVi : roles.speakerVi,
    replyJa: counterpartSays ? roles.speakerJa : roles.counterpartJa,
    replyVi: counterpartSays ? roles.speakerVi : roles.counterpartVi
  };
}

const K = "\\p{Script=Han}";
const NOUN_END = `[${K}\\p{Script=Katakana}ー0-9A-Z]`;

/**
 * Plain-form (casual) rewrites that are real Japanese but too familiar for the business
 * relationships in these lessons. Only endings that convert safely are listed; anything else
 * returns null so a lesson never shows a made-up verb form.
 */
// Two-kanji verbs that end in す are godan (見直す), not noun + する, so 見直します
// must not become 見直する.
const GODAN_SU =
  "(?:見直|取消|引越|呼出|書直|作直|打出|差出|貸出|持出|見出|言直|問直|繰返|引出|取出)";

const CASUAL_RULES: Array<[RegExp, string]> = [
  [/おはようございます。$/u, "おはよう。"],
  [/ありがとうございます。$/u, "ありがとう。"],
  [/申し訳(?:ありません|ございません)。$/u, "ごめん。"],
  [/お疲れ様です。$/u, "お疲れ。"],
  [/お先に失礼します。$/u, "お先に。"],
  [/いかがでしょうか。$/u, "どう？"],
  [/いらっしゃいませ。$/u, "いらっしゃい。"],
  [/お願い(?:いた)?します。$/u, "頼む。"],
  [/お待ちください。$/u, "待って。"],
  [/てください。$/u, "て。"],
  [/でください。$/u, "で。"],
  [/ていただけますか。$/u, "てもらえる？"],
  [/てもらえますか。$/u, "てもらえる？"],
  [/ですか。$/u, "？"],
  [/でしょうか。$/u, "？"],
  [new RegExp(`(?<=${NOUN_END})です。$`, "u"), "だ。"],
  [new RegExp(`(?<=${NOUN_END})ですね。$`, "u"), "だね。"],
  [/ありません。$/u, "ない。"],
  [/あります。$/u, "ある。"],
  [/ていません。$/u, "ていない。"],
  [/ています。$/u, "ている。"],
  [/ております。$/u, "ている。"],
  [new RegExp(`(?<=${K}{2})(?<!${GODAN_SU})します。$`, "u"), "する。"],
  [new RegExp(`(?<=${K}{2})(?<!${GODAN_SU})しました。$`, "u"), "した。"],
  [new RegExp(`(?<=${K}{2})(?<!${GODAN_SU})しますか。$`, "u"), "する？"]
];

// A rewrite that keeps a humble お／ご verb (ご提案する, ご案内する) is not plain speech either.
const STILL_POLITE =
  /です|ます|でしょう|ございます|いただ|おります|いかが|につきまして|致し|いたし|[ごお]\p{Script=Han}+する/u;

export function casualForm(phraseJa: string): string | null {
  for (const [pattern, replacement] of CASUAL_RULES)
    if (pattern.test(phraseJa)) {
      const casual = phraseJa.replace(pattern, replacement);
      // A rewrite that leaves a polite form behind (〜いただけます？, 〜につきまして) is
      // not a plain-form error, so the line gets no register variant.
      return casual === phraseJa || STILL_POLITE.test(casual) ? null : casual;
    }
  return null;
}

/** A focus can carry a register error only when the learner says it and a safe plain form exists. */
export function hasRegisterVariant(focus: FocusSeed): boolean {
  return focus.saidBy !== "counterpart" && casualForm(focus.phraseJa) !== null;
}

/**
 * Whether a text gives away a line, also when reworded around it: the scene
 * データ確認に時間がかかり reveals 確認に時間がかかっています。, 担当者は席を外しています
 * reveals 田中は席を外しています。, and the reply 火曜日は午後なら空いています。 reveals
 * 火曜日は空いていますか。 Walks the line and covers every run that the text also contains
 * (three or more characters, or two when they include kanji or katakana, such as 研修); the line counts as revealed when those runs cover at least
 * 60% of it.
 */
/** Length of the longest run of the line, holding two or more kanji or katakana, found in the text. */
function longestShared(line: string, text: string): number {
  let best = 0;
  for (let start = 0; start < line.length; start += 1)
    for (let end = start + best + 1; end <= line.length; end += 1) {
      const run = line.slice(start, end);
      if (!text.includes(run)) break;
      if ((run.match(/[^\p{Script=Hiragana}ー]/gu) ?? []).length >= 2) best = end - start;
    }
  return best;
}

export function revealsLine(text: string, phraseJa: string): boolean {
  const strip = (value: string) => value.replace(/[。、！？「」\s]/gu, "");
  const line = strip(phraseJa);
  const haystack = strip(text);
  if (line.length === 0) return false;
  let covered = 0;
  let position = 0;
  while (position < line.length) {
    let length = 0;
    while (
      position + length < line.length &&
      haystack.includes(line.slice(position, position + length + 1))
    )
      length += 1;
    const run = line.slice(position, position + length);
    if (length >= 3 || (length === 2 && /[^\p{Script=Hiragana}]/u.test(run))) {
      covered += length;
      position += length;
    } else position += 1;
  }
  if (covered / line.length >= 0.6) return true;
  // One long verbatim chunk with content in it (流出の有無は未確定, 受付へ届けます) gives the
  // answer away however long the rest of the line is.
  // The stock email closing よろしくお願いします says nothing about the answer.
  const words = haystack.replaceAll("よろしくお願いします", "");
  if (longestShared(line, words) >= 5) return true;
  // A reworded line that reuses three or more of the text's content words (原稿, 承認, 公開)
  // is recognisable too.
  // Words are read as two-character pieces of kanji or katakana runs (公開価格 → 公開, 開価,
  // 価格), so a compound split differently in the text still counts.
  const terms = (line.match(/[\p{Script=Han}\p{Script=Katakana}ー]{2,}/gu) ?? []).flatMap((run) =>
    Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2))
  );
  const reused = terms.filter((term) => words.includes(term)).length;
  if (reused >= 3 && reused / terms.length >= 0.6) return true;
  // Kana endings dilute the run share (古い単価を使ってしまいました vs 古い単価を入力し), so
  // also compare the content bigrams: pairs that hold a kanji or katakana character.
  const bigrams = Array.from({ length: Math.max(0, line.length - 1) }, (_, i) =>
    line.slice(i, i + 2)
  ).filter((bigram) => /[^\p{Script=Hiragana}ー]/u.test(bigram));
  if (bigrams.length < 4) return false;
  return bigrams.filter((bigram) => words.includes(bigram)).length / bigrams.length >= 0.6;
}
