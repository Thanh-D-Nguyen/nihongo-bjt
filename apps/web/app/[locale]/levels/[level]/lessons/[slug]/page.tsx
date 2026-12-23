import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { currentLessonSlug } from "../../../../../../lib/legacy-lesson-slug";
import { fetchPublicJson } from "../../../../../../lib/public-api";
import vi from "../../../../../../messages/vi.json";
import en from "../../../../../../messages/en.json";
import ja from "../../../../../../messages/ja.json";
import { splitTitle } from "./_components/lesson-content";
import { LessonDetailClient } from "./_components/lesson-detail-client";

const messages: Record<string, typeof vi> = { ja, vi, en };

type LessonTitleInfo = { levelCode?: string; sortOrder?: number; unitType?: string; titleVi?: string; titleJa?: string; lessonContent?: { dialogue?: unknown[] } | null };

/** Names the tab after the lesson, e.g. "J5 Bài 1: Chào buổi sáng — Kiokoto" (report #8). */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; level: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, level, slug } = await params;
  const t = messages[locale] ?? messages.vi;
  const lesson = await fetchPublicJson<LessonTitleInfo>(`/api/levels/lessons/${encodeURIComponent(slug)}`);
  // WEB-651: a pilot lesson starts with listening, so its tab must not show the target sentence.
  // WEB-655: a review or checkpoint has none; its title ends in the unit label (週間復習, 実務チェック).
  const hidesTarget =
    lesson?.lessonContent?.dialogue?.length && lesson.unitType !== "review" && lesson.unitType !== "checkpoint";
  const titleJa = lesson?.titleJa && hidesTarget ? splitTitle(lesson.titleJa).topic : lesson?.titleJa;
  const name = locale === "ja" ? titleJa || lesson?.titleVi : lesson?.titleVi || titleJa;
  if (!lesson || !name) return { title: `${t.lessonDetail.pageTitle} — Kiokoto` };
  const code = (lesson.levelCode || level).toUpperCase();
  const number = lesson.sortOrder ? ` ${t.levelDetail.lessonLabel} ${lesson.sortOrder}` : "";
  return { title: `${code}${number}: ${name} — Kiokoto` };
}

export default async function LessonDetailPage({
  params
}: {
  params: Promise<{ level: string; slug: string; locale: keyof typeof messages }>;
}) {
  const { level, slug, locale } = await params;
  const renamed = currentLessonSlug(slug);
  // Only for a locale the site serves, so the target can never start with "//".
  if (renamed && Object.hasOwn(messages, locale)) permanentRedirect(`/${locale}/levels/${level}/lessons/${renamed}`);
  const t = messages[locale] ?? messages.vi;
  return <LessonDetailClient slug={slug} levelCode={level.toUpperCase()} labels={t.lessonDetail} locale={locale} />;
}
