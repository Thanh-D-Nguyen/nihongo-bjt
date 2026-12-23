import type { FuriganaSegment } from "../../../../../../../components/furigana-text";

// WEB-651: pure helpers that sort generated lesson text into the stages of a
// pilot lesson. The generator writes the same template sentences into every
// lesson (database/scripts/seeds/bjt-lessons), so they are matched here; the
// content itself is never rewritten.

/** Splits "職場の挨拶：おはようございます。" into the topic and the target sentence. */
export function splitTitle(titleJa: string): { topic: string; target: string } {
  const at = titleJa.indexOf("：");
  return at < 0
    ? { topic: titleJa, target: "" }
    : { topic: titleJa.slice(0, at), target: titleJa.slice(at + 1).trim() };
}

/** Whether the text quotes the target sentence (its final 。 is often dropped). */
export function mentions(text: string, target: string): boolean {
  const core = target.replace(/。$/u, "");
  return core !== "" && text.includes(core);
}

/** The furigana of the target part of the title, or undefined when unknown. */
export function targetSegments(segments?: FuriganaSegment[] | null): FuriganaSegment[] | undefined {
  const at = segments?.findIndex((segment) => segment.text.includes("：")) ?? -1;
  if (!segments || at < 0) return undefined;
  const first = segments[at]!.text;
  return [{ text: first.slice(first.indexOf("：") + 1) }, ...segments.slice(at + 1)].filter(
    (segment) => segment.text
  );
}

/** "Kênh giao tiếp: …" and "Văn phong mục tiêu …" describe the lesson, not the language. */
const ABOUT_LESSON = /^(Kênh giao tiếp|Văn phong mục tiêu|Register mục tiêu)/u;

export function splitKnowledge(points: string[], target: string) {
  return {
    about: points.filter((point) => ABOUT_LESSON.test(point)),
    // "Trọng tâm: <target> (<meaning>)" is shown as the key sentence instead.
    study: points.filter((point) => !ABOUT_LESSON.test(point) && !mentions(point, target))
  };
}

/** The scenario without its "この課では「…」を練習します。" template sentence. */
export function scenarioJa(contextJa: string): string {
  return contextJa.replace(/この課では「[^」]*」を練習します。?/u, "").trim();
}

/** The scenario without its "Trọng tâm của bài: …" template sentence. */
export function scenarioVi(contextVi: string): string {
  return contextVi.replace(/\s*Trọng tâm của bài:.*$/u, "").trim();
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
