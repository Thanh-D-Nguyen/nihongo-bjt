export interface QuizTitleLabels {
  genericOfficialTitle?: string;
  genericOfficialTitleNoLevel?: string;
  genericPracticeTitle?: string;
  genericPracticeTitleNoLevel?: string;
}

export function resolveQuizTestTitle({
  labels,
  level,
  locale,
  title,
  titleJa,
  titleVi,
  type
}: {
  labels: QuizTitleLabels;
  level?: string | null;
  locale: string;
  title?: string | null;
  titleJa?: string | null;
  titleVi?: string | null;
  type: string;
}): string {
  if (locale === "ja") {
    return withoutRepeatedBjt(titleJa || titleVi || title || "");
  }
  if (locale === "vi") {
    return withoutRepeatedBjt(titleVi || title || titleJa || "");
  }

  // On English (and other non-vi/ja locales), prefer an explicit English title
  // when distinct from titleVi. Go's TemplateSummary mirrors titleVi into title,
  // so equal values mean no English title exists and we synthesize one from i18n keys.
  const trimmedTitle = title?.trim() ?? "";
  const trimmedVi = titleVi?.trim() ?? "";
  if (trimmedTitle && trimmedTitle !== trimmedVi) {
    return trimmedTitle;
  }

  const shortLevel = level?.replace(/^BJT-/iu, "").trim() ?? "";
  if (type === "official") {
    if (shortLevel) {
      return (labels.genericOfficialTitle ?? "BJT Official Simulation — {level}").replace(
        "{level}",
        shortLevel
      );
    }
    return labels.genericOfficialTitleNoLevel ?? "BJT Official Simulation";
  }

  if (shortLevel) {
    return (labels.genericPracticeTitle ?? "BJT Practice Test — {level}").replace(
      "{level}",
      shortLevel
    );
  }
  return labels.genericPracticeTitleNoLevel ?? "BJT Practice Test";
}

/** "Đề luyện BJT chuẩn BJT-J5" reads "Đề luyện BJT chuẩn J5": the test is already named BJT. */
function withoutRepeatedBjt(title: string): string {
  return title.replace(/(BJT[^]*?)\bBJT-(?=J)/u, "$1");
}
