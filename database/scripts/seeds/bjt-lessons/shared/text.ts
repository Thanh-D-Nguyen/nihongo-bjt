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

const STILL_POLITE =
  /です|ます|でしょう|ございます|いただ|おります|いかが|につきまして|致し|いたし/u;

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
 * Whether a text gives away a line, also in another conjugation: データ確認に時間がかかり
 * reveals 確認に時間がかかっています。, and はい、九時開始で合っています。 reveals
 * 九時開始で合っていますか。 Only the inflected tail (up to four characters) may differ.
 */
export function revealsLine(text: string, phraseJa: string): boolean {
  const core = phraseJa.replace(/[。！？]$/u, "");
  const stem = core.slice(0, Math.max(4, core.length - 4));
  return text.includes(stem);
}
