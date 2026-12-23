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
/** Between the letters of a quote: spaces, characters without a width, tags. */
const GAP = `(?:[\\s\\p{Cf}]|&nbsp;|${TAG})*`;

/**
 * Finds every quote of a practised script, or of one of its sentences. Words
 * under five letters ("はい") are no giveaway and stay.
 */
function quotesOf(scripts: string[]): RegExp | undefined {
  const cores = scripts
    .flatMap((script) => [
      script,
      ...script.split(/[。！？!?]/u).filter((s) => s.trim().length > 4)
    ])
    .map((script) => script.normalize("NFC").replace(/\s+|[。．.!！?？]+\s*$/gu, ""))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
  if (!cores.length) return undefined;
  const letter = (char: string) => char.replace(/[\\^$.*+?()[\]{}|]/u, "\\$&");
  const quotes = cores.map((core) => [...core].map(letter).join(GAP));
  return new RegExp(`(?:${quotes.join("|")})${FINAL_MARKS}`, "gu");
}

/** The text with "…" for every quote; tags inside a quote are kept. */
export function hideSentences(text: string, scripts: string[]): string {
  const quotes = quotesOf(scripts);
  if (!quotes) return text;
  return text
    .normalize("NFC")
    .replace(quotes, (quote) => "…" + (quote.match(new RegExp(TAG, "gu")) ?? []).join(""));
}

/**
 * hideSentences for HTML that is rendered as such (in the browser only). Quotes are
 * found in the text a reader sees: character references decoded, ruby annotations
 * left out. The annotations of a hidden quote are removed with it.
 */
export function hideSentencesInHtml(html: string, scripts: string[]): string {
  const pattern = quotesOf(scripts);
  if (!pattern) return html;
  const { body, text, parts } = readHtml(html);
  const quotes = [...text.matchAll(pattern)].reverse();
  if (!quotes.length) return html;
  for (const { index: start, 0: quote } of quotes) {
    const end = start + quote.length;
    for (const { node, at, length, annotation } of parts) {
      if (annotation) {
        if (at > start && at <= end) node.data = "";
      } else if (at < end && at + length > start)
        node.data =
          node.data.slice(0, Math.max(0, start - at)) +
          (at <= start ? "…" : "") +
          node.data.slice(end - at);
    }
  }
  return body.innerHTML;
}

/** The text of the HTML without ruby annotations, and where each text node stands in it. */
function readHtml(html: string) {
  const { body } = new DOMParser().parseFromString(html, "text/html");
  const nodes = body.ownerDocument.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const parts: Array<{ node: Text; at: number; length: number; annotation: boolean }> = [];
  let text = "";
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text;
    const annotation = node.parentElement!.closest("rt, rp, rtc") !== null;
    if (annotation) {
      // It belongs to the last letter before it, not to a space in between.
      const at = text.replace(/[\s\p{Cf}]+$/u, "").length;
      parts.push({ node, at, length: 0, annotation });
    } else {
      node.data = node.data.normalize("NFC");
      parts.push({ node, at: text.length, length: node.data.length, annotation });
      text += node.data;
    }
  }
  return { body, text, parts };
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
