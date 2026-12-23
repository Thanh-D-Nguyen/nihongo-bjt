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

/** Nonspacing marks include both BMP and supplementary variation selectors. */
const UNSEEN = /[\s\p{Mn}\p{Cc}\p{Cf}\p{Default_Ignorable_Code_Point}]/gu;
const FINAL_MARK = /[。．｡.!！?？]/u;
const TAGS = /<[^>]*>/gu;

/**
 * NFKD decomposes voiced kana as NFD does and also handles half-width kana.
 * Only the comparison drops marks, so グ, ク + U+3099 and ｸﾞ match across tags.
 */
const lettersOf = (text: string) => text.normalize("NFKD").replace(UNSEEN, "");

type Span = [start: number, end: number];
/** Every quote in a text. Tags are part of the text unless they are to be skipped. */
type FindQuotes = (text: string, skipTags?: boolean) => Span[];

/**
 * Finds the quotes of the practised scripts, and of their sentences. Sentences
 * under five letters ("はい") are no giveaway and stay.
 */
function quotesOf(scripts: string[]): FindQuotes | undefined {
  const cores = scripts
    .map(lettersOf)
    .flatMap((script) => [script, ...script.split(/[。!?]/u).filter((s) => s.length > 4)])
    .map((script) => script.replace(/[。.!?]+$/u, ""))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map((core) => core.replace(/[\\^$.*+?()[\]{}|]/gu, "\\$&"));
  if (!cores.length) return undefined;
  const quotes = new RegExp(cores.join("|"), "gu");
  return (text, skipTags = false) => {
    let letters = "";
    // Where each letter comes from in the text.
    const from: Span[] = [];
    for (const { 0: part, index } of text.matchAll(
      skipTags ? /&nbsp;|<[^>]*>|[^]/gu : /&nbsp;|[^]/gu
    )) {
      const found = part.length > 2 ? "" : lettersOf(part);
      letters += found;
      for (let i = 0; i < found.length; i++) from.push([index, index + part.length]);
    }
    return Array.from(letters.matchAll(quotes), ({ 0: quote, index }): Span => {
      const end = from[index + quote.length - 1]![1];
      return [from[index]![0], endOfQuote(text, end)];
    });
  };
}

/** The end with the final marks and the unseen characters that belong to the last letter. */
function endOfQuote(text: string, end: number): number {
  let at = end;
  for (const char of text.slice(end)) {
    at += char.length;
    if (FINAL_MARK.test(char) || (!/\s/u.test(char) && lettersOf(char) === "")) end = at;
    else if (!/\s/u.test(char)) break;
  }
  return end;
}

/** The text with "…" for every quote; tags inside a quote are kept. */
export function hideSentences(text: string, scripts: string[]): string {
  const quotes = quotesOf(scripts);
  if (!quotes) return text;
  // First as it stands: in "a < b, … > c" the sentence is between no tag.
  for (const skipTags of [false, true])
    for (const [start, end] of quotes(text, skipTags).reverse())
      text =
        text.slice(0, start) +
        "…" +
        (text.slice(start, end).match(TAGS) ?? []).join("") +
        text.slice(end);
  return text;
}

/** Elements that sanitizeGrammarHtml removes with their text, so nobody reads it. */
const REMOVED =
  "audio, iframe, math, noembed, noframes, noscript, script, style, svg, template, title, video, xmp";
const ANNOTATION = "rt, rp, rtc";

function parseLessonHtml(html: string) {
  const { body } = new DOMParser().parseFromString(html, "text/html");
  const removed = body.querySelectorAll(REMOVED);
  for (const element of removed) element.remove();
  return { body, changed: removed.length > 0 };
}

function targetText(script: string): string {
  if (!/[<&]/u.test(script)) return script;
  return readText(parseLessonHtml(script).body, ANNOTATION).text;
}

/**
 * hideSentences for HTML that is rendered as such (in the browser only). Quotes are
 * found in the text a reader sees: character references decoded, first without ruby
 * annotations, then with them for a sentence that is written in the furigana. The
 * annotations of a hidden quote are removed with it.
 */
export function hideSentencesInHtml(html: string, scripts: string[]): string {
  const quotes = quotesOf(scripts.map(targetText));
  if (!quotes) return html;
  const { body, changed } = parseLessonHtml(html);
  let hidden = false;
  for (const leftOut of [ANNOTATION, "rp"]) {
    const { text, parts } = readText(body, leftOut);
    for (const [start, end] of quotes(text).reverse()) {
      hidden = true;
      for (const { node, at, length } of parts) {
        if (length === 0) {
          if (at > start && at <= end) node.data = "";
        } else if (at < end && at + length > start)
          node.data =
            node.data.slice(0, Math.max(0, start - at)) +
            (at <= start ? "…" : "") +
            node.data.slice(end - at);
      }
    }
  }
  return changed || hidden ? body.innerHTML : html;
}

/** The text without the elements left out, and where each text node stands in it. */
function readText(body: HTMLElement, leftOut: string) {
  const nodes = body.ownerDocument.createTreeWalker(body, NodeFilter.SHOW_TEXT);
  const parts: Array<{ node: Text; at: number; length: number }> = [];
  let text = "";
  // The end of the last letter: a node left out belongs to it, not to a space in between.
  let letterEnd = 0;
  while (nodes.nextNode()) {
    const node = nodes.currentNode as Text;
    if (node.parentElement!.closest(leftOut)) parts.push({ node, at: letterEnd, length: 0 });
    else {
      parts.push({ node, at: text.length, length: node.data.length });
      text += node.data;
      const base = node.data.replace(TRAILING_UNSEEN, "");
      if (base) letterEnd = text.length - node.data.length + base.length;
    }
  }
  return { text, parts };
}
const TRAILING_UNSEEN = new RegExp(`${UNSEEN.source}+$`, "u");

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
