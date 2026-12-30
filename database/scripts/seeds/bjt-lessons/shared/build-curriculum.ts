import {
  CHECKPOINT_ACTIVITY_COUNT,
  CONTENT_SCHEMA_VERSION,
  CONTENT_VERSION,
  CORE_ACTIVITY_COUNT,
  CORE_LESSONS_PER_WEEK,
  REVIEW_ACTIVITY_COUNT,
  UNITS_PER_WEEK
} from "./constants.js";
import { answerKeyAt, placeCorrectOption, previousSeedKey, rotate } from "./helpers.js";
import { stableContentHash, stableUuid } from "./id-factory.js";
import { applyPilotEnrichment, pilotWeek } from "../pilot/index.js";
import {
  BLANK,
  casualForm,
  clause,
  hasRegisterVariant,
  lineOwners,
  revealsLine,
  sceneRoles,
  sentence
} from "./text.js";
import type {
  ActivityType,
  FocusSeed,
  LessonActivity,
  LessonDocument,
  LevelBlueprint,
  ProductionLessonUnit,
  Relationship,
  StimulusType,
  UnitType,
  WeekSeed
} from "../types.js";
import { ACTIVITY_TYPES } from "../types.js";

const STIMULUS_LABELS_JA: Record<StimulusType, string> = {
  dialogue: "会話",
  email: "メール",
  internal_chat: "社内チャット",
  memo: "業務メモ",
  telephone: "電話",
  meeting: "会議",
  announcement: "社内通知",
  report: "業務報告",
  table: "業務表",
  policy: "社内規程",
  proposal: "提案書",
  complaint: "お客様からの申し出"
};

const STIMULUS_LABELS_VI: Record<StimulusType, string> = {
  dialogue: "hội thoại",
  email: "email",
  internal_chat: "đoạn chat nội bộ",
  memo: "ghi chú công việc",
  telephone: "cuộc điện thoại",
  meeting: "cuộc họp",
  announcement: "thông báo nội bộ",
  report: "báo cáo công việc",
  table: "bảng công việc",
  policy: "quy định nội bộ",
  proposal: "đề xuất",
  complaint: "phản hồi của khách hàng"
};

const RELATIONSHIP_LABELS_VI: Record<Relationship, string> = {
  "colleague-colleague": "đồng nghiệp",
  "senior-junior": "tiền bối – hậu bối",
  "manager-staff": "quản lý – nhân viên",
  "employee-customer": "nhân viên – khách hàng",
  "company-partner": "doanh nghiệp – đối tác",
  "executive-stakeholder": "lãnh đạo – bên liên quan"
};

/** Question types that work on a line the learner hears rather than says. */
const LEARNER_HEARS_TYPES = new Set<ActivityType>([
  "role_response",
  "mini_case_inference",
  "reading_comprehension"
]);

/** Order labels for sentence_order. */
const ORDER_LABELS = ["ア", "イ", "ウ"] as const;

function isDialogueChannel(type: StimulusType): boolean {
  return (
    type === "dialogue" ||
    type === "telephone" ||
    type === "internal_chat" ||
    type === "meeting" ||
    type === "complaint"
  );
}

function clockAt(seed: number): [string, string] {
  const hour = 9 + (seed % 8);
  const minute = 5 + ((seed * 13) % 45);
  const pad = (value: number) => String(value).padStart(2, "0");
  return [`${hour}:${pad(minute)}`, `${hour}:${pad(minute + 2 + (seed % 3))}`];
}

interface StimulusLines {
  /** Text shown where the focus line goes: the phrase itself, a blank or a faulty version. */
  phrase: string;
  /** Text of the answer line, or null for no answer line. */
  reply: string | null;
}

/**
 * A reply that echoes the focus phrase (おはようございます → おはようございます。…)
 * would reveal the answer of a gap question, so the echoed part is dropped.
 */
function replyWithoutAnswer(focus: FocusSeed): string | null {
  const reply = focus.replyJa ?? null;
  if (reply === null) return null;
  const core = focus.phraseJa.replace(/[。！？]$/u, "");
  if (!revealsLine(reply, focus.phraseJa)) return reply;
  // A conjugated echo (合っていますか → はい、合っています) cannot be cut out cleanly.
  if (!reply.includes(core)) return null;
  const rest = reply
    .replace(`${core}。`, "")
    .replace(core, "")
    .replace(/^[、。\s]+/u, "")
    .trim();
  return rest.length > 0 && !revealsLine(rest, focus.phraseJa) ? rest : null;
}

function buildStimulusText(
  blueprint: LevelBlueprint,
  week: WeekSeed,
  focus: FocusSeed,
  lines: StimulusLines,
  clockSeed: number,
  spoken = false
): string {
  const roles = sceneRoles(blueprint, week);
  const owners = lineOwners(roles, focus);
  const phraseLine = `${owners.phraseJa}：${lines.phrase}`;
  const replyLine = lines.reply === null ? null : `${owners.replyJa}：${lines.reply}`;
  const withReply = (body: string[]) => (replyLine ? [...body, replyLine] : body).join("\n");
  const writtenReply = (body: string[]) =>
    (lines.reply === null ? body : [...body, `返信（${owners.replyJa}）：${lines.reply}`]).join(
      "\n"
    );
  // A register question in a memo, table or report would mark the normal plain written
  // style as wrong, so it shows the line said aloud to the other person instead.
  if (spoken && PLAIN_WRITTEN.has(week.stimulusType))
    return withReply([`場面：${week.scenarioJa}`, phraseLine]);
  switch (week.stimulusType) {
    case "email": {
      const subject = lines.phrase.startsWith("件名：")
        ? lines.phrase
        : `件名：${week.themeJa}について`;
      const body = lines.phrase.startsWith("件名：") ? [] : [lines.phrase];
      // A line that ends with the closing would be given away by the closing printed under it.
      const closingCore = blueprint.closingJa.replace(/[。！]$/u, "");
      const closing = focus.phraseJa.includes(closingCore) ? [] : [blueprint.closingJa];
      return writtenReply([`宛先：${roles.counterpartJa}`, subject, ...body, ...closing]);
    }
    case "internal_chat": {
      const [first, second] = clockAt(clockSeed);
      return [`${first} ${phraseLine}`, ...(replyLine ? [`${second} ${replyLine}`] : [])].join(
        "\n"
      );
    }
    case "memo":
      return writtenReply([
        "【業務メモ】",
        `件名：${week.themeJa}`,
        `状況：${week.scenarioJa}`,
        `対応：${lines.phrase}`
      ]);
    case "telephone":
      return withReply(["（電話）", phraseLine]);
    case "meeting":
      return withReply([
        `議題：${week.themeJa}`,
        "司会：では、担当者から共有してください。",
        phraseLine
      ]);
    case "announcement":
      return writtenReply([
        `【社内通知】${week.themeJa}`,
        "対象：関係者各位",
        week.scenarioJa,
        lines.phrase
      ]);
    case "report":
      return writtenReply([
        `業務報告：${week.themeJa}`,
        `現状：${week.scenarioJa}`,
        `判断・対応：${lines.phrase}`
      ]);
    case "table":
      return writtenReply([
        "項目｜内容",
        `案件｜${week.themeJa}`,
        `現状｜${week.scenarioJa}`,
        `次の対応｜${lines.phrase}`
      ]);
    case "policy":
      return writtenReply([
        `社内規程：${week.themeJa}`,
        `適用場面：${week.scenarioJa}`,
        `確認事項：${lines.phrase}`
      ]);
    case "proposal":
      return writtenReply([
        `提案名：${week.themeJa}`,
        `背景：${week.scenarioJa}`,
        `提案要旨：${lines.phrase}`
      ]);
    case "complaint":
      return withReply([`お客様からの申し出：${week.scenarioJa}`, phraseLine]);
    case "dialogue":
      return withReply([phraseLine]);
  }
}

/** Spoken text for listening items: never reads a blank aloud. */
function audioScriptFor(stimulusText: string): string {
  return stimulusText
    .split("\n")
    .filter((line) => !line.includes(BLANK))
    .join("\n");
}

function activityOrdinal(week: number, unitOrder: number, activityIndex: number): number {
  const weekOffset = (week - 1) * 43;
  if (unitOrder <= CORE_LESSONS_PER_WEEK)
    return weekOffset + (unitOrder - 1) * CORE_ACTIVITY_COUNT + activityIndex;
  if (unitOrder === 6) return weekOffset + 25 + activityIndex;
  return weekOffset + 33 + activityIndex;
}

function unitTypeAt(unitOrder: number): UnitType {
  if (unitOrder <= CORE_LESSONS_PER_WEEK) return "lesson";
  return unitOrder === 6 ? "review" : "checkpoint";
}

function activityCount(type: UnitType): number {
  if (type === "lesson") return CORE_ACTIVITY_COUNT;
  return type === "review" ? REVIEW_ACTIVITY_COUNT : CHECKPOINT_ACTIVITY_COUNT;
}

function activityTypeAt(unitOrder: number, activityIndex: number): ActivityType {
  const offset =
    unitOrder <= CORE_LESSONS_PER_WEEK ? (unitOrder - 1) * CORE_ACTIVITY_COUNT : unitOrder * 2;
  return ACTIVITY_TYPES[(offset + activityIndex) % ACTIVITY_TYPES.length] ?? "best_expression";
}

/** Ordered triples of focus indexes used by sentence_order, consecutive windows first. */
function orderTriples(count: number): number[][] {
  const triples: number[][] = [];
  for (let a = 0; a < count; a += 1)
    for (let b = a + 1; b < count; b += 1)
      for (let c = b + 1; c < count; c += 1) triples.push([a, b, c]);
  return triples.sort((x, y) => x[2]! - x[0]! - (y[2]! - y[0]!) || x[0]! - y[0]!);
}

interface ActivityPlan {
  type: ActivityType;
  focusIndex: number;
  /** Focus indexes in their natural order, for sentence_order. */
  triple: number[] | null;
  /**
   * For sentence_order, the week's running count of order questions; otherwise how many
   * earlier activities in the week already used this type and focus.
   */
  variant: number;
}

/**
 * Chooses which focus each activity in a week tests, so one week never repeats the same
 * question type on the same focus, and register questions only use lines that have a
 * plain-form error to correct.
 */
/** Shift of the wrong-option pool per type; see draftActivity. */
const TYPE_OFFSET: Record<ActivityType, number> = {
  best_expression: 0,
  fill_phrase: 1,
  context_match: 2,
  politeness_check: 3,
  role_response: 0,
  error_correction: 1,
  reading_comprehension: 0,
  speaker_intent: 1,
  mini_case_inference: 2,
  sentence_order: 0
};

/** Written channels where plain form is the normal style (メモ, 表, 報告, 規程, 提案). */
const PLAIN_WRITTEN = new Set<WeekSeed["stimulusType"]>([
  "memo",
  "table",
  "report",
  "policy",
  "proposal"
]);

/** Types whose prompt does not name the tested line, so two of them on one text need different sets of choices. */
const SET_TYPES = new Set<ActivityType>([
  "best_expression",
  "fill_phrase",
  "context_match",
  "politeness_check",
  "reading_comprehension",
  "role_response"
]);

/** Most sentence_order questions in one week. */
const MAX_ORDER_PER_WEEK = 5;

/** Lines that open by referring back to an earlier line. */
const CONNECTIVE =
  /^(ただし|一方|また|なお|しかし|そのため|そこで|それで|さらに|つまり|ですので|したがって|その上|加えて)/u;

/** Types whose answer is the line itself: a lesson or review asks for each line once. */
const PHRASE_TYPES = new Set<ActivityType>([
  "best_expression",
  "fill_phrase",
  "context_match",
  "politeness_check",
  "error_correction"
]);

/**
 * In a lesson (five questions on five lines) a question that gives a line's meaning would
 * also answer a later question on that line, so a lesson uses each line once in all of these.
 * Reviews and checkpoints come after the lessons have explained every line.
 */
const LESSON_LINE_TYPES = new Set<ActivityType>([
  ...PHRASE_TYPES,
  "reading_comprehension",
  "speaker_intent",
  "mini_case_inference",
  "role_response"
]);

/** Types whose prompt names a line's purpose, which an order question's explanation gives. */
const AFTER_ORDER = new Set<ActivityType>([
  "speaker_intent",
  "best_expression",
  "fill_phrase",
  "politeness_check"
]);

const GAP_TYPES = new Set<ActivityType>([
  "best_expression",
  "fill_phrase",
  "context_match",
  "politeness_check"
]);

function planWeek(blueprint: LevelBlueprint, week: WeekSeed): ActivityPlan[][] {
  const used = new Set<string>();
  // Choices already shown per line: fill_phrase and context_match share one stimulus, so a
  // repeat must not show either one's set of wrong options again.
  const shown = new Set<string>();
  const choiceKey = (type: ActivityType, focusIndex: number, variant: number) => {
    const group = type === "fill_phrase" || type === "context_match" ? "gap" : type;
    return `${group}:${focusIndex}:${(variant + TYPE_OFFSET[type]) % Math.max(1, focusCount - 1)}`;
  };
  // The four choices of a phrase question are the week's five lines but one; the left-out line
  // names the set. Gap questions do not name their line in the prompt or stimulus, so two
  // of them must not show the same set, even with different answers.
  const setKeys = (type: ActivityType, focusIndex: number, variant: number): string[] => {
    if (!SET_TYPES.has(type)) return [];
    // The four choices: the line and the first three of the rotated other lines, as
    // draftActivity picks them (role_response only takes lines that have a reply).
    const pool = rotate(
      Array.from({ length: focusCount }, (_, index) => index),
      focusIndex + 1
    ).filter((index) => index !== focusIndex);
    const wrong = rotate(pool, variant + TYPE_OFFSET[type])
      .filter((index) => type !== "role_response" || Boolean(week.focuses[index]?.replyJa))
      .slice(0, 3);
    const set = [focusIndex, ...wrong].sort((x, y) => x - y).join("");
    // One prompt never shows the same four choices twice in a week, and one blank (shared by
    // fill_phrase and context_match) never comes back with the same four choices.
    const keys = [`${type}:set:${set}`];
    if (type === "fill_phrase" || type === "context_match")
      keys.push(`gap:${focusIndex}:set:${set}`);
    return keys;
  };
  const setFree = (type: ActivityType, focusIndex: number, variant: number) =>
    setKeys(type, focusIndex, variant).every((key) => !shown.has(key));
  const markShown = (type: ActivityType, focusIndex: number, variant: number) => {
    shown.add(choiceKey(type, focusIndex, variant));
    for (const key of setKeys(type, focusIndex, variant)) shown.add(key);
  };
  let inUnit = new Set<string>();
  let gapInUnit = new Set<number>();
  let unitKind: UnitType = "lesson";
  // Relaxed to PHRASE_TYPES for a lesson question only when the strict rule leaves it no new
  // question, so a lesson never falls back to repeating one.
  let strictLines = true;
  let orderedInUnit = new Set<number>();
  // A usage-note question's options are the notes that other questions' explanations print,
  // so in a lesson it keeps to unused lines even in the relaxed pass.
  const usesLine = (type: ActivityType) =>
    (unitKind === "lesson" && strictLines ? LESSON_LINE_TYPES : PHRASE_TYPES).has(type) ||
    (unitKind === "lesson" && type === "mini_case_inference");
  const lineTaken = (type: ActivityType, index: number) =>
    gapInUnit.has(index) ||
    (unitKind === "lesson" && AFTER_ORDER.has(type) && orderedInUnit.has(index));
  const focusCount = week.focuses.length;
  const triples = orderTriples(focusCount);
  const plans: ActivityPlan[][] = [];
  let orderCount = 0;
  const rankedTriples = (preferred: number) => [
    ...triples.filter((triple) => triple.includes(preferred)),
    ...triples.filter((triple) => !triple.includes(preferred))
  ];
  const gapContext = (item: FocusSeed) =>
    [
      week.themeJa,
      week.scenarioJa,
      buildStimulusText(blueprint, week, item, { phrase: BLANK, reply: null }, 0)
    ].join("\n");
  const candidatesFor = (type: ActivityType, preferred: number) =>
    Array.from({ length: focusCount }, (_, step) => (preferred + step) % focusCount).filter(
      (candidate) => {
        const item = week.focuses[candidate] as FocusSeed;
        // Register questions need a plain-form version of the line to contrast with.
        if (type === "error_correction" || type === "politeness_check")
          if (!hasRegisterVariant(item)) return false;
        if (type === "error_correction") return true;
        // A usage note that names a word of the line gives the answer away by word-matching.
        if (type === "mini_case_inference" && NAMES_WORD.test(item.nuanceVi)) return false;
        // Lines the other person says (an instruction from a senior, a caller's request) are
        // heard, not produced, so only listening and reading types may test them.
        if (item.saidBy === "counterpart") return LEARNER_HEARS_TYPES.has(type);
        // role_response asks for the written reply to the line, so the line needs one.
        if (type === "role_response") return Boolean(item.replyJa);
        // A gap question cannot test a line that the scene, the theme or the fixed lines of
        // the channel (an email closing, a meeting chair's line) already spell out.
        if (GAP_TYPES.has(type) && revealsLine(gapContext(item), item.phraseJa)) return false;
        return true;
      }
    );
  const freshPlan = (type: ActivityType, preferred: number): ActivityPlan | null => {
    if (type === "sentence_order") {
      // A few order questions a week; more would only reshuffle the same five lines.
      if (orderCount >= MAX_ORDER_PER_WEEK) return null;
      const triple = rankedTriples(preferred).find(
        (candidate) =>
          !used.has(`${type}:${candidate.join("")}`) &&
          // A line that opens with a connective (ただし, 一方) refers back to a line that may
          // not be among the three, so it cannot come first.
          !CONNECTIVE.test((week.focuses[candidate[0] ?? 0] as FocusSeed).phraseJa)
      );
      if (!triple) return null;
      used.add(`${type}:${triple.join("")}`);
      orderCount += 1;
      return { type, focusIndex: triple[0] ?? preferred, triple, variant: orderCount };
    }
    const fresh = candidatesFor(type, preferred).filter(
      (candidate) => !used.has(`${type}:${candidate}`)
    );
    // One line is the answer to at most one production question per lesson or review; in a
    // checkpoint (ten questions on five lines) a line may come back once.
    const ordered = usesLine(type)
      ? [
          ...fresh.filter((candidate) => !lineTaken(type, candidate)),
          ...(unitKind === "checkpoint"
            ? fresh.filter((candidate) => lineTaken(type, candidate))
            : [])
        ]
      : fresh;
    // Take the first line that still has a rotation of wrong options whose set of four
    // choices no question with this prompt or blank has shown this week.
    let focusIndex: number | undefined;
    let variant: number | undefined;
    for (const candidate of ordered) {
      variant = [0, 1, 2, 3].find((rotation) => setFree(type, candidate, rotation));
      if (variant !== undefined) {
        focusIndex = candidate;
        break;
      }
    }
    if (focusIndex === undefined || variant === undefined) return null;
    used.add(`${type}:${focusIndex}`);
    markShown(type, focusIndex, variant);
    return { type, focusIndex, triple: null, variant };
  };
  // Only reached when every type has tested every eligible focus of the week: a review or
  // checkpoint then comes back to a line, but never within one lesson and never with a set
  // of choices already shown for that line and stimulus.
  const repeatPlan = (types: ActivityType[], preferred: number): ActivityPlan => {
    for (const type of types) {
      if (type === "sentence_order") continue;
      for (const focusIndex of candidatesFor(type, preferred)) {
        if (inUnit.has(`${type}:${focusIndex}`)) continue;
        if (usesLine(type) && lineTaken(type, focusIndex)) continue;
        const variant = [1, 2, 3, 4].find(
          (candidate) =>
            !shown.has(choiceKey(type, focusIndex, candidate)) &&
            setFree(type, focusIndex, candidate)
        );
        if (variant === undefined) continue;
        markShown(type, focusIndex, variant);
        return { type, focusIndex, triple: null, variant };
      }
    }
    // Last resort: one more order question, on three lines not yet ordered when possible.
    const opensWell = (candidate: number[]) =>
      !CONNECTIVE.test((week.focuses[candidate[0] ?? 0] as FocusSeed).phraseJa);
    const ranked = rankedTriples(preferred).filter(opensWell);
    const triple = ranked.find((candidate) => !used.has(`sentence_order:${candidate.join("")}`)) ??
      ranked[0] ?? [0, 1, 2];
    used.add(`sentence_order:${triple.join("")}`);
    orderCount += 1;
    return {
      type: "sentence_order",
      focusIndex: triple[0] ?? preferred,
      triple,
      variant: orderCount
    };
  };
  for (let unitOrder = 1; unitOrder <= UNITS_PER_WEEK; unitOrder += 1) {
    const unitPlans: ActivityPlan[] = [];
    inUnit = new Set<string>();
    gapInUnit = new Set<number>();
    orderedInUnit = new Set<number>();
    unitKind = unitTypeAt(unitOrder);
    for (let index = 0; index < activityCount(unitTypeAt(unitOrder)); index += 1) {
      const scheduled = activityTypeAt(unitOrder, index);
      const preferred =
        unitOrder <= CORE_LESSONS_PER_WEEK
          ? (unitOrder - 1 + index) % focusCount
          : index % focusCount;
      // Keep the scheduled type when it still has an untested focus; otherwise move to the
      // next type that does, so a review or checkpoint never re-asks a lesson question.
      const rotation = ACTIVITY_TYPES.map(
        (_, step) =>
          ACTIVITY_TYPES[(ACTIVITY_TYPES.indexOf(scheduled) + step) % ACTIVITY_TYPES.length]!
      );
      let plan: ActivityPlan | null = null;
      for (const strict of [true, false]) {
        strictLines = strict;
        for (const type of rotation) {
          // An unscheduled order question is a last choice, after the relaxed pass.
          if (strict && type === "sentence_order" && type !== scheduled) continue;
          plan = freshPlan(type, preferred);
          if (plan) break;
        }
        if (plan) break;
      }
      strictLines = true;
      plan ??= repeatPlan(rotation, preferred);
      if (plan.type !== "sentence_order") inUnit.add(`${plan.type}:${plan.focusIndex}`);
      if (usesLine(plan.type)) gapInUnit.add(plan.focusIndex);
      // An order question's explanation gives its three lines and their purposes, which a
      // later intent or best-expression question in the lesson would ask for.
      if (plan.triple && unitKind === "lesson")
        for (const index of plan.triple) orderedInUnit.add(index);
      unitPlans.push(plan);
    }
    plans.push(unitPlans);
  }
  return plans;
}

interface DraftOption {
  text: string;
  rationaleVi: string;
}

interface ActivityDraft {
  stimulusText: string;
  /** Set when the question shows the line spoken aloud instead of in the week's channel. */
  stimulusType?: WeekSeed["stimulusType"];
  listening: boolean;
  prompt: string;
  promptVi: string;
  correct: DraftOption;
  distractors: DraftOption[];
  explanationJa: string;
  explanationVi: string;
}

function phraseDistractor(target: FocusSeed, other: FocusSeed): DraftOption {
  return {
    text: other.phraseJa,
    rationaleVi: `“${other.phraseJa}” nghĩa là “${clause(other.meaningVi)}”, dùng để ${clause(other.intentVi)}; chỗ này cần câu để ${clause(target.intentVi)}.`
  };
}

function casualDistractor(text: string, counterpartVi: string): DraftOption {
  return {
    text,
    rationaleVi: `“${text}” là thể thông thường, quá suồng sã khi nói với ${clause(counterpartVi)} trong công việc; cần giữ thể です／ます.`
  };
}

/**
 * Lines a reading question may offer as wrong options: the week's other lines, but a line the
 * shown text already states in other words is swapped for a line of the next week, which the
 * text cannot contain. The pool keeps four lines, so repeats can rotate it.
 */
function readingPool(
  blueprint: LevelBlueprint,
  week: WeekSeed,
  focusIndex: number,
  shownText: string
): FocusSeed[] {
  const next = blueprint.weeks[week.week % blueprint.weeks.length] as WeekSeed;
  const spare = next.focuses.filter((item) => !revealsLine(shownText, item.phraseJa));
  let spareAt = focusIndex;
  return others(week, focusIndex).map((item) => {
    if (!revealsLine(shownText, item.phraseJa)) return item;
    const swap = spare[spareAt % Math.max(1, spare.length)];
    spareAt += 1;
    return swap ?? item;
  });
}

/** Japanese script or a Latin acronym (SLA): a usage note that names a word of a line. */
const NAMES_WORD = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]|\b[A-Z]{2,}\b/u;

/**
 * Wrong usage notes for mini_case_inference: notes that name no Japanese word, so no choice
 * can be matched or ruled out by spotting a word in the line. The week's other lines come
 * first, then lines of the following weeks.
 */
function notePool(blueprint: LevelBlueprint, week: WeekSeed, focusIndex: number): FocusSeed[] {
  const own = (week.focuses[focusIndex] as FocusSeed).nuanceVi;
  const later = Array.from(
    { length: blueprint.weeks.length - 1 },
    (_, step) => blueprint.weeks[(week.week + step) % blueprint.weeks.length] as WeekSeed
  ).flatMap((other) => other.focuses);
  const pool: FocusSeed[] = [];
  for (const item of [...others(week, focusIndex), ...later])
    if (
      !NAMES_WORD.test(item.nuanceVi) &&
      item.nuanceVi !== own &&
      !pool.some((kept) => kept.nuanceVi === item.nuanceVi)
    ) {
      pool.push(item);
      if (pool.length === 4) break;
    }
  return pool;
}

function others(week: WeekSeed, focusIndex: number): FocusSeed[] {
  return rotate(week.focuses, focusIndex + 1).filter(
    (item) => item.phraseJa !== (week.focuses[focusIndex] as FocusSeed).phraseJa
  );
}

function draftActivity(
  blueprint: LevelBlueprint,
  week: WeekSeed,
  plan: ActivityPlan,
  ordinal: number
): ActivityDraft {
  const focus = week.focuses[plan.focusIndex] as FocusSeed;
  const roles = sceneRoles(blueprint, week);
  const owners = lineOwners(roles, focus);
  // Each gap type, and a repeated type and focus, gets a different set of other options, so
  // two questions on one line never show the same four choices.
  const rest = rotate(others(week, plan.focusIndex), plan.variant + TYPE_OFFSET[plan.type]);
  const channelJa = STIMULUS_LABELS_JA[week.stimulusType];
  const channelVi = STIMULUS_LABELS_VI[week.stimulusType];
  const relationVi = RELATIONSHIP_LABELS_VI[week.relationship];
  const meaning = clause(focus.meaningVi);
  const intent = clause(focus.intentVi);
  const fullStimulus = buildStimulusText(
    blueprint,
    week,
    focus,
    { phrase: focus.phraseJa, reply: focus.replyJa ?? null },
    ordinal
  );
  const gappedStimulus = buildStimulusText(
    blueprint,
    week,
    focus,
    { phrase: BLANK, reply: replyWithoutAnswer(focus) },
    ordinal
  );
  const spokenType = PLAIN_WRITTEN.has(week.stimulusType) ? "dialogue" : undefined;
  const phraseOptions = rest.slice(0, 3).map((item) => phraseDistractor(focus, item));
  const phraseCorrect: DraftOption = {
    text: focus.phraseJa,
    rationaleVi: `Đúng: “${focus.phraseJa}” nghĩa là “${meaning}”, đúng mục đích ${intent} và hợp quan hệ ${relationVi}.`
  };

  switch (plan.type) {
    case "best_expression":
      return {
        stimulusText: `場面：${week.scenarioJa}\n${owners.phraseJa}：${BLANK}`,
        listening: false,
        prompt: `この場面で、${owners.phraseJa}が言うのにいちばん適切な表現はどれですか。`,
        promptVi: `Trong tình huống này, ${clause(owners.phraseVi)} muốn ${intent}. Nên nói câu nào?`,
        correct: phraseCorrect,
        distractors: phraseOptions,
        explanationJa: `正解は「${focus.phraseJa}」です。この場面で${owners.phraseJa}がしたいことに合っています。`,
        explanationVi: `Đáp án là “${focus.phraseJa}” (${meaning}), vì người nói cần ${intent}. Lưu ý: ${sentence(focus.nuanceVi)}`
      };
    case "fill_phrase":
      return {
        stimulusText: gappedStimulus,
        listening: week.stimulusType === "telephone",
        prompt: `「${BLANK}」に入るいちばん自然な表現はどれですか。`,
        promptVi: `Chỗ trống là câu ${clause(owners.phraseVi)} nói để ${intent}. Chọn câu phù hợp.`,
        correct: phraseCorrect,
        distractors: phraseOptions,
        explanationJa: `「${BLANK}」には「${focus.phraseJa}」が入ります。前後の流れと目的に合う表現です。`,
        explanationVi: `Chỗ trống cần “${focus.phraseJa}” (${meaning}) vì ở đây ${clause(owners.phraseVi)} cần ${intent}. Ghi nhớ: ${sentence(focus.nuanceVi)}`
      };
    case "context_match":
      return {
        stimulusText: gappedStimulus,
        listening: week.stimulusType === "telephone",
        prompt: `この${channelJa}の「${BLANK}」に合う表現はどれですか。`,
        promptVi: `Trong ${channelVi} này, chỗ trống mang nghĩa “${meaning}”. Câu nào khớp với nghĩa đó?`,
        correct: phraseCorrect,
        distractors: phraseOptions,
        explanationJa: `「${focus.phraseJa}」が、この${channelJa}の流れと意味に合います。ほかの表現は意味が違います。`,
        explanationVi: `“${focus.phraseJa}” mang đúng nghĩa “${meaning}” và hợp với ${channelVi} này. Ghi nhớ: ${sentence(focus.nuanceVi)}`
      };
    case "politeness_check": {
      const casual = focus.saidBy === "counterpart" ? null : casualForm(focus.phraseJa);
      const casualOf = (item: FocusSeed) =>
        item.saidBy === "counterpart" ? null : casualForm(item.phraseJa);
      const distractors: DraftOption[] = [];
      if (casual) distractors.push(casualDistractor(casual, roles.counterpartVi));
      for (const item of rest) {
        if (distractors.length >= 3) break;
        const plain = distractors.length % 2 === 1 ? casualOf(item) : null;
        distractors.push(
          plain
            ? {
                text: plain,
                rationaleVi: `“${plain}” vừa là thể thông thường, vừa mang nghĩa khác (${clause(item.meaningVi)}).`
              }
            : phraseDistractor(focus, item)
        );
      }
      return {
        stimulusText: buildStimulusText(
          blueprint,
          week,
          focus,
          { phrase: BLANK, reply: replyWithoutAnswer(focus) },
          ordinal,
          true
        ),
        stimulusType: spokenType,
        listening: week.stimulusType === "telephone",
        prompt: `${roles.counterpartJa}に対して、意味と丁寧さがどちらも適切な表現はどれですか。`,
        promptVi: `Chọn câu vừa đúng ý (${intent}) vừa đủ lịch sự với ${clause(roles.counterpartVi)} (quan hệ ${relationVi}).`,
        correct: {
          text: focus.phraseJa,
          rationaleVi: `Đúng: “${focus.phraseJa}” có mức lịch sự phù hợp với ${clause(roles.counterpartVi)} và đúng mục đích ${intent}.`
        },
        distractors,
        explanationJa: casual
          ? `「${focus.phraseJa}」は丁寧な形で、${roles.counterpartJa}に使えます。「${casual}」は丁寧さが足りません。`
          : `「${focus.phraseJa}」は意味も丁寧さも、${roles.counterpartJa}への発言として適切です。ほかの表現は意味が違います。`,
        explanationVi: casual
          ? `Đáp án là “${focus.phraseJa}”. Bản thông thường “${casual}” cùng ý nhưng quá suồng sã với ${clause(roles.counterpartVi)}; trong công việc cần giữ thể です／ます.`
          : `Đáp án là “${focus.phraseJa}” (${meaning}): vừa đúng mục đích ${intent}, vừa giữ mức lịch sự hợp với ${clause(roles.counterpartVi)}.`
      };
    }
    case "error_correction": {
      const casual = casualForm(focus.phraseJa) as string;
      return {
        stimulusText: buildStimulusText(
          blueprint,
          week,
          focus,
          { phrase: casual, reply: null },
          ordinal,
          true
        ),
        stimulusType: spokenType,
        listening: false,
        prompt: `「${casual}」には言葉づかいの誤りがあります。正しく直したものはどれですか。`,
        promptVi: `Câu “${casual}” dùng thể thông thường với ${clause(roles.counterpartVi)}, như vậy là sai văn phong. Chọn cách sửa đúng mà vẫn giữ nguyên ý.`,
        correct: {
          text: focus.phraseJa,
          rationaleVi: `Đúng: “${focus.phraseJa}” giữ nguyên ý “${meaning}” và chuyển sang thể です／ます phù hợp.`
        },
        distractors: [
          {
            text: casual,
            rationaleVi: `Đây là câu sai ban đầu: “${casual}” vẫn là thể thông thường, chưa được sửa.`
          },
          ...rest
            .filter((item) => item.phraseJa !== casual)
            .slice(0, 2)
            .map((item) => ({
              text: item.phraseJa,
              rationaleVi: `“${item.phraseJa}” lịch sự nhưng mang nghĩa khác (${clause(item.meaningVi)}), không phải cách sửa câu ban đầu.`
            }))
        ],
        explanationJa: `「${casual}」は普通体で、${roles.counterpartJa}には失礼です。「${focus.phraseJa}」と直します。`,
        explanationVi: `Câu gốc “${casual}” là thể thông thường. Sửa thành “${focus.phraseJa}” để giữ ý “${meaning}” mà vẫn lịch sự với ${clause(roles.counterpartVi)}.`
      };
    }
    case "role_response": {
      if (focus.replyJa) {
        const replyOthers = rest.filter((item) => item.replyJa && item.replyJa !== focus.replyJa);
        return {
          stimulusText: buildStimulusText(
            blueprint,
            week,
            focus,
            { phrase: focus.phraseJa, reply: BLANK },
            ordinal
          ),
          listening: true,
          prompt: `${owners.replyJa}の返事として、いちばん自然なものはどれですか。`,
          promptVi: `${owners.phraseVi} nói “${focus.phraseJa}”. ${owners.replyVi} nên đáp lại thế nào cho tự nhiên?`,
          correct: {
            text: focus.replyJa,
            rationaleVi: `Đúng: “${focus.replyJa}” (nghĩa: “${sentence(focus.replyVi ?? "")}”) đáp thẳng vào câu “${focus.phraseJa}”.`
          },
          distractors: replyOthers.slice(0, 3).map((item) => ({
            text: item.replyJa as string,
            rationaleVi: `“${item.replyJa}” là câu đáp cho “${item.phraseJa}”, không khớp với câu vừa nói.`
          })),
          explanationJa: `「${focus.phraseJa}」には「${focus.replyJa}」と返すのが自然です。ほかの返事は別の発言への答えです。`,
          explanationVi: `Khi nghe “${focus.phraseJa}” (${meaning}), câu đáp tự nhiên là “${focus.replyJa}” (nghĩa: “${sentence(focus.replyVi ?? "")}”). Ghi nhớ: ${sentence(focus.nuanceVi)}`
        };
      }
      // Only lines with a written reply reach role_response (see planWeek).
      throw new Error(`role_response needs a reply line: ${focus.phraseJa}`);
    }
    case "speaker_intent":
      return {
        stimulusText: fullStimulus,
        listening: true,
        prompt: `${owners.phraseJa}が「${focus.phraseJa}」と言ったのは、何のためですか。`,
        promptVi: `${owners.phraseVi} nói “${focus.phraseJa}” để làm gì?`,
        correct: {
          text: sentence(focus.intentVi),
          rationaleVi: `Đúng: “${focus.phraseJa}” (${meaning}) được nói ra để ${intent}.`
        },
        distractors: rest.slice(0, 3).map((item) => ({
          text: sentence(item.intentVi),
          rationaleVi: `Đây là mục đích của câu “${item.phraseJa}” (${clause(item.meaningVi)}), không phải câu vừa nghe.`
        })),
        explanationJa: `「${focus.phraseJa}」は、${owners.phraseJa}が目的をはっきり伝えるための発言です。言葉の意味から目的を考えましょう。`,
        explanationVi: `Câu “${focus.phraseJa}” nghĩa là “${meaning}”, nên mục đích là: ${sentence(focus.intentVi)} Ghi nhớ: ${sentence(focus.nuanceVi)}`
      };
    case "mini_case_inference":
      return {
        stimulusText: fullStimulus,
        listening: false,
        prompt: `「${focus.phraseJa}」の使い方の説明として、正しいものはどれですか。`,
        promptVi: `Nhận xét nào đúng về cách dùng câu “${focus.phraseJa}” ở đây?`,
        correct: {
          text: sentence(focus.nuanceVi),
          rationaleVi: `Đúng: đây là lưu ý khi dùng “${focus.phraseJa}” (${meaning}).`
        },
        distractors: rotate(
          notePool(blueprint, week, plan.focusIndex),
          plan.variant + TYPE_OFFSET[plan.type]
        )
          .slice(0, 3)
          .map((item) => ({
            text: sentence(item.nuanceVi),
            rationaleVi: `Lưu ý này dành cho câu “${item.phraseJa}” (${clause(item.meaningVi)}), không phải câu đang xét.`
          })),
        explanationJa: `「${focus.phraseJa}」を使うときのポイントを確認する問題です。場面と相手に合わせて使い分けましょう。`,
        explanationVi: `Với “${focus.phraseJa}” (${meaning}), điểm cần nhớ là: ${sentence(focus.nuanceVi)} Câu này được dùng để ${clause(focus.intentVi)}.`
      };
    case "reading_comprehension":
      return {
        stimulusText: fullStimulus,
        listening: week.stimulusType === "telephone",
        prompt: `この${channelJa}で、${owners.phraseJa}が伝えている内容と合うものはどれですか。`,
        promptVi: `Trong ${channelVi} trên, ${clause(owners.phraseVi)} truyền đạt điều gì?`,
        correct: {
          text: `${owners.phraseVi} nói: “${sentence(focus.meaningVi)}”`,
          rationaleVi: `Đúng: câu “${focus.phraseJa}” trong ${channelVi} nghĩa là “${meaning}”.`
        },
        // A wrong option must not be something the shown text says in other words.
        distractors: rotate(
          readingPool(blueprint, week, plan.focusIndex, fullStimulus),
          plan.variant + TYPE_OFFSET[plan.type]
        )
          .slice(0, 3)
          .map((item) => ({
            text: `${owners.phraseVi} nói: “${sentence(item.meaningVi)}”`,
            rationaleVi: `Câu ${clause(owners.phraseVi)} nói trong ${channelVi} không mang ý này; đây là nghĩa của câu “${item.phraseJa}”.`
          })),
        explanationJa: `本文の「${focus.phraseJa}」の意味を読み取る問題です。本文にない内容は選ばないようにしましょう。`,
        explanationVi: `Trong ${channelVi}, ${clause(owners.phraseVi)} viết/nói “${focus.phraseJa}”, nghĩa là “${meaning}”. Ghi nhớ: ${sentence(focus.nuanceVi)}`
      };
    case "sentence_order": {
      const triple = plan.triple ?? [0, 1, 2];
      const items = triple.map((index) => week.focuses[index] as FocusSeed);
      // The choices are label orders only (ア → イ → ウ), so the four choices of every order
      // question in a week must form a different set of label orders. Each set holds
      // ア → イ → ウ (the shown order, a natural trap that is never the answer) and three of
      // the five other orders, one of which is the answer: ten sets in all. The week's
      // running count of order questions (offset by the week number) picks the set and which of its orders is the answer,
      // and the lines are then shown so that this order is the right one.
      const labelOrders = [
        [0, 2, 1],
        [1, 0, 2],
        [1, 2, 0],
        [2, 0, 1],
        [2, 1, 0]
      ];
      const choiceSets = labelOrders.flatMap((first, i) =>
        labelOrders
          .slice(i + 1)
          .flatMap((second, j) =>
            labelOrders.slice(i + j + 2).map((third) => [first, second, third])
          )
      );
      // Start each week at a different set, so the first order question is not always the same.
      const count = Math.max(0, plan.variant - 1) + week.week;
      const choiceSet = choiceSets[count % choiceSets.length] ?? [];
      const answerAt = count % 3;
      const answerLabels = choiceSet[answerAt] ?? [1, 2, 0];
      // items[k] carries the label answerLabels[k], so the line shown at that label is items[k].
      const shown = items.map((_, position) => items[answerLabels.indexOf(position)] as FocusSeed);
      const labelOf = (item: FocusSeed) => ORDER_LABELS[shown.indexOf(item)] as string;
      const orderText = (order: FocusSeed[]) => order.map(labelOf).join(" → ");
      const asOrder = (labels: number[]) => labels.map((label) => shown[label] as FocusSeed);
      const picked = [
        asOrder([0, 1, 2]),
        ...choiceSet.filter((_, index) => index !== answerAt).map(asOrder)
      ];
      const sequence = items.map((item) => `“${item.phraseJa}”`).join(" → ");
      return {
        stimulusText: shown
          .map((item, position) => `${ORDER_LABELS[position]}　${item.phraseJa}`)
          .join("\n"),
        listening: false,
        prompt: `ア～ウを、${channelJa}として自然な順番に並べたものはどれですか。`,
        promptVi: `Sắp xếp ba câu ア, イ, ウ theo thứ tự tự nhiên trong ${channelVi}.`,
        correct: {
          text: orderText(items),
          rationaleVi: `Đúng: ${sequence}. Mỗi câu làm một bước: ${items.map((item) => clause(item.intentVi)).join(", rồi ")}.`
        },
        distractors: picked.map((order) => {
          const position = order.findIndex((item, index) => item !== items[index]);
          const expected = items[position] as FocusSeed;
          const placed = order[position] as FocusSeed;
          return {
            text: orderText(order),
            rationaleVi: `Thứ tự ${orderText(order)} sai ở vị trí ${position + 1}: cần “${expected.phraseJa}” (${clause(expected.intentVi)}) trước “${placed.phraseJa}”.`
          };
        }),
        explanationJa: `正しい順番は${items.map((item) => `「${item.phraseJa}」`).join("→")}です。`,
        explanationVi: `Thứ tự đúng là ${orderText(items)}: ${sequence}. Câu trước mở đường cho câu sau: ${items.map((item) => clause(item.intentVi)).join(" → ")}.`
      };
    }
  }
}

function buildActivity(
  blueprint: LevelBlueprint,
  week: WeekSeed,
  unitOrder: number,
  activityIndex: number,
  plan: ActivityPlan
): LessonActivity {
  const focus = week.focuses[plan.focusIndex] as FocusSeed;
  const ordinal = activityOrdinal(week.week, unitOrder, activityIndex);
  const answer = answerKeyAt(ordinal);
  const draft = draftActivity(blueprint, week, plan, ordinal);
  const options = placeCorrectOption(
    draft.correct.text,
    draft.distractors.map((option) => option.text),
    answer,
    draft.correct.rationaleVi,
    draft.distractors.map((option) => option.rationaleVi)
  );
  const audioScript = draft.listening ? audioScriptFor(draft.stimulusText) : null;
  return {
    id: `act-${blueprint.level.toLowerCase().replace("+", "plus")}-w${String(week.week).padStart(2, "0")}-u${unitOrder}-${String(activityIndex + 1).padStart(2, "0")}`,
    questionType: plan.type,
    stimulusType: draft.stimulusType ?? week.stimulusType,
    scenarioJa: week.scenarioJa,
    // The scene only: a line's purpose printed above every question would answer intent
    // questions and any question on a line whose purpose an earlier explanation gave.
    scenarioVi: week.scenarioVi,
    stimulusText: draft.stimulusText,
    audioScript,
    audioAssetStatus: audioScript ? "tts_ready" : "not_required",
    audioUrl: null,
    audioProvider: audioScript ? "browser_tts" : null,
    audioVoice: audioScript ? "ja-JP-default" : null,
    audioVersion: audioScript ? "tts-v1" : null,
    prompt: draft.prompt,
    promptVi: draft.promptVi,
    options,
    answer,
    explanationJa: draft.explanationJa,
    explanationVi: draft.explanationVi,
    skillTag: week.skillTags[activityIndex % week.skillTags.length] ?? "business-communication",
    difficulty: blueprint.difficulty,
    businessTopic: week.businessTopic,
    relationship: week.relationship
  };
}

/** Rough study time: reading the Japanese, the activities and the vocabulary and grammar notes. */
function estimateMinutes(document: Omit<LessonDocument, "analytics">): number {
  const japaneseChars = document.activities.reduce(
    (sum, activity) =>
      sum +
      activity.stimulusText.length +
      activity.prompt.length +
      activity.options.reduce((total, option) => total + option.text.length, 0),
    0
  );
  const minutes =
    document.activities.length * 1.5 +
    japaneseChars / 220 +
    document.vocabulary.length * 0.5 +
    document.grammar.length * 1.5 +
    document.examples.length * 0.5;
  return Math.max(10, Math.round(minutes));
}

function buildDocument(
  blueprint: LevelBlueprint,
  week: WeekSeed,
  unitOrder: number,
  type: UnitType,
  plans: ActivityPlan[]
): LessonDocument {
  // A review or checkpoint takes its example sentences from the fifth lesson's line. It covers
  // the whole week, so its goals, focus and summary must not name that line (WEB-655, WEB-656).
  const focusIndex = Math.min(unitOrder - 1, week.focuses.length - 1);
  const focus = week.focuses[focusIndex] as FocusSeed;
  const roles = sceneRoles(blueprint, week);
  const owners = lineOwners(roles, focus);
  const contrast = others(week, focusIndex)[0] as FocusSeed;
  const activities = plans.map((plan, index) =>
    buildActivity(blueprint, week, unitOrder, index, plan)
  );
  const mode = type === "lesson" ? "guided" : type;
  const selectedVocabulary =
    type === "lesson" ? rotate(week.vocabulary, unitOrder - 1).slice(0, 6) : week.vocabulary;
  const selectedGrammar =
    type === "lesson" ? rotate(week.grammar, unitOrder - 1).slice(0, 2) : week.grammar;
  const replyExample = focus.replyJa
    ? {
        japanese: `${owners.replyJa}：${focus.replyJa}`,
        vietnamese: `${owners.replyVi}: ${sentence(focus.replyVi ?? "")}`,
        noteVi: `Câu đáp tự nhiên khi nghe “${focus.phraseJa}”.`
      }
    : {
        japanese: `${roles.speakerJa}：${blueprint.acknowledgementJa}`,
        vietnamese: `${roles.speakerVi}: ${sentence(blueprint.acknowledgementVi)}`,
        noteVi: "Khi nhận việc, xác nhận đã hiểu và nói luôn bước tiếp theo của mình."
      };

  const document: Omit<LessonDocument, "analytics"> = {
    schemaVersion: CONTENT_SCHEMA_VERSION,
    learningObjectives: [
      week.objectiveVi,
      `Nhận biết và sử dụng ${type === "lesson" ? `“${focus.phraseJa}”` : `${week.focuses.length} câu của tuần ${week.week}`} đúng vai trò, kênh giao tiếp và mức độ lịch sự.`,
      type === "lesson"
        ? "Hoàn thành hoạt động lựa chọn, phản hồi, sửa lỗi và suy luận trong một phiên học độc lập."
        : `Tổng hợp kiến thức tuần ${week.week} dưới áp lực ngữ cảnh gần với BJT.`
    ],
    workplaceScenario: {
      who: blueprint.speakerRoleJa,
      counterpart: roles.counterpartJa,
      relationship: week.relationship,
      goalVi: type === "lesson" ? focus.intentVi : clause(week.objectiveVi),
      problemVi: week.problemVi,
      desiredOutcomeVi: week.desiredOutcomeVi,
      contextJa:
        type === "lesson"
          ? `${week.scenarioJa} この課では「${focus.phraseJa}」を練習します。`
          : `${week.scenarioJa} この週の表現をまとめて確認します。`,
      // The staged lesson page cuts everything from "Trọng tâm của bài:" on (scenarioVi in
      // lesson-content.ts), so the weekly text keeps that opening.
      contextVi: `${week.scenarioVi} Trọng tâm của bài: ${type === "lesson" ? `“${clause(focus.meaningVi)}”` : `tổng hợp chủ đề “${week.themeVi}”`}.`
    },
    knowledgePoints: [
      // A review or checkpoint covers the whole week, so no single line is its focus (WEB-655).
      type === "lesson"
        ? `Trọng tâm: ${focus.phraseJa} (${clause(focus.meaningVi)}).`
        : `Ôn tập tuần ${week.week}: ${week.focuses.map((item) => `“${clause(item.meaningVi)}”`).join(", ")}.`,
      `Kênh giao tiếp: ${STIMULUS_LABELS_VI[week.stimulusType]}; quan hệ: ${RELATIONSHIP_LABELS_VI[week.relationship]}.`,
      `Văn phong mục tiêu của ${blueprint.level}: ${blueprint.register}.`
    ],
    vocabulary: selectedVocabulary,
    grammar: selectedGrammar,
    businessUsageVi: `Dùng trong chủ đề “${week.themeVi}”, khi ${clause(week.problemVi)}. Người học cần nêu hành động hoặc trách nhiệm đủ rõ, đồng thời giữ khoảng cách phù hợp với quan hệ ${RELATIONSHIP_LABELS_VI[week.relationship]}.`,
    examples: [
      {
        japanese: `${owners.phraseJa}：${focus.phraseJa}`,
        vietnamese: `${owners.phraseVi}: ${sentence(focus.meaningVi)}`,
        noteVi: sentence(focus.nuanceVi)
      },
      replyExample,
      {
        japanese: contrast.phraseJa,
        vietnamese: sentence(contrast.meaningVi),
        noteVi: `So sánh: câu này dùng để ${clause(contrast.intentVi)}, còn “${focus.phraseJa}” dùng để ${clause(focus.intentVi)}.`
      }
    ],
    nuanceNotesVi: [
      // This list does not name the sentence, so in a weekly unit the note would read as advice
      // for all five; there it stays beside its sentence in the examples only.
      ...(type === "lesson" ? [sentence(focus.nuanceVi)] : []),
      "Cùng một câu có thể thay đổi mức độ phù hợp tùy người nghe, thời điểm và trách nhiệm của người nói.",
      "Trong môi trường Nhật, nói giảm nhẹ không đồng nghĩa với né tránh: hành động tiếp theo vẫn phải cụ thể."
    ],
    politenessHierarchyVi: `Với quan hệ ${RELATIONSHIP_LABELS_VI[week.relationship]}, ưu tiên ${blueprint.register}. Tránh dùng kính ngữ hướng sai chủ thể hoặc lịch sự quá mức khiến trách nhiệm trở nên mơ hồ.`,
    vietnameseLearnerPitfalls: [
      "Dịch từng chữ từ tiếng Việt và đặt chủ ngữ quá nhiều làm câu cứng, thiếu tự nhiên.",
      "Chỉ nói 「はい」 nhưng không xác nhận phạm vi, thời hạn hoặc bước tiếp theo.",
      `Dùng “${focus.phraseJa}” ở sai quan hệ quyền lực hoặc sai kênh giao tiếp.`
    ],
    activities,
    summaryVi: [
      `Nắm được mục đích và sắc thái của ${type === "lesson" ? `“${focus.phraseJa}”` : `${week.focuses.length} câu trong tuần ${week.week}`}.`,
      `Phân biệt lựa chọn phù hợp trong chủ đề “${week.themeVi}”.`,
      "Có thể xác nhận trách nhiệm và bước tiếp theo mà không làm mất thể diện của đối phương."
    ]
  };
  return {
    ...document,
    analytics: {
      recommendationTopics: [week.businessTopic, week.stimulusType, week.relationship],
      skillTags: week.skillTags,
      expectedMinutes: estimateMinutes(document),
      assessmentMode: mode
    }
  };
}

function slugFor(
  blueprint: LevelBlueprint,
  week: number,
  unitOrder: number,
  type: UnitType
): string {
  // Week 1 used to keep topic names from an older curriculum (report #6);
  // migration 20261218130000_bjt_lesson_week1_slugs renames those rows.
  const level = blueprint.level.toLowerCase().replace("+", "plus");
  const kind =
    type === "lesson"
      ? `l${String(unitOrder).padStart(2, "0")}`
      : type === "review"
        ? "review"
        : "checkpoint";
  return `${level}-w${String(week).padStart(2, "0")}-${kind}`;
}

function titleFor(week: WeekSeed, unitOrder: number, type: UnitType) {
  if (type === "review")
    return { ja: `${week.themeJa}：週間復習`, vi: `${week.themeVi}: Ôn tập tuần` };
  if (type === "checkpoint")
    return { ja: `${week.themeJa}：実務チェック`, vi: `${week.themeVi}: Checkpoint thực hành` };
  const focus = week.focuses[unitOrder - 1] as FocusSeed;
  return { ja: `${week.themeJa}：${focus.phraseJa}`, vi: `${week.themeVi}: ${focus.meaningVi}` };
}

export function buildLevelCurriculum(blueprint: LevelBlueprint): ProductionLessonUnit[] {
  return blueprint.weeks.flatMap((week) => {
    const weekPlan = planWeek(blueprint, week);
    return Array.from({ length: UNITS_PER_WEEK }, (_, offset) => {
      const unitOrder = offset + 1;
      const unitType = unitTypeAt(unitOrder);
      const seedKey = `bjt-lessons:v1:${blueprint.level}:w${String(week.week).padStart(2, "0")}:u${unitOrder}`;
      const title = titleFor(week, unitOrder, unitType);
      const slug = slugFor(blueprint, week.week, unitOrder, unitType);
      // Regular lessons get the generated document back unchanged (WEB-648).
      const lessonContent = applyPilotEnrichment(
        slug,
        buildDocument(blueprint, pilotWeek(slug, week), unitOrder, unitType, weekPlan[offset] ?? [])
      );
      const estimatedDurationMin = lessonContent.analytics.expectedMinutes;
      const base = {
        id: stableUuid(seedKey),
        seedKey,
        levelCode: blueprint.level,
        weekNumber: week.week,
        unitType,
        unitOrder,
        sortOrder: (week.week - 1) * UNITS_PER_WEEK + unitOrder,
        slug,
        titleVi: title.vi,
        titleJa: title.ja,
        descriptionVi: `${week.scenarioVi} Trọng tâm là ${unitType === "lesson" ? `“${clause(week.focuses[unitOrder - 1]?.meaningVi ?? "")}”` : `tổng hợp chủ đề “${week.themeVi}”`}.`,
        descriptionJa: `${week.scenarioJa} ${unitType === "lesson" ? week.focuses[unitOrder - 1]?.phraseJa : `${week.themeJa}の内容を総合的に確認します。`}`,
        estimatedDurationMin,
        difficulty: blueprint.difficulty,
        skillTags: Array.from(new Set(week.skillTags)),
        businessTopics: [week.businessTopic],
        prerequisiteKeys: previousSeedKey(blueprint.level, week.week, unitOrder),
        lessonContent,
        contentVersion: CONTENT_VERSION,
        status: "active" as const
      };
      return { ...base, contentHash: stableContentHash(base) };
    });
  });
}
