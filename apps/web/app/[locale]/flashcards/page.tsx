import type { Metadata } from "next";
import { Suspense } from "react";
import en from "../../../messages/en.json";
import ja from "../../../messages/ja.json";
import vi from "../../../messages/vi.json";
import { RequireAuth } from "../../../components/auth/require-auth";
import { FlashcardsPageClient } from "./_components/flashcards-page-client";

const messages: Record<string, typeof vi> = { ja, vi, en };

export async function generateMetadata({
  params,
  searchParams
}: {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{ tab?: string; deckId?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const sp = (await searchParams) ?? {};
  const t = messages[locale] ?? messages.vi;
  const isReview = sp.tab === "review" || (sp.tab !== "library" && typeof sp.deckId === "string");
  const title = isReview ? t.flashcards.title : t.decks.libraryPageTitle;
  return { title: `${title} — Kiokoto` };
}

export default async function FlashcardsPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: keyof typeof messages }>;
  searchParams: Promise<{ tab?: string; deckId?: string; cloneToken?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  const t = messages[locale] ?? messages.vi;
  const deckIdOk =
    typeof sp.deckId === "string" &&
    /^[\da-f]{8}-[\da-f]{4}-[1-5][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(sp.deckId);
  const hasCloneToken = typeof sp.cloneToken === "string" && sp.cloneToken.trim().length > 0;
  const initialMain =
    sp.tab === "library" || hasCloneToken
      ? ("library" as const)
      : sp.tab === "review" || deckIdOk
        ? ("review" as const)
        : ("library" as const);

  return (
    <RequireAuth
      locale={locale}
      title={initialMain === "review" ? t.flashcards.title : t.decks.libraryPageTitle}
    >
      <Suspense
        fallback={
          <div
            aria-busy="true"
            className="mx-auto min-h-[50vh] w-full max-w-7xl animate-pulse rounded-2xl bg-paper/70 px-3 py-10 sm:px-5"
          />
        }
      >
        <FlashcardsPageClient
          adLabels={t.adSurface}
          cardgenLabels={t.cardgen}
          deckLabels={t.decks}
          flashcardLabels={t.flashcards}
          initialMain={initialMain}
          locale={locale}
          reviewSessionLabels={t.reviewSession}
        />
      </Suspense>
    </RequireAuth>
  );
}
