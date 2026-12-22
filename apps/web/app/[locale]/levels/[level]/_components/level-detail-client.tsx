"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

import { learnerApiFetchOptional } from "../../../../../lib/learner-api";
import { levelNameWithoutCode } from "../../../../../lib/level-display";
import { Listen, StudyImage, local, type Media } from "../../../_components/study-media";
import { FuriganaText, type FuriganaSegment } from "../../../../../components/furigana-text";

type Tab = "lessons" | "vocabulary" | "kanji" | "grammar";

interface LevelDef {
  code: string;
  nameJa: string;
  nameVi: string;
  scoreMin: number;
  scoreMax: number;
  jlptEquiv: string;
  descriptionVi: string;
  descriptionJa: string;
  color: string;
  vocabCount: number;
  kanjiCount: number;
  grammarCount: number;
}

interface LessonSummary {
  id: string;
  slug: string;
  sortOrder: number;
  titleVi: string;
  titleJa: string;
  descriptionVi: string | null;
  descriptionJa: string | null;
  weekNumber: number;
  unitType: "lesson" | "review" | "checkpoint";
  unitOrder: number;
  estimatedDurationMin: number;
  activityCount: number;
  vocabCount: number;
  kanjiCount: number;
  grammarCount: number;
  isCompleted: boolean;
  titleJaFurigana?: FuriganaSegment[];
}

interface Labels {
  back: string;
  tabVocabulary: string;
  tabKanji: string;
  tabGrammar: string;
  tabLessons: string;
  searchPlaceholder: string;
  noResults: string;
  loading: string;
  notFound: string;
  error: string;
  loadMore: string;
  practiceQuiz: string;
  lessonLabel: string;
  vocabShort: string;
  grammarShort: string;
  kanjiShort: string;
  noLessons: string;
  lessonCompleted: string;
  lessonProgress: string;
  weekLabel: string;
  mainLessonLabel: string;
  reviewUnitLabel: string;
  checkpointUnitLabel: string;
  minutesLabel: string;
  activitiesLabel: string;
  itemsLabel?: string;
  continueLesson?: string;
  startLesson?: string;
  reviewFromStart?: string;
}

export function LevelDetailClient({
  code,
  labels,
  locale
}: {
  code: string;
  labels: Labels;
  locale: string;
}) {
  const [level, setLevel] = useState<LevelDef | null>(null);
  const [tab, setTab] = useState<Tab>("lessons");
  const [lessons, setLessons] = useState<LessonSummary[]>([]);
  // Rows belong to the tab + query that requested them; a different key never renders them.
  const [tabData, setTabData] = useState<{ key: string; items: unknown[] } | null>(null);
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const requestSeq = useRef(0);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [error, setError] = useState(false);
  const PAGE = 30;

  // Load level definition + lessons
  useEffect(() => {
    void (async () => {
      try {
        const [lvRes, lessonsRes] = await Promise.all([
          learnerApiFetchOptional(`/api/levels/${code}`),
          learnerApiFetchOptional(`/api/levels/${code}/lessons`)
        ]);
        if (lvRes.ok) setLevel(await lvRes.json());
        else setError(true);
        if (lessonsRes.ok) setLessons(await lessonsRes.json());
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();
  }, [code]);

  // Load tab content (vocabulary/kanji/grammar)
  const loadTab = useCallback(
    async (t: Tab, q: string, off: number, append: boolean) => {
      if (t === "lessons") return;
      const seq = ++requestSeq.current;
      const key = tabKey(t, q);
      setLoadingKey(key);
      let rows: unknown[] = [];
      try {
        const params = new URLSearchParams({ limit: String(PAGE), offset: String(off) });
        if (q) params.set("q", q);
        const res = await learnerApiFetchOptional(`/api/levels/${code}/${t}?${params}`);
        if (res.ok) {
          const data: unknown = await res.json();
          if (Array.isArray(data)) rows = data;
        }
      } catch {
        /* non-critical */
      }
      // A newer tab, query or page request superseded this one: drop the late response.
      if (seq !== requestSeq.current) return;
      setTabData((prev) =>
        append && prev?.key === key
          ? { key, items: [...prev.items, ...rows] }
          : { key, items: rows }
      );
      setLoadingKey(null);
    },
    [code]
  );

  useEffect(() => {
    requestSeq.current += 1; // invalidate in-flight requests, including Load more pages
    setLoadingKey(null);
    if (tab === "lessons") return;
    setOffset(0);
    const t = setTimeout(() => void loadTab(tab, query, 0, false), 300);
    return () => clearTimeout(t);
  }, [tab, query, loadTab]);

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8">
        <div className="h-8 w-64 animate-pulse rounded bg-[#F3F4F6]" />
        <div className="mt-4 h-24 animate-pulse rounded-xl bg-[#F3F4F6]" />
        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((i) => (
            <div className="h-20 animate-pulse rounded-xl bg-[#F3F4F6]" key={i} />
          ))}
        </div>
      </div>
    );
  }

  if (error || !level) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 text-center">
        <p className="text-sm text-[#6B7280]">{labels.notFound}</p>
        <Link
          className="mt-2 inline-block text-sm font-medium text-[#3B82F6]"
          href={`/${locale}/levels`}
        >
          ← {labels.back}
        </Link>
      </div>
    );
  }

  const currentKey = tabKey(tab, query);
  const tabReady = tabData?.key === currentKey;
  const items = tabReady ? tabData.items : [];
  const tabLoading = loadingKey === currentKey;
  const tabs: { key: Tab; label: string }[] = [
    { key: "lessons", label: labels.tabLessons },
    { key: "vocabulary", label: labels.tabVocabulary },
    { key: "kanji", label: labels.tabKanji },
    { key: "grammar", label: labels.tabGrammar }
  ];
  const lessonItemCount = lessons.reduce(
    (sum, lesson) =>
      sum + lesson.vocabCount + lesson.kanjiCount + lesson.grammarCount + lesson.activityCount,
    0
  );
  const firstLesson = lessons[0] ?? null;
  const doneLessonCount = lessons.filter((lesson) => lesson.isCompleted).length;
  const nextLesson = lessons.find((lesson) => !lesson.isCompleted) ?? null;
  const primaryLesson = doneLessonCount > 0 ? (nextLesson ?? firstLesson) : firstLesson;
  const primaryLabel =
    doneLessonCount === 0
      ? (labels.startLesson ?? `${labels.tabLessons} 1 →`)
      : nextLesson
        ? (labels.continueLesson ?? "{n} →").replace("{n}", String(nextLesson.sortOrder))
        : (labels.reviewFromStart ?? `${labels.tabLessons} 1 →`);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#9CA3AF]">
        <Link className="hover:text-[#3B82F6]" href={`/${locale}/levels`}>
          {labels.back}
        </Link>
        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path d="M9 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
        </svg>
        <span className="font-medium text-[#4B5563]">{level.code}</span>
      </nav>

      {/* Level header */}
      <div className="mt-4 overflow-hidden rounded-[1.5rem] border border-[#D7DFEA] bg-white shadow-sm">
        <div className="h-2" style={{ background: level.color }} />
        <div className="grid gap-5 p-5 sm:p-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-black tracking-tight text-[#111827]">{level.code}</h1>
              {levelNameWithoutCode(level.nameVi, level.code) ? (
                <span className="text-sm font-bold text-muted">
                  {levelNameWithoutCode(level.nameVi, level.code)}
                </span>
              ) : null}
              <span className="rounded-full bg-[#F8FAFC] px-2.5 py-1 text-[10px] font-bold text-[#64748B] ring-1 ring-[#E2E8F0]">
                {level.scoreMin}–{level.scoreMax} · ≈ {level.jlptEquiv}
              </span>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink">{level.descriptionVi}</p>
            <p className="mt-1 text-sm text-muted">{level.descriptionJa}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {primaryLesson ? (
                <Link
                  className="inline-flex min-h-11 items-center rounded-lg px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-90"
                  href={`/${locale}/levels/${code}/lessons/${primaryLesson.slug}`}
                  style={{ background: level.color }}
                >
                  {primaryLabel}
                </Link>
              ) : null}
              <Link
                className="inline-flex min-h-11 items-center rounded-lg bg-[#101827] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0F172A]"
                href={`/${locale}/quiz`}
              >
                {labels.practiceQuiz} →
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 self-center sm:grid-cols-4 lg:grid-cols-2">
            <LevelMetric
              label={labels.tabLessons}
              value={doneLessonCount > 0 ? `${doneLessonCount}/${lessons.length}` : lessons.length}
            />
            <LevelMetric label={labels.vocabShort} value={level.vocabCount} />
            <LevelMetric label={labels.kanjiShort} value={level.kanjiCount} />
            <LevelMetric label={labels.grammarShort} value={level.grammarCount} />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 grid grid-cols-4 gap-1 rounded-xl bg-[#F3F4F6] p-1">
        {tabs.map((t) => (
          <button
            className={`min-h-11 rounded-lg px-1 py-2 text-xs font-semibold transition-all ${
              tab === t.key
                ? "bg-white text-[#111827] shadow-sm"
                : "text-[#6B7280] hover:text-[#111827]"
            }`}
            key={t.key}
            onClick={() => {
              setTab(t.key);
              setQuery("");
            }}
            type="button"
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="mt-4">
        {tab === "lessons" ? (
          <LessonsList
            lessons={lessons}
            labels={labels}
            locale={locale}
            levelCode={code}
            totalItems={lessonItemCount}
          />
        ) : (
          <>
            {/* Search (only for flat content tabs) */}
            <input
              className="mb-4 w-full rounded-xl border border-[#D1D5DB] px-4 py-2.5 text-sm outline-none placeholder:text-[#9CA3AF] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
              onChange={(e) => setQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              type="search"
              value={query}
            />

            {!tabReady ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => (
                  <div className="h-14 animate-pulse rounded-xl bg-[#F3F4F6]" key={i} />
                ))}
              </div>
            ) : items.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#6B7280]">{labels.noResults}</p>
            ) : (
              <>
                {tab === "vocabulary" ? <VocabList items={items} locale={locale} /> : null}
                {tab === "kanji" ? <KanjiGrid items={items} locale={locale} /> : null}
                {tab === "grammar" ? <GrammarList items={items} locale={locale} /> : null}

                {items.length >= offset + PAGE ? (
                  <button
                    className="mt-4 w-full rounded-xl border border-[#E5E7EB] bg-white py-2.5 text-sm font-medium text-[#4B5563] hover:bg-[#F9FAFB]"
                    disabled={tabLoading}
                    onClick={() => {
                      const next = offset + PAGE;
                      setOffset(next);
                      void loadTab(tab, query, next, true);
                    }}
                    type="button"
                  >
                    {tabLoading ? "..." : labels.loadMore}
                  </button>
                ) : null}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

function tabKey(tab: Tab, query: string) {
  return `${tab}\u0000${query}`;
}

/* ── Lessons list ────────────────────────────── */

function LessonsList({
  lessons,
  labels,
  locale,
  levelCode,
  totalItems
}: {
  lessons: LessonSummary[];
  labels: Labels;
  locale: string;
  levelCode: string;
  totalItems: number;
}) {
  if (lessons.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F3F4F6]">
          <span className="text-xl">📚</span>
        </div>
        <p className="text-sm text-[#6B7280]">{labels.noLessons}</p>
      </div>
    );
  }

  const doneCount = lessons.filter((lesson) => lesson.isCompleted).length;

  return (
    <>
      <div className="mb-4 grid gap-3 rounded-2xl border border-[#E2E8F0] bg-surface p-3 sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#64748B]">
            {labels.tabLessons}
          </p>
          <p className="mt-1 text-sm text-ink">
            {lessons.length} {labels.tabLessons.toLowerCase()} · {totalItems}{" "}
            {labels.itemsLabel ?? "items"}
          </p>
        </div>
        <div className="text-sm font-semibold text-ink sm:w-56">
          {labels.lessonProgress
            .replace("{done}", String(doneCount))
            .replace("{total}", String(lessons.length))}{" "}
          · {Math.round((doneCount / lessons.length) * 100)}%
          <progress
            aria-label={labels.tabLessons}
            className="mt-2 block h-2 w-full accent-accent"
            value={doneCount}
            max={lessons.length}
          />
        </div>
      </div>
      <ol className="space-y-3">
        {lessons.map((lesson) => {
          const totalItems =
            lesson.vocabCount + lesson.kanjiCount + lesson.grammarCount + lesson.activityCount;
          const isDone = lesson.isCompleted;
          const unitTypeLabel =
            lesson.unitType === "review"
              ? labels.reviewUnitLabel
              : lesson.unitType === "checkpoint"
                ? labels.checkpointUnitLabel
                : labels.mainLessonLabel;
          return (
            <li key={lesson.id}>
              <Link
                className={`group flex min-h-11 gap-4 rounded-2xl border bg-surface p-4 transition-all hover:shadow-md ${
                  isDone
                    ? "border-[#10B981]/30 bg-[#F0FDF4]"
                    : "border-[#E5E7EB] hover:border-[#3B82F6]/30"
                }`}
                href={`/${locale}/levels/${levelCode}/lessons/${lesson.slug}`}
              >
                {/* Lesson number badge — shows checkmark if completed */}
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors ${
                    isDone
                      ? "bg-[#10B981] text-white"
                      : "bg-[#F3F4F6] text-[#4B5563] group-hover:bg-[#3B82F6] group-hover:text-white"
                  }`}
                >
                  {isDone ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                      />
                    </svg>
                  ) : (
                    lesson.sortOrder
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-[#111827] leading-snug">{lesson.titleVi}</h3>
                    <span className="shrink-0 text-sm font-medium text-muted">
                      {isDone
                        ? local(locale, "Đã học", labels.lessonCompleted, "学習済み")
                        : local(locale, "Chưa học", "Not studied", "未学習")}
                    </span>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-[10px] font-semibold text-[#64748B]">
                    <span>{`${labels.weekLabel} ${lesson.weekNumber}`}</span>
                    <span>·</span>
                    <span>{unitTypeLabel}</span>
                    <span>·</span>
                    <span>{`${lesson.estimatedDurationMin} ${labels.minutesLabel}`}</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B7280] leading-loose" lang="ja">
                    <FuriganaText segments={lesson.titleJaFurigana} text={lesson.titleJa} />
                  </p>
                  {lesson.descriptionVi ? (
                    <p className="mt-1.5 text-xs text-[#9CA3AF] line-clamp-2">
                      {lesson.descriptionVi}
                    </p>
                  ) : null}

                  {/* Content counts */}
                  <div className="mt-2 flex flex-wrap gap-2">
                    {lesson.vocabCount > 0 ? (
                      <span className="inline-flex items-center rounded-md bg-[#DBEAFE] px-2 py-0.5 text-[10px] font-medium text-[#1D4ED8]">
                        {`${lesson.vocabCount} ${labels.vocabShort}`}
                      </span>
                    ) : null}
                    {lesson.kanjiCount > 0 ? (
                      <span className="inline-flex items-center rounded-md bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-medium text-[#92400E]">
                        {`${lesson.kanjiCount} ${labels.kanjiShort}`}
                      </span>
                    ) : null}
                    {lesson.grammarCount > 0 ? (
                      <span className="inline-flex items-center rounded-md bg-[#EDE9FE] px-2 py-0.5 text-[10px] font-medium text-[#6D28D9]">
                        {`${lesson.grammarCount} ${labels.grammarShort}`}
                      </span>
                    ) : null}
                    {lesson.activityCount > 0 ? (
                      <span className="inline-flex items-center rounded-md bg-[#ECFDF5] px-2 py-0.5 text-[10px] font-medium text-[#047857]">
                        {`${lesson.activityCount} ${labels.activitiesLabel}`}
                      </span>
                    ) : null}
                    <span className="text-[10px] text-[#9CA3AF]">{`${totalItems} ${labels.itemsLabel ?? "items"}`}</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex items-center text-[#D1D5DB] transition-colors group-hover:text-[#3B82F6]">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M9 5l7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                    />
                  </svg>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </>
  );
}

function LevelMetric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
      <p className="text-2xl font-black tracking-tight text-[#111827]">{value}</p>
      <p className="mt-0.5 text-[10px] font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
    </div>
  );
}

/* ── Sub-renderers ──────────────────────────── */

type ListProps = { items: unknown[]; locale: string };
const cardStyle =
  "relative flex min-h-11 items-center gap-3 rounded-2xl border border-border bg-surface p-3 text-sm text-ink hover:border-accent";
const stretch = "after:absolute after:inset-0 after:rounded-2xl";

function VocabList({ items, locale }: ListProps) {
  const rows = items as Array<
    Media & {
      id: string;
      headword: string;
      reading?: string;
      shortMeaningVi?: string;
      senses?: { meaningVi?: string }[];
    }
  >;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.id} className={cardStyle}>
          {r.imageUrl ? (
            <StudyImage thumb src={r.imageUrl} alt={r.imageAlt} />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-16 shrink-0 place-items-center rounded-xl bg-surface-subtle text-2xl"
            >
              {Array.from(r.headword)[0]}
            </span>
          )}
          <Link className={stretch + " min-w-0 flex-1"} href={`/${locale}/dictionary/${r.id}`}>
            <strong className="line-clamp-2 text-lg" lang="ja">
              {r.headword}
            </strong>
            <span className="line-clamp-2 text-muted" lang="ja">
              {r.reading}
            </span>
            <span className="line-clamp-2">{r.senses?.[0]?.meaningVi ?? r.shortMeaningVi}</span>
          </Link>
          <Listen url={r.audioUrl} text={r.headword} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

function KanjiGrid({ items, locale }: ListProps) {
  const rows = items as Array<
    Media & {
      id: string;
      character: string;
      glossVi?: string | null;
      /** "gloss" = real meaning; "han_viet" = glossVi is only the Hán Việt reading. */
      glossSource?: "gloss" | "han_viet" | null;
      meaningVi?: string | null;
      onyomi?: string;
      kunyomi?: string;
      tip?: string;
    }
  >;
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {rows.map((r) => (
        <li key={r.id} className={cardStyle + " flex-col text-center"}>
          <StudyImage thumb src={r.illustrationUrl} alt={r.illustrationAlt} />
          <Link className={stretch + " w-full space-y-1"} href={`/${locale}/kanji/${r.id}`}>
            <strong className="block text-4xl" lang="ja">
              {r.character}
            </strong>
            {r.glossSource === "gloss" && r.glossVi ? (
              <span className="line-clamp-2 font-semibold">{r.glossVi}</span>
            ) : r.meaningVi?.trim() ? (
              <span className="line-clamp-2 text-sm text-muted">
                {local(locale, "Hán Việt", "Sino-Vietnamese", "漢越音")} · {r.meaningVi.trim()}
              </span>
            ) : null}
            <span className="line-clamp-2 text-muted" lang="ja">
              {[r.onyomi, r.kunyomi]
                .filter(Boolean)
                .map((v) => v?.split(/[\s、,]+/)[0])
                .join(" · ")}
            </span>
            {r.tip && (
              <span className="line-clamp-2 text-sm text-muted">
                {r.tip.replace(/<[^>]*>/g, "")}
              </span>
            )}
          </Link>
          <Listen url={r.audioUrl} text={r.character} locale={locale} />
        </li>
      ))}
    </ul>
  );
}

function GrammarList({ items, locale }: ListProps) {
  const rows = items as Array<Media & { id: string; pattern: string; meaningVi: string }>;
  return (
    <ul className="space-y-2">
      {rows.map((r) => (
        <li key={r.id}>
          <Link className={cardStyle} href={`/${locale}/grammar/${r.id}`}>
            <StudyImage
              thumb
              src={r.imageUrl ?? r.exampleImageUrl}
              alt={r.imageAlt ?? r.exampleImageAlt}
            />
            <span className="flex-1">
              <strong lang="ja" className="block text-lg">
                {r.pattern}
              </strong>
              {r.meaningVi}
            </span>
            <span aria-hidden="true" className="text-xl text-accent">
              →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
