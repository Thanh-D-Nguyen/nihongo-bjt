"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";

import { learnerApiFetchOptional } from "../../../../lib/learner-api";
import { KanjiIllustratedCard, type KanjiCardItem, type ReadingMode } from "./kanji-illustrated-card";

export interface KanjiGroupLabels {
  title: string;
  subtitle: string;
  day: string;
  characters: string;
  learnGroup: string;
  kana: string;
  romaji: string;
  illustrationPending: string;
  progress: string;
  loading: string;
  error: string;
  empty: string;
}

interface KanjiGroup {
  id: string;
  slug: string;
  titleVi: string;
  titleJa: string | null;
  dayIndex: number;
  members: KanjiCardItem[];
}

const LEARNED_STORAGE_KEY = "kanji-card-grid:learned";
const MODE_STORAGE_KEY = "kanji-card-grid:reading-mode";

function readLearned(): Set<string> {
  try {
    const raw = window.localStorage.getItem(LEARNED_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed: unknown = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : []);
  } catch {
    return new Set();
  }
}

// Thematic illustrated kanji grid (SPEC 2.2): one section per theme group
// ("one group per day"), a table of contents at the top, a kana/romaji
// toggle, and per-group learning progress kept locally (Phase 1).
export function KanjiGroupsClient({ labels, locale }: { labels: KanjiGroupLabels; locale: string }) {
  const [groups, setGroups] = useState<KanjiGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [mode, setMode] = useState<ReadingMode>("kana");
  const [learned, setLearned] = useState<Set<string>>(new Set());

  useEffect(() => {
    setLearned(readLearned());
    try {
      const savedMode = window.localStorage.getItem(MODE_STORAGE_KEY);
      if (savedMode === "romaji" || savedMode === "kana") setMode(savedMode);
    } catch {
      // storage unavailable; defaults apply
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await learnerApiFetchOptional("/api/content/kanji/groups");
        if (!res.ok) throw new Error("groups request failed");
        const data: KanjiGroup[] = await res.json();
        if (!cancelled) setGroups(Array.isArray(data) ? data : []);
      } catch {
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const toggleMode = useCallback((next: ReadingMode) => {
    setMode(next);
    try {
      window.localStorage.setItem(MODE_STORAGE_KEY, next);
    } catch {
      // ignore persistence failures
    }
  }, []);

  const toggleLearned = useCallback((kanjiId: string) => {
    setLearned((prev) => {
      const next = new Set(prev);
      if (next.has(kanjiId)) next.delete(kanjiId);
      else next.add(kanjiId);
      try {
        window.localStorage.setItem(LEARNED_STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore persistence failures
      }
      return next;
    });
  }, []);

  const progressFor = useCallback(
    (group: KanjiGroup) => group.members.filter((m) => learned.has(m.id)).length,
    [learned]
  );

  const scopeTabs = useMemo(
    () => [
      { href: `/${locale}/dictionary`, label: locale === "ja" ? "辞書" : locale === "en" ? "Dictionary" : "Từ điển", active: false },
      { href: `/${locale}/kanji`, label: "Kanji", active: true },
      { href: `/${locale}/grammar`, label: locale === "ja" ? "文法" : locale === "en" ? "Grammar" : "Ngữ pháp", active: false },
      { href: `/${locale}/saved`, label: locale === "ja" ? "保存済み" : locale === "en" ? "Saved" : "Đã lưu", active: false }
    ],
    [locale]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-ink">{labels.title}</h1>
          <p className="mt-1 text-sm text-muted">{labels.subtitle}</p>
        </div>
        <nav aria-label="Reference scope" className="flex items-center gap-1 rounded-xl border border-border bg-surface p-1">
          {scopeTabs.map((tab) => (
            <Link
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                tab.active ? "bg-ink text-surface" : "text-muted hover:bg-surface-subtle hover:text-ink"
              }`}
              href={tab.href}
              key={tab.href}
            >
              {tab.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-4 flex items-center gap-1 self-start rounded-xl border border-border bg-surface p-1" role="group" aria-label={`${labels.kana} / ${labels.romaji}`}>
        {(["kana", "romaji"] as const).map((option) => (
          <button
            aria-pressed={mode === option}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              mode === option ? "bg-ink text-surface" : "text-muted hover:bg-surface-subtle hover:text-ink"
            }`}
            key={option}
            onClick={() => toggleMode(option)}
            type="button"
          >
            {option === "kana" ? labels.kana : labels.romaji}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div className="aspect-[4/5] animate-pulse rounded-[20px] bg-surface-subtle" key={i} />
          ))}
        </div>
      ) : error ? (
        <p className="mt-8 text-center text-sm text-danger">{labels.error}</p>
      ) : groups.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">{labels.empty}</p>
      ) : (
        <>
          <nav aria-label={labels.title} className="mt-6 flex flex-wrap gap-2">
            {groups.map((group) => {
              const done = progressFor(group);
              const complete = done === group.members.length && group.members.length > 0;
              return (
                <a
                  className="rounded-full border border-border bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent/40 hover:bg-surface-subtle"
                  href={`#group-${group.slug}`}
                  key={group.id}
                >
                  {labels.day} {group.dayIndex} — {group.titleVi}
                  {complete ? <span className="ml-1.5 text-emerald-600">✓</span> : null}
                </a>
              );
            })}
          </nav>

          {groups.map((group) => {
            const done = progressFor(group);
            const total = group.members.length;
            const progressText = labels.progress
              .replace("{done}", String(done))
              .replace("{total}", String(total));
            return (
              <section aria-label={group.titleVi} className="mt-10" id={`group-${group.slug}`} key={group.id}>
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-brand-sky px-2.5 py-1 text-xs font-bold text-brand-navy">
                        {labels.day} {group.dayIndex}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {total} {labels.characters}
                      </span>
                    </div>
                    <h2 className="mt-2 text-xl font-bold text-ink">
                      {group.titleVi}
                      {group.titleJa ? (
                        <span className="jp-text ml-2 text-base font-medium text-muted" lang="ja">
                          {group.titleJa}
                        </span>
                      ) : null}
                    </h2>
                  </div>
                  {total > 0 ? (
                    <Link
                      className="rounded-xl bg-brand-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
                      href={`/${locale}/kanji/${group.members[0].id}`}
                    >
                      {labels.learnGroup}
                    </Link>
                  ) : null}
                </div>

                <div className="mt-3">
                  <div className="h-2 overflow-hidden rounded-full bg-surface-subtle">
                    <div
                      className="h-full rounded-full bg-matcha transition-all"
                      style={{ width: total > 0 ? `${(done / total) * 100}%` : "0%" }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs text-muted">{progressText}</p>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
                  {group.members.map((member) => (
                    <KanjiIllustratedCard
                      item={member}
                      key={member.id}
                      labels={labels}
                      learned={learned.has(member.id)}
                      locale={locale}
                      onToggleLearned={toggleLearned}
                      readingMode={mode}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}
