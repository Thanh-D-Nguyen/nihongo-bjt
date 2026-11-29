import type { Metadata } from "next";
import vi from "../../../messages/vi.json";
import en from "../../../messages/en.json";
import ja from "../../../messages/ja.json";
import { KanjiGroupsClient } from "./_components/kanji-groups-client";

const messages: Record<string, typeof vi> = { ja, vi, en };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = messages[locale] ?? messages.vi;
  return { title: `${t.kanjiGroups.title} — Kiokoto` };
}

// Kanji home: the illustrated thematic card grid (SPEC Phase 1). This page
// previously redirected to /search?scope=kanji; the grid is now the primary
// kanji browsing experience and cards link into the existing detail pages.
export default async function KanjiPage({
  params
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = messages[locale] ?? messages.vi;
  return <KanjiGroupsClient labels={t.kanjiGroups} locale={locale} />;
}
