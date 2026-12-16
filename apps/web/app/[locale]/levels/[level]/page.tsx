import type { Metadata } from "next";
import vi from "../../../../messages/vi.json";
import en from "../../../../messages/en.json";
import ja from "../../../../messages/ja.json";
import { LevelDetailClient } from "./_components/level-detail-client";

const messages: Record<string, typeof vi> = { ja, vi, en };

export async function generateMetadata({
  params
}: {
  params: Promise<{ locale: string; level: string }>;
}): Promise<Metadata> {
  const { locale, level } = await params;
  const t = messages[locale] ?? messages.vi;
  let code = level;
  try {
    code = decodeURIComponent(level);
  } catch {
    // keep the raw segment
  }
  // Each level gets its own tab name instead of the levels list's (report #8).
  return { title: `${code.toUpperCase()} — ${t.levels.title} — Kiokoto` };
}

export default async function LevelDetailPage({
  params
}: {
  params: Promise<{ level: string; locale: keyof typeof messages }>;
}) {
  const { level, locale } = await params;
  const t = messages[locale] ?? messages.vi;
  return <LevelDetailClient code={level.toUpperCase()} labels={t.levelDetail} locale={locale} />;
}
