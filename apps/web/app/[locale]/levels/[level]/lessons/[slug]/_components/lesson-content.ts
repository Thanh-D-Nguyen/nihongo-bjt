import type { FuriganaSegment } from "../../../../../../../components/furigana-text";

// WEB-651: pure helpers that sort generated lesson text into the stages of a
// pilot lesson. The generator writes the same template sentences into every
// lesson (database/scripts/seeds/bjt-lessons), so they are matched here, with
// room for other spacing, colons and endings; the content itself is never rewritten.

/** The colon between topic and target; the one of "10:30" is not. */
const TITLE_COLON = /(?<!\d)[：:]|[：:](?!\d)/u;

/** Splits "職場の挨拶：おはようございます。" into the topic and the target sentence. */
export function splitTitle(titleJa: string): { topic: string; target: string } {
  const at = titleJa.search(TITLE_COLON);
  return at < 0
    ? { topic: titleJa, target: "" }
    : { topic: titleJa.slice(0, at).trim(), target: titleJa.slice(at + 1).trim() };
}

/** "この課では「<target>」を練習します。", the template sentence of the scenario. */
const PRACTICE_JA = /この\s*(?:課|レッスン)\s*では\s*[「『]([^」』]*)[」』]\s*を[^。]*。?/u;

/** The target sentence: from the title, else the one the scenario says is practised. */
export function lessonTarget(titleJa: string, contextJa: string): string {
  return splitTitle(titleJa).target || (PRACTICE_JA.exec(contextJa)?.[1] ?? "").trim();
}

/** Text in one form for matching only: full-width colons, NBSP and decomposed accents. */
const plain = (text: string) => text.normalize("NFKC").replace(/\s+/gu, " ").trim();

/** Whether the text quotes the target sentence (its final mark is often dropped). */
export function mentions(text: string, target: string): boolean {
  const compact = (value: string) => plain(value).replaceAll(" ", "");
  const core = compact(target).replace(/[。.!?]+$/u, "");
  return core !== "" && compact(text).includes(core);
}

const FINAL_MARKS = "[。．.!！?？]*";
const TAG = "<[^>]*>";

/**
 * The text with "…" for every quote of a practised script, or of one of its
 * sentences. Words under five letters ("はい") are no giveaway and stay. The text
 * may be HTML: tags inside a quote do not break it up, and they are kept.
 */
export function hideSentences(text: string, scripts: string[]): string {
  const cores = scripts
    .flatMap((script) => [
      script,
      ...script.split(/[。！？!?]/u).filter((s) => s.trim().length > 4)
    ])
    .map((script) => script.normalize("NFC").replace(/\s+|[。．.!！?？]+\s*$/gu, ""))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!cores.length) return text;
  const letter = (char: string) => char.replace(/[\\^$.*+?()[\]{}|]/u, "\\$&");
  const quotes = cores.map((core) => [...core].map(letter).join(`(?:\\s|&nbsp;|${TAG})*`));
  return text
    .normalize("NFC")
    .replace(
      new RegExp(`(?:${quotes.join("|")})${FINAL_MARKS}`, "gu"),
      (quote) => "…" + (quote.match(new RegExp(TAG, "gu")) ?? []).join("")
    );
}

/** The furigana of the target part of the title, or undefined when unknown. */
export function targetSegments(segments?: FuriganaSegment[] | null): FuriganaSegment[] | undefined {
  const at = segments?.findIndex((segment) => TITLE_COLON.test(segment.text)) ?? -1;
  if (!segments || at < 0) return undefined;
  const first = segments[at]!.text;
  return [
    { text: first.slice(first.search(TITLE_COLON) + 1).trimStart() },
    ...segments.slice(at + 1)
  ].filter((segment) => segment.text);
}

/** "Kênh giao tiếp: …" and "Văn phong mục tiêu …" are notes of the lesson author. */
const ABOUT_LESSON = /^[-–•*\s]*(?:Kênh giao tiếp|Văn phong mục tiêu|Register mục tiêu)/iu;

/** The knowledge points worth studying: no author notes, no copy of the key sentence. */
export function studyPoints(points: string[], target: string): string[] {
  return points.filter((point) => !ABOUT_LESSON.test(plain(point)) && !mentions(point, target));
}

/** The scenario without its "この課では「…」を練習します。" template sentence. */
export function scenarioJa(contextJa: string): string {
  return contextJa.replace(PRACTICE_JA, "").trim();
}

/** The scenario without its "Trọng tâm của bài: …" template sentence. */
export function scenarioVi(contextVi: string): string {
  return contextVi
    .normalize("NFC")
    .replace(/\s*Trọng tâm\s+của\s+bài(?:\s+học)?\s*[：:].*$/isu, "")
    .trim();
}

export function localizeLessonTextVi(text: string): string {
  if (!text) return text;
  return text
    .replace(/\bRegister mục tiêu\b/g, "Văn phong mục tiêu")
    .replace(/\bdialogue\b/g, "hội thoại")
    .replace(/\binternal_chat\b/g, "chat nội bộ")
    .replace(/\bmemo\b/g, "biên bản nội bộ")
    .replace(/\btelephone\b/g, "điện thoại")
    .replace(/\bmeeting\b/g, "cuộc họp")
    .replace(/\bannouncement\b/g, "thông báo nội bộ")
    .replace(/\breport\b/g, "báo cáo công việc")
    .replace(/\btable\b/g, "bảng số liệu")
    .replace(/\bpolicy\b/g, "quy định nội bộ")
    .replace(/\bproposal\b/g, "đề xuất")
    .replace(/\bcomplaint\b/g, "phản hồi khách hàng")
    .replace(/\bcolleague-colleague\b/g, "đồng nghiệp")
    .replace(/\bsenior-junior\b/g, "tiền bối – hậu bối")
    .replace(/\bmanager-staff\b/g, "quản lý – nhân viên")
    .replace(/\bemployee-customer\b/g, "nhân viên – khách hàng")
    .replace(/\bcompany-partner\b/g, "doanh nghiệp – đối tác")
    .replace(/\bexecutive-stakeholder\b/g, "lãnh đạo – bên liên quan");
}
