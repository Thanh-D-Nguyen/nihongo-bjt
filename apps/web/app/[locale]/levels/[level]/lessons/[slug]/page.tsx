import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { currentLessonSlug } from "../../../../../../lib/legacy-lesson-slug";
import { fetchPublicJson } from "../../../../../../lib/public-api";
import vi from "../../../../../../messages/vi.json";
import en from "../../../../../../messages/en.json";
import ja from "../../../../../../messages/ja.json";
import { LessonDetailClient } from "./_components/lesson-detail-client";

const messages: Record<string, typeof vi> = { ja, vi, en };

type LessonTitleInfo = { levelCode?: string; sortOrder?: number; titleVi?: string; titleJa?: string };

/** Names the tab after the lesson, e.g. "J5 Bài 1: Chào buổi sáng — Kiokoto" (report #8). */
export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; level: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, level, slug } = await params;
  const t = messages[locale] ?? messages.vi;
  const lesson = await fetchPublicJson<LessonTitleInfo>(`/api/levels/lessons/${encodeURIComponent(slug)}`);
  const name = locale === "ja" ? lesson?.titleJa || lesson?.titleVi : lesson?.titleVi || lesson?.titleJa;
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
