"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import en from "@/messages/en.json";
import ja from "@/messages/ja.json";
import vi from "@/messages/vi.json";

import { fetchDailyRadarHome } from "./api";
import { themeFor } from "./module-theme";
import type { DailyRadarCard, DailyRadarHomePayload, DailyRadarLabels } from "./types";

function categoryLabel(category: string, labels: DailyRadarLabels) {
  const key = `category${category.charAt(0).toUpperCase()}${category.slice(1)}` as keyof DailyRadarLabels;
  return labels[key] ?? category;
}

function cardHref(card: DailyRadarCard, locale: string) {
  if (card.moduleType === "daily_widget" && card.targetEntityId) {
    return `/${locale}/daily/${card.targetEntityId}`;
  }
  // Skip self-referencing routes (e.g. /vi/modules/safety_emergency for a safety_emergency card)
  if (card.targetRoute && !card.targetRoute.includes(`/modules/${card.module.moduleKey}`)) {
    return card.targetRoute.replace(/^\/vi\//, `/${locale}/`);
  }
  return `/${locale}/radar/${card.slug}`;
}

function needsDisclaimer(card: DailyRadarCard) {
  const required = card.metadata && typeof card.metadata === "object" ? card.metadata.disclaimerRequired : undefined;
  return Boolean(required) || Boolean(card.module.disclaimerVi);
}

/* ─── Widget card (daily Japanese content) ─── */

function WidgetCard({ card, locale, labels }: { card: DailyRadarCard; locale: string; labels: DailyRadarLabels }) {
  const theme = themeFor(card.visualTheme, card.category);
  const gradientMap: Record<string, string> = {
    work: "from-amber-400 to-orange-500",
    money: "from-amber-400 to-yellow-500",
    study: "from-pink-400 to-rose-500",
  };
  const gradient = gradientMap[card.category] ?? "from-emerald-400 to-teal-500";

  return (
    <Link
      className={`daily-radar-card group relative flex w-[min(18rem,calc(100vw-3rem))] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border shadow-sm outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-blue-400 sm:w-[300px] ${theme.card}`}
      href={cardHref(card, locale)}
    >
      <div className={`h-1.5 bg-gradient-to-r ${gradient}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center gap-2.5">
          {card.iconKey ? (
            <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-sm`}>
              <span className="text-lg">{card.iconKey}</span>
            </div>
          ) : null}
          <span className={`radar-badge rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ${theme.badge}`}>
            {card.module.titleVi}
          </span>
        </div>
        <h3 className="text-[15px] font-bold leading-snug text-slate-800 line-clamp-1">{card.titleVi}</h3>
        {card.japaneseText && (
          <p className="mt-3 text-xl font-semibold leading-relaxed text-ink" lang="ja">{card.japaneseText}</p>
        )}
        {card.readingText && (
          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400" lang="ja">{card.readingText}</p>
        )}
        {card.descriptionVi && (
          <p className="mt-3 text-xs leading-relaxed text-slate-500 line-clamp-2">{card.descriptionVi}</p>
        )}
        <div className="mt-auto flex items-center gap-1 pt-4 text-xs font-semibold text-blue-500 opacity-0 transition-opacity group-hover:opacity-100">
          <span>{labels.ctaFallback}</span>
          <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        </div>
      </div>
    </Link>
  );
}

/* ─── Standard radar card ─── */

function RadarCard({ card, labels, locale }: { card: DailyRadarCard; labels: DailyRadarLabels; locale: string }) {
  const theme = themeFor(card.visualTheme, card.category);
  const isComingSoon = card.moduleType === "coming_soon";
  const showDisclaimer = needsDisclaimer(card);
  return (
    <Link
      className={`daily-radar-card group flex min-h-[230px] w-[min(18rem,calc(100vw-3rem))] shrink-0 snap-start flex-col rounded-2xl border p-4 shadow-sm outline-none transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:ring-2 focus-visible:ring-blue-400 sm:w-[21rem] ${theme.card}`}
      href={cardHref(card, locale)}
    >
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <span className={`radar-badge rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${theme.badge}`}>
            {categoryLabel(card.category, labels)}
          </span>
          {showDisclaimer ? (
            <span className="radar-badge rounded-full bg-amber-100 px-2 py-1 text-[11px] font-semibold text-amber-900 ring-1 ring-amber-200">
              {labels.disclaimerBadge}
            </span>
          ) : null}
        </div>
        <span className="radar-overlay max-w-[48%] shrink-0 truncate rounded-full bg-white/80 px-2 py-1 text-[11px] font-semibold text-slate-600 ring-1 ring-slate-200">
          {isComingSoon ? labels.comingSoon : (card.badgeTextVi ?? card.module.titleVi)}
        </span>
      </div>
      <h3 className="mt-4 line-clamp-2 text-base font-semibold leading-snug text-slate-950">{card.titleVi}</h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-700">{card.descriptionVi}</p>
      {card.recommendationReasonVi ? (
        <p className="radar-overlay mt-3 line-clamp-2 rounded-xl bg-white/70 px-3 py-2 text-xs leading-relaxed text-slate-700 ring-1 ring-white/80">
          {card.recommendationReasonVi}
        </p>
      ) : null}
      <div className="mt-auto space-y-3 pt-4">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
          {card.estimatedMinutes ? <span>{labels.minutes.replace("{n}", String(card.estimatedMinutes))}</span> : null}
          {card.levelLabel ? <span className="radar-overlay rounded-full bg-white/70 px-2 py-0.5 ring-1 ring-slate-200">{card.levelLabel}</span> : null}
        </div>
        <span className={`inline-flex min-h-10 items-center rounded-xl bg-white px-3 text-sm font-semibold shadow-sm ring-1 ring-slate-200 transition group-hover:ring-slate-300 ${theme.accent}`}>
          {card.ctaLabelVi || labels.ctaFallback}
        </span>
      </div>
    </Link>
  );
}

/* ─── Spotlight ─── */

function Spotlight({ card, labels, locale }: { card: DailyRadarCard; labels: DailyRadarLabels; locale: string }) {
  const theme = themeFor(card.visualTheme, card.category);
  const showDisclaimer = needsDisclaimer(card);
  return (
    <Link
      className={`group relative block overflow-hidden rounded-3xl bg-gradient-to-br ${theme.spotlight} p-5 text-white shadow-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-300 sm:p-6`}
      href={cardHref(card, locale)}
    >
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_80%_25%,rgba(255,255,255,0.24),transparent_38%)]" />
      <div className="relative grid min-h-[280px] gap-6 lg:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] ring-1 ring-white/20">
              {categoryLabel(card.category, labels)}
            </span>
            {card.badgeTextVi ? (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-900">{card.badgeTextVi}</span>
            ) : null}
            {showDisclaimer ? (
              <span className="radar-badge rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                {labels.disclaimerBadge}
              </span>
            ) : null}
          </div>
          <h3 className="mt-5 max-w-2xl text-2xl font-semibold leading-tight sm:text-3xl">{card.titleVi}</h3>
          {card.moduleType === "daily_widget" && card.japaneseText ? <p className="mt-3 w-fit rounded-lg bg-black/70 px-2 text-xl font-semibold text-white" lang="ja">{card.japaneseText}</p> : null}
          {card.moduleType === "daily_widget" && card.readingText ? <p className="mt-1 w-fit rounded-lg bg-black/70 px-2 text-sm text-white" lang="ja">{card.readingText}</p> : null}
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/82 sm:text-base">{card.descriptionVi}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <span className="inline-flex min-h-11 items-center rounded-xl bg-white px-4 text-sm font-semibold text-slate-950 shadow-md transition group-hover:bg-slate-100">
              {card.ctaLabelVi || labels.ctaFallback}
            </span>
          </div>
        </div>
        <div className="hidden rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur lg:block">
          <div className="text-xs font-semibold uppercase tracking-[0.12em] text-white/65">{card.module.titleVi}</div>
          <div className="mt-4 space-y-3 text-sm text-white/80">
            <p>日本語</p>
            <p className="text-xl font-semibold text-white">{card.titleJa ?? card.titleVi}</p>
            <p>{card.module.disclaimerVi ?? card.recommendationReasonVi}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}

/* ─── Skeleton ─── */

function Skeleton({ labels }: { labels: DailyRadarLabels }) {
  return (
    <section aria-busy aria-labelledby="daily-radar-heading" className="space-y-4">
      <div>
        <h2 id="daily-radar-heading" className="text-2xl font-semibold text-slate-950">{labels.heading}</h2>
        <p className="mt-1 text-sm text-slate-600">{labels.subheading}</p>
      </div>
      <div className="flex gap-3 overflow-hidden">
        {[0, 1, 2, 3].map((i) => (
          <div className="h-56 w-[min(18rem,calc(100vw-3rem))] shrink-0 animate-pulse rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 sm:w-[300px]" key={i} />
        ))}
      </div>
    </section>
  );
}

/* ─── Category Rail (Netflix-style row) ─── */

const RAIL_MAX = 8;

function CategoryRail({
  cards,
  category,
  labels,
  locale,
}: {
  cards: DailyRadarCard[];
  category: string;
  labels: DailyRadarLabels;
  locale: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const visible = cards.slice(0, RAIL_MAX);
  const hasMore = cards.length > RAIL_MAX;
  const theme = themeFor(undefined, category);
  const copy = (locale === "ja" ? ja : locale === "en" ? en : vi).a11y;

  // Find a moduleKey from the first card to build the "view all" link
  const moduleKey = cards[0]?.module.moduleKey;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className={`radar-badge rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${theme.badge}`}>
            {categoryLabel(category, labels)}
          </span>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{cards.length}</span>
        </div>
        <div className="flex items-center gap-2">
          {visible.length > 2 ? (
            <>
              <button
                aria-label={copy.scrollLeft}
                className="hidden rounded-full border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700 sm:inline-flex"
                onClick={() => railRef.current?.scrollBy({ behavior: "smooth", left: -340 })}
                type="button"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
              </button>
              <button
                aria-label={copy.scrollRight}
                className="hidden rounded-full border border-slate-200 p-1.5 text-slate-500 transition hover:bg-slate-50 hover:text-slate-700 sm:inline-flex"
                onClick={() => railRef.current?.scrollBy({ behavior: "smooth", left: 340 })}
                type="button"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              </button>
            </>
          ) : null}
          {hasMore && moduleKey ? (
            <Link
              className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-blue-600 ring-1 ring-blue-200 transition hover:bg-blue-50"
              href={`/${locale}/modules/${moduleKey}`}
            >
              {labels.viewAll}
              <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
            </Link>
          ) : null}
        </div>
      </div>
      <div ref={railRef} className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 scrollbar-none sm:mx-0 sm:px-0">
        {visible.map((card) =>
          card.moduleType === "daily_widget"
            ? <WidgetCard card={card} key={card.id} locale={locale} labels={labels} />
            : <RadarCard card={card} key={card.id} labels={labels} locale={locale} />
        )}
      </div>
    </div>
  );
}

/* ─── Rail List with progressive disclosure ─── */

const INITIAL_RAILS = 3;

function RailList({
  categories,
  categoryGroups,
  labels,
  locale,
}: {
  categories: string[];
  categoryGroups: Map<string, DailyRadarCard[]>;
  labels: DailyRadarLabels;
  locale: string;
}) {
  const [expanded, setExpanded] = useState(false);

  const validCategories = categories.filter((cat) => {
    const group = categoryGroups.get(cat);
    return group && group.length > 0;
  });

  const visibleCategories = expanded ? validCategories : validCategories.slice(0, INITIAL_RAILS);
  const hiddenCount = validCategories.length - INITIAL_RAILS;

  return (
    <div className="space-y-6">
      {visibleCategories.map((cat) => (
        <CategoryRail
          cards={categoryGroups.get(cat)!}
          category={cat}
          key={cat}
          labels={labels}
          locale={locale}
        />
      ))}

      {!expanded && hiddenCount > 0 ? (
        <button
          className="group flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50/50 py-3.5 text-sm font-semibold text-slate-600 transition hover:border-slate-400 hover:bg-slate-100/60 hover:text-slate-800"
          onClick={() => setExpanded(true)}
          type="button"
        >
          <svg className="h-4 w-4 transition group-hover:scale-110" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          {labels.showMore.replace("{n}", String(hiddenCount))}
        </button>
      ) : null}
    </div>
  );
}

/* ─── Main section (Netflix multi-rail) ─── */

export function DailyRadarSection({ labels, locale }: { labels: DailyRadarLabels; locale: string }) {
  const [payload, setPayload] = useState<DailyRadarHomePayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setPayload(await fetchDailyRadarHome(locale));
    } catch {
      setPayload(null);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [locale]);

  useEffect(() => {
    void load();
  }, [load]);

  // Group cards by category, preserving API order
  const categoryGroups = useMemo(() => {
    const map = new Map<string, DailyRadarCard[]>();
    for (const card of payload?.cards ?? []) {
      if (card.id === payload?.spotlight?.id) continue;
      const group = map.get(card.category);
      if (group) {
        group.push(card);
      } else {
        map.set(card.category, [card]);
      }
    }
    return map;
  }, [payload]);

  if (loading) return <Skeleton labels={labels} />;

  if (error) {
    return (
      <section className="rounded-3xl border border-red-200 bg-red-50 p-5">
        <h2 className="text-2xl font-semibold text-slate-950">{labels.heading}</h2>
        <p className="mt-2 text-sm text-red-900">{labels.error}</p>
        <button className="mt-4 rounded-xl bg-red-700 px-4 py-2 text-sm font-semibold text-white" onClick={() => void load()} type="button">
          {labels.retry}
        </button>
      </section>
    );
  }

  if (!payload || payload.cards.length === 0) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-semibold text-slate-950">{labels.heading}</h2>
        <p className="mt-2 text-sm text-slate-600">{labels.empty}</p>
      </section>
    );
  }

  return (
    <section aria-labelledby="daily-radar-heading" className="space-y-6">
      <div>
        <h2 id="daily-radar-heading" className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">{labels.heading}</h2>
        <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600">{labels.subheading}</p>
      </div>

      {payload.spotlight ? <Spotlight card={payload.spotlight} labels={labels} locale={locale} /> : null}

      <RailList categories={payload.categories ?? []} categoryGroups={categoryGroups} labels={labels} locale={locale} />
    </section>
  );
}
