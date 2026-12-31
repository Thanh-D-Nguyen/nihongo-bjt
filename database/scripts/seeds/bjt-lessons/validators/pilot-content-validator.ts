import { createRequire } from "node:module";

import { EXPANSION_READINGS, PILOT_LESSONS } from "../pilot/index.js";
import type { BjtLevel, ProductionLessonUnit, ValidationIssue } from "../types.js";
import { ADDITIONAL_COMPOUNDS } from "./additional-compounds.js";
import { VIETNAMESE_DIACRITICS } from "./content-quality-validator.js";

const VOCABULARY_FIELDS = ["collocationJa", "collocationVi", "exampleJa", "exampleVi"];
const GRAMMAR_FIELDS = ["structureJa", "contrastJa", "contrastVi", "pitfallVi"];
const PRODUCTION_FIELDS = ["promptJa", "promptVi", "modelJa", "modelVi"];
const PILOT_SLUG = /^j[1-5]-w01-l01$/u;
const KANA = /[ぁ-ゖァ-ヺ]/u;
const JAPANESE = /[ぁ-ゖァ-ヺ\p{Script=Han}]/u;
// Unicode punctuation also includes spoken symbols such as % and &.
const SILENT_PUNCTUATION = /[\s、。・「」『』()（）,.!?，．！？…]/gu;

type ReportError = (code: string, message: string) => void;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

// Match lesson-content.ts FINAL_MARK and compatibility forms such as ‼ → !!.
function spansSentences(text: string): boolean {
  const body = text.normalize("NFKC")
    .replace(/(?<=\p{Nd})\.(?=\p{Nd})/gu, "")
    .replace(/[\s。.!?\p{Pe}\p{Pf}"']+$/u, "");
  return /[。.!?]/u.test(body);
}

// Load the HTML parser only for lesson strings containing ruby.
const requireModule = createRequire(import.meta.url);

function hasSharedRuby(value: unknown): boolean {
  if (Array.isArray(value)) return value.some(hasSharedRuby);
  if (isRecord(value)) return Object.values(value).some(hasSharedRuby);
  if (typeof value !== "string" || !/<ruby\b/iu.test(value)) return false;

  const { JSDOM }: { JSDOM: { fragment(html: string): DocumentFragment } } = requireModule("jsdom");
  const fragment = JSDOM.fragment(value);
  // Visit descendants first. Keep inner bases in the parent text but remove
  // each reading and fallback after checking it independently.
  for (const node of [...fragment.querySelectorAll("ruby, ruby rt, ruby rp")].reverse()) {
    if (node.localName !== "rp" && spansSentences(node.textContent)) return true;
    if (node.localName !== "ruby") node.remove();
  }
  return false;
}

// Other curriculum checks traverse these containers unconditionally.
export function hasLessonDocument(unit: ProductionLessonUnit): boolean {
  const content = unit.lessonContent;
  return (
    isRecord(content) &&
    Array.isArray(content.learningObjectives) &&
    Array.isArray(content.activities) &&
    isRecord(content.workplaceScenario)
  );
}

function isJapanese(value: unknown): value is string {
  return (
    typeof value === "string" &&
    JAPANESE.test(value) &&
    !VIETNAMESE_DIACRITICS.test(value.normalize())
  );
}

// Grammar tips can quote Japanese, but must also contain a Latin word.
function isVietnamese(value: unknown): value is string {
  return typeof value === "string" && /\p{Script=Latin}{2,}/u.test(value.normalize());
}

const DIGITS = ["ぜろ", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
const OBJECTS = [
  "",
  "ひとつ",
  "ふたつ",
  "みっつ",
  "よっつ",
  "いつつ",
  "むっつ",
  "ななつ",
  "やっつ",
  "ここのつ"
];

function cardinal(n: number): string {
  if (n < 10) return DIGITS[n]!;
  const place = n >= 10000 ? 10000 : n >= 1000 ? 1000 : n >= 100 ? 100 : 10;
  const count = Math.floor(n / place);
  const unit =
    place === 10000 ? "まん" : place === 1000 ? "せん" : place === 100 ? "ひゃく" : "じゅう";
  const irregular: Record<number, string> = {
    300: "さんびゃく",
    600: "ろっぴゃく",
    800: "はっぴゃく",
    3000: "さんぜん",
    8000: "はっせん"
  };
  const prefix = count === 1 && place !== 10000 ? "" : cardinal(count);
  const head = irregular[count * place] ?? prefix + unit;
  return head + (n % place ? cardinal(n % place) : "");
}

// Expand the number and its counter together before matching literal kana.
// Longer numbers and identifiers with leading zeros are read digit by digit.
const DAYS = [
  "",
  "ついたち",
  "ふつか",
  "みっか",
  "よっか",
  "いつか",
  "むいか",
  "なのか",
  "ようか",
  "ここのか",
  "とおか"
];

function spokenNumber(digits: string, counter: string): string {
  if (digits.length > 8 && counter) return digits;
  if (digits.length > 8 || (!counter && /^0./.test(digits)))
    return Array.from(digits, (d) => DIGITS[Number(d)]).join("") + counter;
  const n = Number(digits);
  const base = cardinal(n);
  switch (counter) {
    case "年":
      return base.replace(/よん$/, "よ") + "ねん";
    case "月":
      if (n < 1 || n > 12) return digits;
      return (n === 4 ? "し" : n === 7 ? "しち" : n === 9 ? "く" : base) + "がつ";
    case "日":
      if (n < 1 || n > 31) return digits;
      if (n === 20) return "はつか";
      if (n === 14 || n === 24) return cardinal(n - 4) + "よっか";
      return DAYS[n] || base.replace(/なな$/, "しち").replace(/きゅう$/, "く") + "にち";
    case "本":
    case "分": {
      const stem = base.replace(
        /(?:いち|ろく|はち|じゅう|[ひびぴ]ゃく)$/,
        (ending) => ending.slice(0, -1) + "っ"
      );
      // A stem ending in ん voices 本 (さんぼん, さんぜんぼん, いちまんぼん); よんほん does not.
      if (counter === "本")
        return stem + (stem.endsWith("っ") ? "ぽん" : /(?<!よ)ん$/.test(stem) ? "ぼん" : "ほん");
      return stem + (/[っん]$/.test(stem) ? "ぷん" : "ふん");
    }
    case "つ":
      return OBJECTS[n] || base + "つ";
    case "人":
      return n === 1 ? "ひとり" : n === 2 ? "ふたり" : base.replace(/よん$/, "よ") + "にん";
    case "時間":
    case "時": {
      const suffix = counter === "時間" ? "じかん" : "じ";
      // Hour zero is 零時 (れいじ), the standard reading; one canonical form is checked.
      if (n === 0) return "れい" + suffix;
      return (
        base
          .replace(/よん$/, "よ")
          .replace(/なな$/, "しち")
          .replace(/きゅう$/, "く") + suffix
      );
    }
    case "枚":
      return base + "まい";
    case "円":
      return base + "えん";
    default:
      return base;
  }
}

// Canonical pilot readings must stay independent of both vocabulary and dialogue.
// Include following kana where they distinguish readings of the same kanji.
// Shared by all levels; new lessons add theirs in ../pilot/<level>/readings.ts,
// which holds only words that share no kanji with a word here (crosses).
export const PILOT_COMPOUNDS: Readonly<Record<string, string>> = {
  ...ADDITIONAL_COMPOUNDS,
  方: "かた",
  働: "はたら",
  初: "はじ",
  願: "ねが",
  呼: "よ",
  来: "き",
  同: "おな",
  前: "まえ",
  話: "はなし",
  話し: "はなし",
  答: "こた",
  一か月: "いっかげつ",
  一つ: "ひとつ",
  私: "わたし",
  早: "はや",
  慣: "な",
  分: "わ",
  何: "なん",
  聞: "き",
  継: "つ",
  受: "う",
  移: "うつ",
  必: "かなら",
  週: "しゅう",
  行: "おこな",
  急: "いそ",
  件: "けん",
  日: "ひ",
  新: "しん",
  新しい: "あたらしい",
  頼: "たの",
  担: "にな",
  任: "まか",
  考: "かんが",
  進: "すす",
  形: "かたち",
  重: "かさ",
  皆さん: "みなさん",
  皆: "みんな",
  悪: "わる",
  固: "かた",
  上: "うえ",
  上が: "あが",
  変: "か",
  人: "ひと",
  責: "せ",
  表: "おもて",
  出: "で",
  出し: "だし",
  通: "とお",
  対: "たい",
  次: "つぎ",
  委: "ゆだ",
  代: "か",
  負: "お",
  厭: "いと",
  起: "お",
  越: "こ",
  隠: "かく",
  知: "し",
  改: "あらた",
  図書館: "としょかん",
  明日: "あした",
  違: "ちが",
  大人: "おとな",
  会議: "かいぎ",
  資料: "しりょう",
  合計: "ごうけい",
  新入社員: "しんにゅうしゃいん",
  部署: "ぶしょ",
  名前: "なまえ",
  田中: "たなか",
  一度: "いちど",
  営業部: "えいぎょうぶ",
  主任: "しゅにん",
  配属: "はいぞく",
  経験: "けいけん",
  指導: "しどう",
  今日: "きょう",
  佐藤: "さとう",
  会社: "かいしゃ",
  事務: "じむ",
  営業: "えいぎょう",
  客様: "きゃくさま",
  電話: "でんわ",
  質問: "しつもん",
  最初: "さいしょ",
  仕事: "しごと",
  頑張: "がんば",
  来週: "らいしゅう",
  一緒: "いっしょ",
  山田商事: "やまだしょうじ",
  課長: "かちょう",
  失礼: "しつれい",
  今月: "こんげつ",
  本件: "ほんけん",
  担当: "たんとう",
  経理部: "けいりぶ",
  異動: "いどう",
  前任者: "ぜんにんしゃ",
  先週引: "せんしゅうひ",
  大阪支社: "おおさかししゃ",
  連絡: "れんらく",
  確認: "かくにん",
  協力会社: "きょうりょくがいしゃ",
  窓口: "まどぐち",
  仕様: "しよう",
  変更: "へんこう",
  相談: "そうだん",
  承知: "しょうち",
  定例: "ていれい",
  先方: "せんぽう",
  遠慮: "えんりょ",
  部長: "ぶちょう",
  本日: "ほんじつ",
  時間: "じかん",
  推進体制: "すいしんたいせい",
  説明: "せつめい",
  今回: "こんかい",
  部門横断: "ぶもんおうだん",
  案件: "あんけん",
  役割: "やくわり",
  全体: "ぜんたい",
  調整役: "ちょうせいやく",
  各部門: "かくぶもん",
  進捗: "しんちょく",
  一元的: "いちげんてき",
  管理: "かんり",
  技術面: "ぎじゅつめん",
  意思決定: "いしけってい",
  権限: "けんげん",
  部門: "ぶもん",
  開発部: "かいはつぶ",
  安心: "あんしん",
  仕様変更: "しようへんこう",
  承認: "しょうにん",
  週次: "しゅうじ",
  定例会議: "ていれいかいぎ",
  責任者: "せきにんしゃ",
  合意: "ごうい",
  想定: "そうてい",
  責任範囲: "せきにんはんい",
  部分: "ぶぶん",
  文書: "ぶんしょ",
  明確: "めいかく",
  一覧: "いちらん",
  作成: "さくせい",
  全面的: "ぜんめんてき",
  協力: "きょうりょく",
  着任早々: "ちゃくにんそうそう",
  情報: "じょうほう",
  共有: "きょうゆう",
  結論: "けつろん",
  報告: "ほうこく",
  雰囲気: "ふんいき",
  職場: "しょくば",
  萎縮: "いしゅく",
  問題: "もんだい",
  心理的安全性: "しんりてきあんぜんせい",
  確保: "かくほ",
  現場: "げんば",
  異論: "いろん",
  方針: "ほうしん",
  建設的: "けんせつてき",
  権限委譲: "けんげんいじょう",
  言葉: "ことば",
  日々: "ひび",
  業務: "ぎょうむ",
  判断: "はんだん",
  五百万円以下: "ごひゃくまんえんいか",
  決裁権限: "けっさいけんげん",
  委譲: "いじょう",
  結果: "けっか",
  説明責任: "せつめいせきにん",
  部下: "ぶか",
  失敗: "しっぱい",
  場合: "ばあい",
  私自身: "わたしじしん",
  責任: "せきにん",
  心強: "こころづよ",
  事態: "じたい",
  悪化: "あっか"
};
type ToKana = (script: string) => string;

const KANA_WORD = /^[ぁ-ゖァ-ヺ][ぁ-ゖァ-ヺー]*$/u;
/** Kanji, or kanji with kana. */
const LEVEL_WORD = /^[ぁ-ゖァ-ヺー\p{Script=Han}]*\p{Script=Han}[ぁ-ゖァ-ヺー\p{Script=Han}]*$/u;
const HAN = /\p{Script=Han}/u;
const HAN_ONLY = /^\p{Script=Han}+$/u;
const HAN_RUN = /\p{Script=Han}+/gu;

/** Whether the kana can be the reading: kana as written, at least one for each kanji. */
function spells(script: string, kana: string): boolean {
  const pattern = script.replace(HAN_RUN, (run) => `[ぁ-ゖァ-ヺー]{${[...run].length},}`);
  return new RegExp(`^${pattern}$`, "u").test(kana);
}

/**
 * Two words cross when they can use the same kanji of a sentence:
 * - one contains the other (新入社員の and 新入社員, 窓 and 窓口, or the same word), or
 * - the end of one is the start of the other, with a kanji in that common part
 *   (この新 and 新しい, 料理 and 資料).
 * Common kana alone is no crossing: it is read as written in both.
 */
function crosses(a: string, b: string): boolean {
  const meets = (left: string, right: string) =>
    Array.from({ length: right.length }, (_, i) => right.slice(0, i + 1)).some(
      (common) => left.endsWith(common) && HAN.test(common)
    );
  return a.includes(b) || b.includes(a) || meets(a, b) || meets(b, a);
}

/** Why a level may not add this reading, or undefined. */
function levelReadingProblem(word: string, reading: unknown): string | undefined {
  if (!LEVEL_WORD.test(word)) return "must be kanji, with kana where it decides the reading";
  if (typeof reading !== "string" || !KANA_WORD.test(reading)) return "must have a kana value";
  // Right or wrong, the reading of such a key would compete with a reviewed one. A
  // compound that needs its own reading (株式会社) is added to the shared readings.
  const shared = Object.keys(PILOT_COMPOUNDS).find((known) => crosses(word, known));
  if (shared) return `crosses the shared word ${shared}; only new words belong to a level`;
  return spells(word, reading) ? undefined : "must keep the kana of the key as written";
}

type Word = { at: number; end: number; kana: string };

/**
 * The words that stand in the text, in order, without those inside a longer one
 * (新 in 新しい). A word with kana takes whole runs of kanji: 上が is not in 以上が,
 * nor の食 in の食堂.
 */
function wordsIn(chars: string[], readings: ReadonlyMap<string, string>, longest: number): Word[] {
  const found: Word[] = [];
  for (let at = 0, covered = 0; at < chars.length; at++)
    for (let end = Math.min(chars.length, at + longest); end > Math.max(at, covered); end--) {
      const word = chars.slice(at, end).join("");
      const kana = readings.get(word);
      if (kana === undefined || (!HAN_ONLY.test(word) && !takesWholeRuns(chars, at, end))) continue;
      found.push({ at, end, kana });
      covered = end;
    }
  return found;
}

/** Whether neither end of the part stands between two kanji. */
function takesWholeRuns(chars: string[], at: number, end: number): boolean {
  const cuts = (i: number) => HAN.test(chars[i - 1] ?? "") && HAN.test(chars[i] ?? "");
  return !cuts(at) && !cuts(end);
}

/**
 * The reading of words that overlap one after another, or undefined unless there is
 * exactly one. Every character has one piece of kana, which all words over it use:
 * 開発部 and 部長 have one ぶ in common, so 開発部長 is かいはつぶちょう.
 */
function joinedReading(chars: string[], words: Word[]): string | undefined {
  // A cut says at which kana a character starts.
  type Tiling = { kana: string; cuts: Array<[char: number, kana: number]> };
  const consistent = ({ kana, cuts }: Tiling) =>
    cuts.every(([char, from], i) => {
      const [end, to] = cuts[i + 1] ?? [char, from];
      return spells(chars.slice(char, end).join(""), kana.slice(from, to));
    });
  const [first, ...rest] = words as [Word, ...Word[]];
  const start: Tiling = {
    kana: first.kana,
    cuts: [
      [first.at, 0],
      [first.end, first.kana.length]
    ]
  };
  const tilings = rest.reduce(
    (known, word) =>
      known.flatMap(({ kana, cuts }) =>
        Array.from(kana, (_, from): Tiling => {
          const to = from + word.kana.length;
          const added: Tiling["cuts"] = [
            [word.at, from],
            [word.end, to]
          ];
          return {
            kana: kana.slice(0, from) + word.kana,
            cuts: [...cuts, ...added].sort((a, b) => a[0] - b[0] || a[1] - b[1])
          };
        }).filter((tiling) => tiling.kana.startsWith(kana) && consistent(tiling))
      ),
    [start]
  );
  const joined = new Set(tilings.map(({ kana }) => kana));
  return joined.size === 1 ? [...joined][0] : undefined;
}

/**
 * Reads a sentence in one segmentation: every character is used once, by one word or
 * by a chain of overlapping words. A run of kanji is read only as a whole; words that
 * merely stand side by side in it (営業 + 会社) do not say how the compound is read.
 * What cannot be read stays as it is, so it matches no kana.
 */
function kanaWith(levelReadings: ReadonlyArray<[string, string]>): ToKana {
  const readings = new Map([...Object.entries(PILOT_COMPOUNDS), ...levelReadings]);
  const longest = Math.max(...Array.from(readings.keys(), (word) => [...word].length));
  return (script) => {
    const chars = [...script];
    const chains: Word[][] = [];
    for (const word of wordsIn(chars, readings, longest)) {
      const chain = chains.at(-1);
      if (chain && word.at < chain.at(-1)!.end) chain.push(word);
      else chains.push([word]);
    }
    let kana = "";
    let read = 0;
    for (const chain of chains) {
      const { at } = chain[0]!;
      const { end } = chain.at(-1)!;
      const joined = takesWholeRuns(chars, at, end) ? joinedReading(chars, chain) : undefined;
      kana += chars.slice(read, at).join("") + (joined ?? chars.slice(at, end).join(""));
      read = end;
    }
    return kana + chars.slice(read).join("");
  };
}

function hasWholeReading(source: unknown, reading: unknown, toKana: ToKana): boolean {
  if (!isJapanese(source) || typeof reading !== "string") return false;
  const kana = reading.normalize().replace(SILENT_PUNCTUATION, "");
  if (!KANA.test(kana) || /[^ぁ-ゖァ-ヺー]/u.test(kana)) return false;
  // Only consume supported expressions. Leftover digits flag unknown counters,
  // invalid ranges or notation that punctuation stripping would otherwise hide.
  const expanded = source
    .normalize("NFKC")
    .replace(
      /(?<![\d:])([01]?\d|2[0-3]):([0-5]\d)(?![\d:])/gu,
      (_, hour: string, minute: string) =>
        minute === "00" ? hour + "時" : hour + "時" + minute + "分"
    )
    .replace(
      /(?<![^\sぁ-ゖァ-ヺー\p{Script=Han}「『(、。])(\d+)\s*(時間|[つ人時分枚円本年月日]|(?=$|[ぁ-ゖァ-ヺー」』)、。!?]))/gu,
      (_, digits: string, counter: string) => spokenNumber(digits, counter)
    );
  if (/\p{N}/u.test(expanded)) return false;
  // Keep every unresolved token so it cannot match a kana-only reading.
  const script = toKana(expanded).replace(SILENT_PUNCTUATION, "");
  return kana === script;
}

function hasFields(rows: unknown, fields: string[]): boolean {
  return (
    Array.isArray(rows) && rows.some((row) => isRecord(row) && fields.some((field) => field in row))
  );
}

function checkRows(
  rows: unknown,
  name: string,
  count: number,
  fields: string[],
  code: string,
  error: ReportError
) {
  if (!Array.isArray(rows) || rows.length !== count) {
    error(code, `${name} must contain ${count} entries.`);
    return;
  }
  for (const [index, row] of rows.entries()) {
    if (!isRecord(row)) {
      error(code, `${name}[${index}] must be an object.`);
      continue;
    }
    for (const field of fields) {
      const check = field.endsWith("Ja") ? isJapanese : isVietnamese;
      if (!check(row[field]))
        error(code, `${name}[${index}].${field} needs text in the indicated language.`);
    }
  }
}

function normalizeSpeakerLabel(value: unknown): string {
  return typeof value === "string" ? value.normalize("NFKC").trim().replace(/\s+/gu, " ") : "";
}

/**
 * Whether the hosted clip speaks the text as it stands: CleanLessonText in
 * apps/api-go/internal/ttsaudio/lesson.go drops directions, a chat stamp and a
 * leading "話者：" and joins lines, then names the clip after the rest. A turn has
 * its speaker and reading in other fields, so its text needs none of that, and
 * the audio manifest can count clips and characters from the text itself.
 */
function isClipText(text: unknown): boolean {
  if (typeof text !== "string") return false;
  if (text === "" || text !== text.trim() || /[（）【】\n]/u.test(text)) return false;
  const speaker = /^(?:\d{1,2}:\d{2}[\t\n\f\r ]*)?([^\t\n\f\r ：:。、！？]{1,12})[：:]/u.exec(text);
  return !speaker || speaker[1] === "件名" || /^\d+$/u.test(speaker[1]!);
}

function checkDialogue(rows: unknown, toKana: ToKana, error: ReportError) {
  if (!Array.isArray(rows) || rows.length < 8 || rows.length > 12)
    error("PILOT_DIALOGUE_TURNS", "Pilot dialogue must contain 8–12 turns.");
  if (!Array.isArray(rows)) return;

  const speakers = new Map<string, { label: string; voice: string }>();
  let previous: string | undefined;
  for (const [index, turn] of rows.entries()) {
    const where = `dialogue[${index}]`;
    if (!isRecord(turn)) {
      error("PILOT_DIALOGUE_TEXT", `${where} must be an object.`);
      continue;
    }
    const { voice, japanese, vietnamese, reading } = turn;
    const speakerJa = normalizeSpeakerLabel(turn.speakerJa);
    const speakerVi = normalizeSpeakerLabel(turn.speakerVi);
    if (!hasWholeReading(japanese, reading, toKana))
      error("PILOT_DIALOGUE_READING", `${where} reading must be the kana of the whole turn.`);
    if (!isClipText(japanese))
      error(
        "PILOT_DIALOGUE_CLIP_TEXT",
        `${where} must be only what is spoken: no outer spaces, line breaks, （…）, 【…】 or "label：" (write 10時30分, not 10:30, inside a sentence).`
      );
    if (
      !isJapanese(japanese) ||
      !isVietnamese(vietnamese) ||
      !isJapanese(speakerJa) ||
      !isVietnamese(speakerVi)
    ) {
      error(
        "PILOT_DIALOGUE_TEXT",
        `${where} needs Japanese and Vietnamese text and speaker labels.`
      );
      continue;
    }
    const known = speakers.get(speakerJa);
    if (previous === speakerJa || (known && known.label !== speakerVi))
      error("PILOT_DIALOGUE_SPEAKERS", `${where} repeats a speaker or changes their label.`);
    previous = speakerJa;
    if ((voice !== "female" && voice !== "male") || (known && known.voice !== voice)) {
      error("PILOT_DIALOGUE_VOICES", `${where} has an invalid or inconsistent voice.`);
      continue;
    }
    if (!known) speakers.set(speakerJa, { label: speakerVi, voice });
  }
  const cast = [...speakers.values()];
  if (speakers.size !== 2 || new Set(cast.map((person) => person.label)).size !== 2)
    error(
      "PILOT_DIALOGUE_SPEAKERS",
      "Pilot dialogue needs two distinct speakers in both languages."
    );
  if (new Set(cast.map((person) => person.voice)).size !== 2)
    error("PILOT_DIALOGUE_VOICES", "Pilot dialogue needs one female and one male voice.");
}

type PreparedReadings = { issues: ValidationIssue[]; kana: Map<string, ToKana> };

function prepareReadings(
  levelReadings: Readonly<Record<string, Readonly<Record<string, string>>>>
): PreparedReadings {
  const issues: ValidationIssue[] = [];
  const kana = new Map<string, ToKana>();
  for (const [level, readings] of Object.entries(levelReadings)) {
    const usable = Object.entries(readings).filter(([word, reading]) => {
      const problem = levelReadingProblem(word, reading);
      if (problem)
        issues.push({
          severity: "error",
          code: "PILOT_LEVEL_READING",
          message: `${level} reading "${word}" ${problem}.`,
          level: level as BjtLevel
        });
      return !problem;
    });
    kana.set(level, kanaWith(usable));
  }
  return { issues, kana };
}

// Checking every expansion reading against every shared compound costs far
// more than validating a lesson, and the shipped readings never change, so
// prepare them once. Caller-supplied readings are always prepared fresh.
let shippedReadings: PreparedReadings | undefined;
let sharedKana: ToKana | undefined;

export function validatePilotContent(
  units: ProductionLessonUnit[],
  levelReadings = EXPANSION_READINGS
): ValidationIssue[] {
  const prepared =
    levelReadings === EXPANSION_READINGS
      ? (shippedReadings ??= prepareReadings(levelReadings))
      : prepareReadings(levelReadings);
  const issues: ValidationIssue[] = prepared.issues.map((issue) => ({ ...issue }));
  const shared = (sharedKana ??= kanaWith([]));
  const kana = prepared.kana;
  for (const unit of units) {
    const error: ReportError = (code, message) =>
      issues.push({
        severity: "error",
        code,
        message,
        level: unit.levelCode,
        seedKey: unit.seedKey
      });
    const content = unit.lessonContent;
    if (hasSharedRuby(content))
      error("PILOT_SHARED_RUBY", "Keep each ruby base and reading within one sentence.");
    if (!hasLessonDocument(unit)) {
      error("PILOT_CONTENT", "Expected a lesson document.");
      continue;
    }
    const { dialogue, productionTasks, vocabulary, grammar } = content;
    if (
      !Object.hasOwn(PILOT_LESSONS, unit.slug) &&
      dialogue === undefined &&
      productionTasks === undefined &&
      !hasFields(vocabulary, VOCABULARY_FIELDS) &&
      !hasFields(grammar, GRAMMAR_FIELDS)
    )
      continue;
    // The pilot lessons are the standard: what a level adds later cannot change their check.
    const toKana = PILOT_SLUG.test(unit.slug) ? shared : (kana.get(unit.levelCode) ?? shared);
    checkDialogue(dialogue, toKana, error);
    checkRows(vocabulary, "vocabulary", 6, VOCABULARY_FIELDS, "PILOT_VOCABULARY_ENRICHMENT", error);
    checkRows(grammar, "grammar", 2, GRAMMAR_FIELDS, "PILOT_GRAMMAR_ENRICHMENT", error);
    checkRows(
      productionTasks,
      "productionTasks",
      2,
      PRODUCTION_FIELDS,
      "PILOT_PRODUCTION_TASKS",
      error
    );
  }
  return issues;
}
