"use client";

import {
  DEFAULT_FLASHCARD_THEME,
  flashcardThemeConfigSchema,
  type FlashcardThemeConfig
} from "@nihongo-bjt/shared";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  SectionHeader,
  TabButton,
  TabsList
} from "@nihongo-bjt/ui";
import Link from "next/link";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import {
  IconBookmark,
  IconDeck,
  IconReview,
  IconSearch,
  IconSpark
} from "../../../_components/app-icons";
import { AdSlot, type AdSlotLabels } from "../../_components/ads/ad-slot";
import {
  RevengeModeWidget,
  type RevengeModeLabels
} from "../../_components/homepage/revenge-mode-widget";
import { useGoAuth } from "../../../../lib/go-auth-provider";
import { queueSizeForUser } from "../../../../lib/offline-review-queue";
import { learnerApiFetch } from "../../../../lib/learner-api";
import { DeckBrowser, type DeckLabels, type LibraryDeckFilter } from "./deck-browser";
import { FlashcardStylePickerModal } from "./flashcard-style-picker";
import { flushQueuedReviewsInBatches, type FlashcardLabels } from "./flashcards-client";
import { ReviewSession, type ReviewSessionLabels } from "./review-session";
import { AutoGenDialog, type CardgenLabels } from "./auto-gen-dialog";

type MainView = "review" | "library";

const DECK_SCOPE_ID_RE = /^[\da-f]{8}-[\da-f]{4}-[1-5][\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i;

function isDeckScopeId(raw: string | null): raw is string {
  return raw !== null && DECK_SCOPE_ID_RE.test(raw);
}

export function FlashcardsPageClient({
  adLabels,
  cardgenLabels,
  deckLabels,
  flashcardLabels,
  initialMain,
  locale,
  reviewSessionLabels
}: {
  adLabels: AdSlotLabels;
  cardgenLabels: CardgenLabels;
  deckLabels: DeckLabels;
  flashcardLabels: FlashcardLabels;
  initialMain: MainView;
  locale: string;
  reviewSessionLabels: ReviewSessionLabels;
}) {
  const { userId } = useGoAuth();
  const tabListId = useId();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const deckIdParam = searchParams.get("deckId");
  const scopeDeckId = isDeckScopeId(deckIdParam) ? deckIdParam : null;
  const tabParam = searchParams.get("tab");
  const cloneTokenParam = searchParams.get("cloneToken");
  const hasCloneToken = Boolean(cloneTokenParam && cloneTokenParam.trim().length > 0);
  const explicitMain: MainView | null =
    tabParam === "library" || hasCloneToken
      ? "library"
      : tabParam === "review" || scopeDeckId !== null
        ? "review"
        : null;
  const [main, setMain] = useState<MainView>(explicitMain ?? initialMain);
  const [deckFilter, setDeckFilter] = useState<LibraryDeckFilter>("my");
  const [createOpen, setCreateOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [heroDue, setHeroDue] = useState<number | null>(null);
  const [dueResolved, setDueResolved] = useState(explicitMain !== null || !userId);
  const [heroPending, setHeroPending] = useState<number | null>(null);
  const [sessionActive, setSessionActive] = useState(false);
  const [autoGenOpen, setAutoGenOpen] = useState(false);
  const [stylePickerOpen, setStylePickerOpen] = useState(false);
  const [styleConfig, setStyleConfig] = useState<FlashcardThemeConfig>(
    DEFAULT_FLASHCARD_THEME.config
  );
  const [styleReady, setStyleReady] = useState(false);
  const explicitMainRef = useRef<MainView | null>(explicitMain);
  const userSwitchedTabRef = useRef(false);
  const autoDefaultResolvedRef = useRef(explicitMain !== null);

  // Fetch active flashcard style on mount
  useEffect(() => {
    learnerApiFetch("/api/flashcards/styles/active")
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        const parsed = flashcardThemeConfigSchema.safeParse(data?.config);
        if (parsed.success) setStyleConfig(parsed.data);
      })
      .catch(() => undefined)
      .finally(() => setStyleReady(true));
  }, []);

  const activeScopeDeckId = main === "review" ? scopeDeckId : null;

  const refreshDueHero = useCallback(async () => {
    if (!userId) {
      setDueResolved(true);
      return;
    }
    try {
      const params = new URLSearchParams({
        limit: "500",
        userId
      });
      if (activeScopeDeckId) {
        params.set("deckId", activeScopeDeckId);
      }
      const r = await learnerApiFetch(`/api/flashcards/reviews/due?${params.toString()}`);
      if (!r.ok) return;
      const j = (await r.json()) as unknown[];
      const dueCount = Array.isArray(j) ? j.length : 0;
      setHeroDue(dueCount);
      if (
        explicitMainRef.current === null &&
        !userSwitchedTabRef.current &&
        !autoDefaultResolvedRef.current
      ) {
        autoDefaultResolvedRef.current = true;
        if (dueCount > 0) {
          setMain("review");
        }
      }
    } catch {
      /* keep previous dash */
    } finally {
      if (
        explicitMainRef.current === null &&
        !userSwitchedTabRef.current &&
        !autoDefaultResolvedRef.current
      ) {
        autoDefaultResolvedRef.current = true;
      }
      setDueResolved(true);
    }
  }, [activeScopeDeckId, userId]);

  useEffect(() => {
    void refreshDueHero();
  }, [refreshDueHero]);

  const syncOfflineReviews = useCallback(async () => {
    if (!userId) return;
    let count: number;
    try {
      count = await queueSizeForUser(userId);
    } catch {
      return;
    }
    if (count === 0 || (typeof navigator !== "undefined" && !navigator.onLine)) {
      setHeroPending(count);
      return;
    }
    const outcome = await flushQueuedReviewsInBatches(userId);
    setHeroPending(outcome.remaining);
    if (outcome.drained > outcome.remaining) {
      void refreshDueHero();
    }
  }, [refreshDueHero, userId]);

  useEffect(() => {
    void syncOfflineReviews();
  }, [syncOfflineReviews, main, deckFilter, createOpen]);

  useEffect(() => {
    if (!userId || typeof window === "undefined") return;
    const onOnline = () => {
      void syncOfflineReviews();
    };
    window.addEventListener("online", onOnline);
    return () => {
      window.removeEventListener("online", onOnline);
    };
  }, [syncOfflineReviews, userId]);

  const revengeLabels = useMemo<Partial<RevengeModeLabels>>(
    () => ({
      answerError: flashcardLabels.revengeAnswerError,
      close: flashcardLabels.revengeClose,
      completeScore: flashcardLabels.revengeCompleteScore,
      completeTitle: flashcardLabels.revengeCompleteTitle,
      loadError: flashcardLabels.revengeLoadError,
      loading: flashcardLabels.revengeLoading,
      questionCounter: flashcardLabels.revengeQuestionCounter,
      retry: flashcardLabels.revengeRetry,
      startCta: flashcardLabels.revengeStartCta,
      subtitle: flashcardLabels.revengeSubtitle,
      title: flashcardLabels.revengeTitle
    }),
    [flashcardLabels]
  );

  const railItems = useMemo(
    () => [
      {
        description: flashcardLabels.libraryReviewDescription ?? flashcardLabels.sessionFocusHint,
        icon: <IconReview aria-hidden size={18} />,
        id: "review" as const,
        label: flashcardLabels.libraryNavReview ?? flashcardLabels.reviewTab
      },
      {
        description: flashcardLabels.libraryNavMySetsDescription ?? deckLabels.subtitle,
        icon: <IconDeck aria-hidden size={18} />,
        id: "my" as const,
        label: flashcardLabels.libraryNavMySets ?? deckLabels.myDecks
      },
      {
        description: flashcardLabels.libraryNavPublicDescription ?? "",
        icon: <IconSearch aria-hidden size={18} />,
        id: "public" as const,
        label: flashcardLabels.libraryNavPublicSets ?? deckLabels.publicDecks
      },
      {
        description: flashcardLabels.libraryNavRecentDescription ?? "",
        icon: <IconSpark aria-hidden size={18} />,
        id: "recent" as const,
        label: flashcardLabels.libraryNavRecent ?? flashcardLabels.libraryRecentTitle
      },
      {
        description: flashcardLabels.libraryNavCreateDescription ?? "",
        icon: <IconBookmark aria-hidden size={18} />,
        id: "create" as const,
        label: flashcardLabels.libraryNavCreate ?? deckLabels.createDeck
      }
    ],
    [deckLabels, flashcardLabels]
  );

  const waitingForDefaultTab =
    explicitMain === null && !dueResolved && !userSwitchedTabRef.current;

  const activeRail = useMemo(() => {
    if (waitingForDefaultTab) return null;
    if (main === "review") return "review" as const;
    if (createOpen) return "create" as const;
    return deckFilter;
  }, [waitingForDefaultTab, main, createOpen, deckFilter]);

  useEffect(() => {
    explicitMainRef.current = explicitMain;
    if (explicitMain !== null) {
      autoDefaultResolvedRef.current = true;
      setMain(explicitMain);
      setDueResolved(true);
      return;
    }
    if (!autoDefaultResolvedRef.current) {
      setMain(initialMain);
    }
  }, [explicitMain, initialMain]);

  const syncTabToUrl = useCallback(
    (next: MainView) => {
      const p = new URLSearchParams(searchParams.toString());
      p.set("tab", next);
      p.delete("deckId");
      const q = p.toString();
      router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams]
  );

  const selectRail = (id: (typeof railItems)[number]["id"]) => {
    userSwitchedTabRef.current = true;
    autoDefaultResolvedRef.current = true;
    setDueResolved(true);
    if (id === "review") {
      setMain("review");
      syncTabToUrl("review");
      setCreateOpen(false);
      void refreshDueHero();
      return;
    }
    setMain("library");
    syncTabToUrl("library");
    setCreateOpen(id === "create");
    if (id === "my" || id === "public" || id === "recent") {
      setDeckFilter(id);
    }
    if (id === "create") {
      setDeckFilter((prev) => prev);
    }
  };

  const showLibrarySearch = !waitingForDefaultTab && main === "library";

  return (
    <main className="w-full space-y-5 pb-[calc(4rem+env(safe-area-inset-bottom))]">
      <section className="overflow-hidden rounded-[1.75rem] border border-ink/10 bg-surface shadow-[0_18px_50px_-38px_rgba(15,23,42,0.5)]">
        <div className="flex flex-col gap-5 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">
              {flashcardLabels.libraryHeroKicker ?? flashcardLabels.eyebrow}
            </p>
            <h1 className="mt-1.5 max-w-2xl text-2xl font-black tracking-tight text-ink sm:text-3xl">
              {flashcardLabels.libraryHeroTitle ?? flashcardLabels.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm font-medium leading-relaxed text-muted">
              {flashcardLabels.libraryDecksDescription ?? deckLabels.subtitle}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:max-w-[34rem] lg:justify-end">
            <button
              className="col-span-2 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-sm font-bold text-surface outline-none ring-offset-2 transition-colors hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-wait disabled:opacity-55 sm:col-span-1"
              disabled={!styleReady}
              onClick={() => {
                selectRail("review");
                if (heroDue !== null && heroDue > 0) {
                  setSessionActive(true);
                }
              }}
              type="button"
            >
              <IconReview aria-hidden size={16} />
              {flashcardLabels.libraryNavReview ?? flashcardLabels.reviewTab}
              {heroDue !== null && heroDue > 0 ? (
                <span className="ml-0.5 rounded-full bg-surface/15 px-2 py-0.5 text-xs font-black tabular-nums">
                  {heroDue}
                </span>
              ) : null}
            </button>
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/12 bg-paper px-4 py-2.5 text-sm font-bold text-ink outline-none ring-offset-2 transition-colors hover:border-ink/20 hover:bg-white focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() => setAutoGenOpen(true)}
              type="button"
            >
              <IconSpark aria-hidden size={16} />
              {cardgenLabels.title}
            </button>
            <button
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/12 bg-paper px-4 py-2.5 text-sm font-bold text-ink outline-none ring-offset-2 transition-colors hover:border-ink/20 hover:bg-white focus-visible:ring-2 focus-visible:ring-accent"
              onClick={() => setStylePickerOpen(true)}
              type="button"
            >
              <span aria-hidden>🎨</span>
              {flashcardLabels.stylePickerTitle}
            </button>
          </div>
          {!waitingForDefaultTab && main === "library" && !createOpen ? (
            <AdSlot labels={adLabels} locale={locale} placementCode="flashcard_library_inline" />
          ) : null}
        </div>
        <div className="grid grid-cols-2 border-t border-ink/[0.08] bg-paper/55 sm:flex sm:justify-end">
          <div className="flex min-h-12 items-center justify-center px-4 text-xs font-semibold text-muted sm:justify-start">
            <span className="tabular-nums">
              {`${flashcardLabels.statDueSession}: `}
              <span className="font-black text-ink">{heroDue ?? "—"}</span>
            </span>
          </div>
          <div className="flex min-h-12 items-center justify-center border-l border-ink/[0.08] px-4 text-xs font-semibold text-muted sm:justify-start">
            <span className="tabular-nums">
              {`${flashcardLabels.statPendingSync}: `}
              <span className="font-black text-ink">{heroPending ?? "—"}</span>
            </span>
          </div>
        </div>
      </section>
      <div className="space-y-3 lg:mb-4">
        {/* Mobile segmented rail */}
        <div className="sticky top-16 z-20 -mx-4 border-y border-ink/8 bg-paper/94 px-4 py-2 backdrop-blur-md sm:-mx-6 lg:hidden">
          <TabsList
            aria-label={flashcardLabels.libraryMobileNavAria ?? flashcardLabels.title}
            className="flex w-full overflow-x-auto border-0 bg-transparent p-0 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {railItems.map((item) => {
              const selected = activeRail === item.id;
              return (
                <TabButton
                  active={selected}
                  className="shrink-0"
                  key={item.id}
                  onClick={() => selectRail(item.id)}
                >
                  {item.label}
                </TabButton>
              );
            })}
          </TabsList>
          {showLibrarySearch ? (
            <label className="mt-2 block px-1" htmlFor={`${tabListId}-msearch`}>
              <span className="sr-only">{flashcardLabels.librarySearchPlaceholder}</span>
              <Input
                id={`${tabListId}-msearch`}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={flashcardLabels.librarySearchPlaceholder}
                type="search"
                value={searchQuery}
              />
            </label>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,244px)_minmax(0,1fr)] lg:gap-8">
        <aside className="hidden lg:block lg:sticky lg:top-24 lg:self-start lg:space-y-3">
          {showLibrarySearch ? (
            <Card className="rounded-xl">
              <CardContent className="p-2">
                <label className="sr-only" htmlFor={`${tabListId}-search`}>
                  {flashcardLabels.librarySearchPlaceholder}
                </label>
                <Input
                  className="min-h-10 rounded-lg bg-paper/70 shadow-none focus:bg-white"
                  id={`${tabListId}-search`}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={flashcardLabels.librarySearchPlaceholder}
                  type="search"
                  value={searchQuery}
                />
              </CardContent>
            </Card>
          ) : null}

          <nav
            aria-label={flashcardLabels.librarySidebarAria ?? flashcardLabels.title}
            className="rounded-2xl border border-ink/10 bg-surface p-1.5 shadow-sm"
            id={tabListId}
            role="tablist"
          >
            {railItems.map((item) => {
              const selected = activeRail === item.id;
              return (
                <button
                  aria-controls={`${tabListId}-${item.id}-panel`}
                  aria-selected={selected}
                  className={`mb-1 flex w-full items-start gap-2.5 rounded-xl px-3 py-3 text-left outline-none ring-offset-2 transition last:mb-0 focus-visible:ring-2 focus-visible:ring-accent ${
                    selected ? "bg-ink text-surface" : "text-muted hover:bg-paper/80 hover:text-ink"
                  }`}
                  id={`${tabListId}-${item.id}`}
                  key={item.id}
                  onClick={() => selectRail(item.id)}
                  role="tab"
                  type="button"
                >
                  <span className="mt-0.5 shrink-0">{item.icon}</span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold leading-tight">{item.label}</span>
                    {item.description ? (
                      <span
                        className={`mt-1 block text-[11px] font-semibold leading-snug ${
                          selected ? "text-surface/80" : "text-muted"
                        }`}
                      >
                        {item.description}
                      </span>
                    ) : null}
                  </span>
                </button>
              );
            })}
          </nav>

          <Card className="rounded-xl border-accent/15 bg-accent/8 shadow-none">
            <CardHeader className="p-3 pb-0">
              <CardTitle className="flex items-center gap-2 text-xs uppercase tracking-[0.12em] text-accent">
                <IconSpark aria-hidden size={16} />
                {flashcardLabels.libraryStudyGoal ?? flashcardLabels.eyebrow}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-2">
              <p className="text-xs font-semibold leading-snug text-ink">
                {flashcardLabels.sessionFocusHint}
              </p>
            </CardContent>
          </Card>
        </aside>

        <div className="min-w-0 space-y-4">
          {!waitingForDefaultTab ? (
            <SectionHeader
              title={
                main === "review"
                  ? (flashcardLabels.libraryNavReview ?? flashcardLabels.reviewTab)
                  : (flashcardLabels.libraryNavDecks ?? deckLabels.title)
              }
              description={
                main === "review"
                  ? flashcardLabels.libraryReviewDescription
                  : flashcardLabels.libraryDecksDescription
              }
              actions={
                main === "library" ? (
                  <Button
                    size="sm"
                    variant="secondary"
                    type="button"
                    onClick={() => selectRail("review")}
                  >
                    <IconReview aria-hidden size={16} />
                    {flashcardLabels.libraryNavReview ?? flashcardLabels.reviewTab}
                  </Button>
                ) : undefined
              }
            />
          ) : null}
          <div
            aria-labelledby={activeRail ? `${tabListId}-${activeRail}` : undefined}
            className="min-h-[12rem] rounded-2xl border border-ink/10 bg-surface p-3 sm:p-4"
            id={activeRail ? `${tabListId}-${activeRail}-panel` : `${tabListId}-loading-panel`}
            role="tabpanel"
          >
            {waitingForDefaultTab ? (
              <div
                aria-busy="true"
                className="min-h-[12rem] animate-pulse rounded-xl bg-paper/70"
              />
            ) : main === "review" ? (
              <div className="space-y-4">
                <RevengeModeWidget labels={revengeLabels} locale={locale} />
                {heroDue === null ? (
                  <div
                    aria-busy="true"
                    className="mx-auto flex max-w-lg flex-col items-center gap-4 px-3 py-10 text-center sm:py-14"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ink/10 bg-paper text-muted">
                      <IconReview aria-hidden size={30} />
                    </div>
                    <p className="text-sm font-medium text-muted">
                      {reviewSessionLabels.loadingCards}
                    </p>
                  </div>
                ) : heroDue === 0 ? (
                  <div className="mx-auto flex max-w-lg flex-col items-center gap-5 px-3 py-10 text-center sm:py-14">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-ink/12 bg-paper text-ink">
                      <IconDeck aria-hidden size={30} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-ink">
                        {reviewSessionLabels.emptyDueTitle ?? "No cards due right now"}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {reviewSessionLabels.emptyDueDesc ??
                          "Add words from Search or browse decks to build your first review queue."}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                      <Link
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-bold text-surface outline-none ring-offset-2 transition-colors hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent"
                        href={`/${locale}/search`}
                      >
                        <IconSearch aria-hidden size={16} />
                        {reviewSessionLabels.emptyDueCtaSearch ?? "Add cards from Search"}
                      </Link>
                      <button
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-ink/15 bg-paper px-6 text-sm font-bold text-ink outline-none ring-offset-2 transition-colors hover:border-ink/25 hover:bg-surface focus-visible:ring-2 focus-visible:ring-accent"
                        data-empty-cta="decks"
                        onClick={() => selectRail("my")}
                        type="button"
                      >
                        <IconDeck aria-hidden size={16} />
                        {reviewSessionLabels.emptyDueCtaDecks ?? deckLabels.title}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto flex max-w-lg flex-col items-center gap-5 px-3 py-10 text-center sm:py-14">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-leaf/20 bg-leaf-soft text-leaf-strong">
                      <IconReview aria-hidden size={30} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-ink">
                        {reviewSessionLabels.entryTitle}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {reviewSessionLabels.entrySubtitle.replace("{n}", String(heroDue))}
                      </p>
                    </div>
                    <button
                      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-ink px-7 text-sm font-bold text-surface outline-none ring-offset-2 transition-colors hover:bg-ink/90 focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-wait disabled:opacity-55"
                      disabled={!styleReady}
                      onClick={() => setSessionActive(true)}
                      type="button"
                    >
                      {reviewSessionLabels.startSession}
                      <span aria-hidden className="ml-2">
                        →
                      </span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <DeckBrowser
                createMode={createOpen}
                filter={deckFilter}
                labels={deckLabels}
                locale={locale}
                onCreateModeChange={setCreateOpen}
                onDeckCreated={async ({ startReview }) => {
                  if (startReview) {
                    userSwitchedTabRef.current = true;
                    setDueResolved(true);
                    setCreateOpen(false);
                    setMain("review");
                    syncTabToUrl("review");
                    await refreshDueHero();
                  }
                }}
                onDecksChanged={() => void refreshDueHero()}
                searchQuery={searchQuery}
              />
            )}
          </div>
        </div>
      </div>

      {/* Immersive review session overlay */}
      {sessionActive ? (
        <ReviewSession
          autoStart
          labels={reviewSessionLabels}
          locale={locale}
          scopeDeckId={scopeDeckId}
          styleConfig={styleConfig}
          onExit={() => {
            setSessionActive(false);
            void syncOfflineReviews();
            void refreshDueHero();
          }}
        />
      ) : null}
      <AutoGenDialog
        open={autoGenOpen}
        onClose={() => setAutoGenOpen(false)}
        locale={locale}
        labels={cardgenLabels}
      />
      <FlashcardStylePickerModal
        open={stylePickerOpen}
        onClose={() => setStylePickerOpen(false)}
        onStyleApplied={(config) => setStyleConfig(config)}
        labels={flashcardLabels}
      />
    </main>
  );
}
