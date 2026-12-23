"use client";

import { AppShell, Badge, cn } from "@nihongo-bjt/ui";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type ComponentType,
  type FormEvent,
  type MouseEvent,
  type ReactNode,
  type SVGProps,
  useEffect,
  useMemo,
  useRef,
  useState
} from "react";

import { useGoAuth } from "../../lib/go-auth-provider";
import { learnerApiFetchOptional } from "../../lib/learner-api";
import { useLessonFocus } from "../[locale]/levels/[level]/lessons/[slug]/_components/lesson-focus";
import { AnnouncementStrip } from "./announcement-strip";
import { BrandFull } from "./brand-logo";
import { CompanionBot, type CompanionBotLabels } from "./companion-bot";
import { LocaleSwitcher, type LocaleSwitcherLabels } from "./locale-switcher";
import { NavigationProgress } from "./navigation-progress";
import { ThemeToggle } from "./theme-toggle";
import {
  IconAnalytics,
  IconDocument,
  IconHelp,
  IconHome,
  IconLevels,
  IconLogout,
  IconMessage,
  IconQuiz,
  IconReview,
  IconSearch,
  IconSettings,
  IconShield,
  IconSpark,
  IconUser
} from "./app-icons";
import {
  SearchDropdown,
  type DropdownKeyHandler,
  type SearchDropdownLabels
} from "./search-dropdown";

/* ── Scroll-aware hook: detects when user has scrolled past threshold ── */
function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

export type LearnerNavLabels = {
  account: string;
  achievements: string;
  analytics: string;
  ariaMain: string;
  battle: string;
  brand: string;
  cardgen: string;
  dailyStandup: string;
  dictionary: string;
  examPrep: string;
  exercises: string;
  explore: string;
  footerCopyright: string;
  footerFeedback: string;
  footerLegal: string;
  footerHelp: string;
  footerLearning: string;
  footerPricing: string;
  footerPrivacy: string;
  footerProductSummary: string;
  footerSupport: string;
  footerTerms: string;
  grammarNav: string;
  home: string;
  kanjiNav: string;
  learn: string;
  levelsNav: string;
  magazine: string;
  myPlan: string;
  myProgress: string;
  quiz: string;
  review: string;
  saved: string;
  search: string;
  searchClose: string;
  searchPlaceholder: string;
  sessionChecking: string;
  pageLoading?: string;
  settings: string;
  signOut: string;
  signIn: string;
  userFallback: string;
  localeSwitcher: string;
  localeSwitcherAria: string;
  localeVi: string;
  localeJa: string;
  localeEn: string;
  themeToggleToDark: string;
  themeToggleToLight: string;
};

type PrimaryNavItem = {
  active: boolean;
  badge: number;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;
  key: string;
  label: string;
};

function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith("/")) {
    return path.slice(0, -1);
  }
  return path;
}

export function LearnerAppFrame({
  children,
  companionLabels,
  locale,
  nav,
  searchLabels
}: {
  children: ReactNode;
  companionLabels: CompanionBotLabels;
  locale: string;
  nav: LearnerNavLabels;
  searchLabels: SearchDropdownLabels;
}) {
  const router = useRouter();
  const pathname = normalizePath(usePathname() ?? "");
  const base = `/${locale}`;
  const scrolled = useScrolled();
  /* A pilot lesson brings its own bottom bar (WEB-651). */
  const lessonFocus = useLessonFocus();
  const {
    isAuthenticated,
    displayName,
    email,
    loading: authLoading,
    logout
  } = useGoAuth();
  const [mounted, setMounted] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState("");
  const [globalSearchOpen, setGlobalSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchKeyHandlerRef = useRef<DropdownKeyHandler | null>(null);
  const mobileSearchKeyHandlerRef = useRef<DropdownKeyHandler | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement | null>(null);
  const userMenuRef = useRef<HTMLDivElement | null>(null);
  const [isMac, setIsMac] = useState(true);
  const [showSessionBadge, setShowSessionBadge] = useState(false);
  useEffect(() => {
    setMounted(true);
    setIsMac(/Mac|iPhone|iPad/u.test(window.navigator.platform || window.navigator.userAgent));
  }, []);

  /* Only mention the session check when it is slow, not on every page (report #9). */
  useEffect(() => {
    if (!authLoading) {
      setShowSessionBadge(false);
      return;
    }
    const timer = window.setTimeout(() => setShowSessionBadge(true), 1500);
    return () => window.clearTimeout(timer);
  }, [authLoading]);

  /* ── Global keyboard shortcut: Cmd/Ctrl+K focuses search ── */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const input = window.matchMedia("(max-width: 767px)").matches
          ? mobileSearchInputRef.current
          : searchInputRef.current;
        if (!input) {
          // On the search page the page's own box is the only search box (report #22).
          document.querySelector<HTMLInputElement>('input[type="search"]')?.focus();
          return;
        }
        input.focus();
        setGlobalSearchOpen(true);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const [dueCount, setDueCount] = useState(0);
  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    learnerApiFetchOptional("/api/review/next?limit=100")
      .then((r) => (r && r.ok ? r.json() : []))
      .then((data: unknown) => {
        if (!cancelled) setDueCount(Array.isArray(data) ? data.length : 0);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (!userMenuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (userMenuOpen && !userMenuRef.current?.contains(event.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [userMenuOpen]);

  const hideChrome = pathname === `${base}/register` || pathname === `${base}/quiz/session`;
  const showCompanionMascot = pathname === base || pathname === `${base}/me`;
  /* Report #22: the search page has its own search box, so the header box is left out there. */
  const onSearchPage = pathname === `${base}/search` || pathname.startsWith(`${base}/search/`);

  const reviewHref = dueCount > 0 ? `${base}/flashcards?tab=review` : `${base}/flashcards`;

  /* ── Canonical 5-item primary nav (shared across desktop header and mobile bottom bar) ── */
  const primaryNavItems = useMemo<PrimaryNavItem[]>(() => {
    const matchesSegment = (segment: string) => {
      const target = `${base}/${segment}`;
      return pathname === target || pathname.startsWith(`${target}/`);
    };

    return [
      {
        active: pathname === base,
        badge: 0,
        href: base,
        icon: IconHome,
        key: "home",
        label: nav.home
      },
      {
        active: ["levels", "scenarios", "news", "radar"].some(matchesSegment),
        badge: 0,
        href: `${base}/levels`,
        icon: IconLevels,
        key: "learn",
        label: nav.learn
      },
      {
        active: matchesSegment("flashcards"),
        badge: dueCount,
        href: reviewHref,
        icon: IconReview,
        key: "review",
        label: nav.review
      },
      {
        active: ["quiz", "exercises", "battle"].some(matchesSegment),
        badge: 0,
        href: `${base}/quiz`,
        icon: IconQuiz,
        key: "examPrep",
        label: nav.examPrep
      },
      {
        active: ["search", "dictionary", "kanji", "grammar", "saved"].some(matchesSegment),
        badge: 0,
        href: `${base}/search`,
        icon: IconSearch,
        key: "search",
        label: nav.search
      }
    ];
  }, [
    base,
    dueCount,
    nav.examPrep,
    nav.home,
    nav.learn,
    nav.review,
    nav.search,
    pathname,
    reviewHref
  ]);

  const footerLinks = useMemo(
    () => [
      {
        items: [
          { href: base, icon: IconHome, label: nav.home },
          { href: `${base}/levels`, icon: IconLevels, label: nav.learn },
          { href: `${base}/flashcards`, icon: IconReview, label: nav.review },
          { href: `${base}/quiz`, icon: IconQuiz, label: nav.examPrep },
          { href: `${base}/search`, icon: IconSearch, label: nav.search },
          { href: `${base}/pricing`, icon: IconSpark, label: nav.footerPricing }
        ],
        title: nav.footerLearning
      },
      {
        items: [
          { href: `${base}/help`, icon: IconHelp, label: nav.footerHelp },
          { href: `${base}/feedback`, icon: IconMessage, label: nav.footerFeedback }
        ],
        title: nav.footerSupport
      },
      {
        items: [
          { href: `${base}/privacy`, icon: IconShield, label: nav.footerPrivacy },
          { href: `${base}/terms`, icon: IconDocument, label: nav.footerTerms }
        ],
        title: nav.footerLegal
      }
    ],
    [base, nav]
  );

  if (hideChrome) {
    return <>{children}</>;
  }

  const userLabel = displayName || email || nav.userFallback;
  const userInitial = userLabel.trim().charAt(0).toUpperCase() || "N";

  function submitGlobalSearch(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    const q = globalSearchQuery.trim();
    setGlobalSearchOpen(false);
    router.push(q ? `${base}/search?q=${encodeURIComponent(q)}` : `${base}/search`);
  }

  function handleLogout(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    setUserMenuOpen(false);
    void logout();
  }

  return (
    // A pilot lesson has its own header and bottom bar; the shell padding is for the tab bar.
    <AppShell className={lessonFocus ? "[&>div]:pb-0" : undefined}>
      <NavigationProgress label={nav.pageLoading ?? nav.sessionChecking} />
      {lessonFocus ? null : (
      <header
        className={cn(
          "sticky top-0 z-40 -mx-4 mb-5 bg-paper/95 px-4 backdrop-blur-2xl transition-[box-shadow,border-color,min-height] duration-200 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8 relative",
          scrolled
            ? "border-b border-ink/10 shadow-[0_2px_16px_rgba(23,33,31,0.06)]"
            : "border-b border-transparent"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center gap-2 transition-[min-height] duration-200 sm:gap-4",
            scrolled ? "min-h-12" : "min-h-16"
          )}
        >
          {/* Brand */}
          <Link
            aria-label={nav.brand}
            className="group inline-flex min-h-10 min-w-0 shrink-0 items-center rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-2 focus-visible:ring-offset-paper"
            href={base}
          >
            <BrandFull
              className={cn(
                "transition-all duration-200 group-hover:-translate-y-0.5",
                scrolled && "scale-[0.88] origin-left"
              )}
              labelClassName="hidden sm:inline"
            />
          </Link>

          {/* Primary nav — canonical 5-item learner IA on desktop */}
          <nav aria-label={nav.ariaMain} className="hidden shrink-0 items-center gap-1 lg:flex">
            {primaryNavItems.map((item) => (
              <Link
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 text-sm font-semibold transition-colors",
                  item.active
                    ? "bg-ink text-surface shadow-sm"
                    : "text-muted hover:bg-ink/5 hover:text-ink"
                )}
                href={item.href}
                key={item.key}
              >
                <item.icon aria-hidden="true" className="shrink-0" size={18} />
                <span>{item.label}</span>
                {item.badge > 0 ? (
                  <span
                    className={cn(
                      "inline-flex min-w-5 items-center justify-center rounded-full px-1 py-0.5 text-[10px] font-bold leading-none",
                      item.active ? "bg-surface/20 text-surface" : "bg-accent/15 text-accent"
                    )}
                  >
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                ) : null}
              </Link>
            ))}
          </nav>

          {/* Search — fills remaining space */}
          {onSearchPage ? <div aria-hidden className="min-w-0 flex-1" /> : null}
          {onSearchPage ? null : (
          <form
            className="relative hidden min-w-48 flex-1 md:block"
            role="search"
            onSubmit={submitGlobalSearch}
          >
            <label className="sr-only" htmlFor="learner-global-search">
              {nav.search}
            </label>
            <div className="flex h-10 min-w-0 items-center rounded-xl border border-ink/8 bg-surface/80 text-sm text-muted shadow-sm transition focus-within:border-accent/35 focus-within:ring-2 focus-within:ring-accent/15">
              <button
                aria-label={nav.search}
                className="inline-flex h-full w-10 shrink-0 items-center justify-center rounded-l-xl text-muted transition hover:text-ink"
                type="submit"
              >
                <IconSearch aria-hidden size={17} />
              </button>
              <input
                ref={searchInputRef}
                aria-autocomplete="list"
                aria-expanded={globalSearchOpen}
                autoComplete="off"
                className="learner-topbar-search h-full min-w-0 flex-1 bg-transparent pr-3 text-sm text-ink outline-none placeholder:text-muted/70"
                id="learner-global-search"
                placeholder={nav.searchPlaceholder}
                type="search"
                value={globalSearchQuery}
                onChange={(event) => {
                  setGlobalSearchQuery(event.target.value);
                  setGlobalSearchOpen(true);
                }}
                onFocus={() => setGlobalSearchOpen(true)}
                onKeyDown={(event) => {
                  if (searchKeyHandlerRef.current?.(event)) return;
                  if (event.key === "Escape") setGlobalSearchOpen(false);
                }}
              />
              {/* Keyboard shortcut hint */}
              <kbd className="mr-2.5 hidden select-none items-center gap-0.5 rounded-md border border-ink/10 bg-paper px-1.5 py-0.5 text-[10px] font-medium text-muted/60 lg:inline-flex">
                {isMac ? <span className="text-xs">⌘</span> : <span>Ctrl</span>}K
              </kbd>
            </div>
            <SearchDropdown
              labels={searchLabels}
              locale={locale}
              open={globalSearchOpen}
              query={globalSearchQuery}
              onClose={() => setGlobalSearchOpen(false)}
              onKeyHandlerReady={(handler) => {
                searchKeyHandlerRef.current = handler;
              }}
              onSelect={setGlobalSearchQuery}
            />
          </form>
          )}

          {/* Mobile search — remains visible so search is a first-class action on small screens */}
          {onSearchPage ? null : (
          <form
            className="relative min-w-0 flex-1 md:hidden"
            role="search"
            onSubmit={submitGlobalSearch}
          >
            <label className="sr-only" htmlFor="learner-mobile-search">
              {nav.search}
            </label>
            <div className="flex h-10 min-w-0 items-center rounded-xl border border-ink/8 bg-surface/80 text-sm text-muted shadow-sm transition focus-within:border-accent/35 focus-within:ring-2 focus-within:ring-accent/15">
              <button
                aria-label={nav.search}
                className="inline-flex h-full w-10 shrink-0 items-center justify-center rounded-l-xl text-muted transition hover:text-ink"
                type="submit"
              >
                <IconSearch aria-hidden size={17} />
              </button>
              <input
                ref={mobileSearchInputRef}
                aria-autocomplete="list"
                aria-expanded={globalSearchOpen}
                autoComplete="off"
                className="learner-topbar-search h-full min-w-0 flex-1 bg-transparent pr-2 text-sm text-ink outline-none placeholder:text-muted/70"
                id="learner-mobile-search"
                placeholder={nav.searchPlaceholder}
                type="search"
                value={globalSearchQuery}
                onChange={(event) => {
                  setGlobalSearchQuery(event.target.value);
                  setGlobalSearchOpen(true);
                }}
                onFocus={() => setGlobalSearchOpen(true)}
                onKeyDown={(event) => {
                  if (mobileSearchKeyHandlerRef.current?.(event)) return;
                  if (event.key === "Escape") setGlobalSearchOpen(false);
                }}
              />
            </div>
            <SearchDropdown
              labels={searchLabels}
              locale={locale}
              open={globalSearchOpen}
              query={globalSearchQuery}
              onClose={() => setGlobalSearchOpen(false)}
              onKeyHandlerReady={(handler) => {
                mobileSearchKeyHandlerRef.current = handler;
              }}
              onSelect={setGlobalSearchQuery}
            />
          </form>
          )}

          {/* Right actions */}
          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            {mounted && authLoading && showSessionBadge ? (
              <Badge className="hidden sm:inline-flex" role="status">
                {nav.sessionChecking}
              </Badge>
            ) : null}

            {mounted ? <ThemeToggle isAuthenticated={isAuthenticated} labels={nav} /> : null}

            {mounted && isAuthenticated ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  aria-expanded={userMenuOpen}
                  aria-haspopup="menu"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 bg-gradient-to-br from-accent/10 to-accent/5 text-sm font-bold text-ink shadow-sm transition hover:border-accent/25 hover:shadow-md focus-visible:ring-2 focus-visible:ring-accent/40"
                  type="button"
                  onClick={() => setUserMenuOpen((v) => !v)}
                >
                  {userInitial}
                </button>
                {userMenuOpen ? (
                  <div
                    className="absolute right-0 top-12 z-50 w-64 overflow-hidden rounded-2xl border border-ink/10 bg-surface shadow-[0_18px_48px_rgba(23,33,31,0.14)] dark:border-white/10 dark:bg-[#1E293B] dark:shadow-[0_18px_48px_rgba(0,0,0,0.5)]"
                    role="menu"
                  >
                    {/* Profile header — click goes to unified Me page */}
                    <Link
                      className="flex items-center gap-3 border-b border-ink/8 px-4 py-3 transition-colors hover:bg-paper dark:border-white/5 dark:hover:bg-white/5"
                      href={`${base}/me`}
                      role="menuitem"
                      onClick={() => setUserMenuOpen(false)}
                    >
                      <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent/15 to-accent/5 text-xs font-bold text-ink">
                        {userInitial}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-ink">{userLabel}</p>
                        {email && email !== userLabel ? (
                          <p className="truncate text-xs text-muted dark:text-slate-400">{email}</p>
                        ) : null}
                      </div>
                      <svg
                        className="size-4 shrink-0 text-muted/40"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M8.25 4.5l7.5 7.5-7.5 7.5"
                        />
                      </svg>
                    </Link>
                    <div className="p-1.5">
                      {/* Quick links */}
                      <Link
                        className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-muted hover:bg-paper hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                        href={`${base}/me?tab=progress`}
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <IconAnalytics aria-hidden size={16} />
                        {nav.myProgress}
                      </Link>
                      <Link
                        className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-muted hover:bg-paper hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                        href={`${base}/settings/subscription`}
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <IconSpark aria-hidden size={16} />
                        {nav.myPlan}
                      </Link>
                      <Link
                        className="flex min-h-10 items-center gap-2.5 rounded-xl px-3 text-sm font-semibold text-muted hover:bg-paper hover:text-ink dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-white"
                        href={`${base}/me?tab=settings`}
                        role="menuitem"
                        onClick={() => setUserMenuOpen(false)}
                      >
                        <IconSettings aria-hidden size={16} />
                        {nav.settings}
                      </Link>
                      {/* Language switcher */}
                      <div className="my-1.5 border-t border-ink/8 dark:border-white/5" />
                      <LocaleSwitcher
                        currentLocale={locale}
                        labels={nav as unknown as LocaleSwitcherLabels}
                        variant="menu-item"
                      />

                      <button
                        className="flex min-h-10 w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm font-semibold text-sakura hover:bg-sakura/8 dark:text-red-400 dark:hover:bg-red-500/10"
                        role="menuitem"
                        type="button"
                        onClick={handleLogout}
                      >
                        <IconLogout aria-hidden size={16} />
                        {nav.signOut}
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {mounted &&
            !authLoading &&
            !isAuthenticated ? (
              <>
                <LocaleSwitcher
                  currentLocale={locale}
                  labels={nav as unknown as LocaleSwitcherLabels}
                  variant="icon"
                />
                <Link
                  aria-label={nav.signIn}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-ink text-surface shadow-sm transition hover:bg-ink/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                  href={`${base}/login`}
                  title={nav.signIn}
                >
                  <IconUser aria-hidden size={18} />
                </Link>
              </>
            ) : null}
          </div>
        </div>

        <AnnouncementStrip />
      </header>
      )}
      <div className="flex-1">{children}</div>
      {lessonFocus ? null : (
      <footer className="mt-14 border-t border-ink/10 py-8 pb-24 sm:py-10 lg:pb-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,2fr)]">
          <div className="max-w-sm space-y-3">
            <Link
              className="inline-flex min-h-10 w-fit items-center rounded-xl focus-visible:ring-2 focus-visible:ring-accent/40"
              href={base}
            >
              <BrandFull className="opacity-95" />
            </Link>
            <p className="text-sm leading-relaxed text-muted">{nav.footerProductSummary}</p>
          </div>
          <nav aria-label={nav.ariaMain} className="grid gap-5 text-sm sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.title} className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-muted/75">
                  {group.title}
                </p>
                <div className="flex flex-col gap-1">
                  {group.items.map((item) => (
                    <Link
                      className="inline-flex min-h-9 items-center gap-2 rounded-lg text-muted transition hover:text-ink focus-visible:ring-2 focus-visible:ring-accent/40"
                      href={item.href}
                      key={item.href}
                    >
                      <item.icon aria-hidden className="shrink-0" size={16} />
                      <span>{item.label}</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-2 border-t border-ink/8 pt-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{nav.footerCopyright}</p>
        </div>
      </footer>
      )}
      {/* Mobile / Tablet Bottom Navigation Bar */}
      {lessonFocus ? null : (
      <nav
        aria-label={nav.ariaMain}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 px-2 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-5 items-center">
          {primaryNavItems.map((item) => (
            <Link
              aria-current={item.active ? "page" : undefined}
              className={cn(
                "relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-xl px-1 py-1.5 text-[11px] font-semibold transition-colors",
                item.active ? "text-accent" : "text-muted hover:text-ink"
              )}
              href={item.href}
              key={item.key}
            >
              <span className="relative inline-flex items-center justify-center">
                <item.icon aria-hidden size={20} />
                {item.badge > 0 ? (
                  <span className="absolute -right-2.5 -top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-action px-1 py-0.5 text-[9px] font-bold leading-none text-white">
                    {item.badge > 99 ? "99+" : item.badge}
                  </span>
                ) : null}
              </span>
              <span className="max-w-full truncate">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
      )}
      {showCompanionMascot ? (
        <CompanionBot base={base} labels={companionLabels} locale={locale} />
      ) : null}
    </AppShell>
  );
}
