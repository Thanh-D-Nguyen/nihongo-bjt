"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { learnerApiFetchOptional } from "../../../../lib/learner-api";
import { levelNameWithoutCode } from "../../../../lib/level-display";
import { StudyTrackTabs, type StudyTrackTabsLabels } from "./study-track-tabs";

const quizLinkClassName =
  "inline-flex min-h-10 items-center justify-center rounded-xl bg-ink px-4 text-sm font-bold text-surface outline-none ring-offset-2 transition hover:bg-ink/85 focus-visible:ring-2 focus-visible:ring-accent active:scale-[0.98]";

interface LevelItem {
  code: string;
  nameJa: string;
  nameVi: string;
  nameEn: string;
  scoreMin: number;
  scoreMax: number;
  jlptEquiv: string;
  descriptionVi: string;
  descriptionJa: string;
  descriptionEn: string;
  color: string;
  vocabCount: number;
  kanjiCount: number;
  grammarCount: number;
  publishedLessonCount: number;
}

interface LearnerAnalytics {
  totals: {
    bjtAccuracyPct: number;
    completedBjtSessions: number;
    completedSessions?: number;
    completedExerciseSessions?: number;
    exerciseAccuracyPct?: number;
    reviewCount: number;
    streakDays: number;
  };
}

interface Labels {
  title: string;
  subtitle: string;
  overline: string;
  vocab: string;
  kanji: string;
  grammar: string;
  lessonCount: string;
  loading: string;
  error: string;
  assessmentIntro: string;
  assessmentCta: string;
  readinessTitle: string;
  readinessSubtitle: string;
  readinessCta: string;
  accuracyAcross: string;
  noSessions: string;
  analyticsError: string;
}

export function LevelsClient({
  labels,
  locale,
  studyTrackLabels
}: {
  labels: Labels;
  locale: string;
  studyTrackLabels?: StudyTrackTabsLabels;
}) {
  const [levels, setLevels] = useState<LevelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [analytics, setAnalytics] = useState<LearnerAnalytics | null>(null);
  const [analyticsReady, setAnalyticsReady] = useState(false);
  const [analyticsFailed, setAnalyticsFailed] = useState(false);

  useEffect(() => {
    void (async () => {
      try {
        const res = await learnerApiFetchOptional("/api/levels");
        if (res.ok) setLevels(await res.json());
        else setError(true);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    })();

    // Fetch analytics for readiness panel
    void learnerApiFetchOptional("/api/analytics/learner?days=30")
      .then(async (r) => {
        if (r?.ok) setAnalytics(await r.json());
        else if (r?.status !== 401) setAnalyticsFailed(true);
      })
      .catch(() => setAnalyticsFailed(true))
      .finally(() => setAnalyticsReady(true));
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <StudyTrackTabs activeTrack="levels" className="mb-6" labels={studyTrackLabels} locale={locale} />
        <h1 className="text-h1 mt-2 text-ink">{labels.title}</h1>
        <div className="mt-8 space-y-6">
          {[1, 2, 3, 4].map((i) => (
            <div className="flex gap-4" key={i}>
              <div className="h-12 w-12 shrink-0 animate-pulse rounded-full bg-[var(--color-border)]" />
              <div className="flex-1 space-y-2">
                <div className="h-5 w-32 animate-pulse rounded bg-[var(--color-border)]" />
                <div className="h-4 w-full animate-pulse rounded bg-[var(--color-border)]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
        <StudyTrackTabs activeTrack="levels" className="mb-6" labels={studyTrackLabels} locale={locale} />
        <div className="py-8 text-center">
          <p className="text-sm text-[var(--color-danger)]">{labels.error}</p>
        </div>
      </div>
    );
  }

  const completedSessionCount =
    analytics?.totals.completedSessions ??
    analytics?.totals.completedBjtSessions ??
    0;
  const readinessPct = Math.round(
    (analytics?.totals.bjtAccuracyPct ?? 0) > 0
      ? (analytics?.totals.bjtAccuracyPct ?? 0)
      : (analytics?.totals.exerciseAccuracyPct ?? 0)
  );
  const hasSessions = completedSessionCount > 0;

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <StudyTrackTabs activeTrack="levels" className="mb-6" labels={studyTrackLabels} locale={locale} />
      {/* Page Header */}
      <div className="mb-8">
        <p className="text-overline text-muted">{labels.overline}</p>
        <h1 className="text-h1 mt-2 text-ink">{labels.title}</h1>
        <p className="text-body mt-2 text-muted">{labels.subtitle}</p>
      </div>

      {/* No-level-established notice — truthful neutral state */}
      {!hasSessions && !analyticsFailed && (
        <div className="mb-6 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-xs">
          <p className="text-body text-muted">
            {labels.assessmentIntro}
          </p>
          <Link
            className={`${quizLinkClassName} mt-4`}
            href={`/${locale}/quiz`}
          >
            {labels.assessmentCta}
          </Link>
        </div>
      )}

      {/* Vertical Roadmap Timeline — all levels shown as reference, no completed/current/locked states */}
      <div className="roadmap-track relative">
        {/* Vertical connector line */}
        <div
          aria-hidden="true"
          className="absolute left-[23px] top-0 bottom-0 w-0.5 bg-border dark:bg-border-hover sm:left-[27px]"
        />

        <div className="space-y-0">
          {levels.filter(lv => lv.vocabCount + lv.kanjiCount + lv.grammarCount > 0 || lv.publishedLessonCount > 0).map((lv, index, availableLevels) => {
            const isLast = index === availableLevels.length - 1;
            const name = levelNameWithoutCode(locale === "ja" ? lv.nameJa : locale === "en" ? lv.nameEn : lv.nameVi, lv.code);
            const description = locale === "ja" ? lv.descriptionJa : locale === "en" ? lv.descriptionEn : lv.descriptionVi;

            return (
              <div
                className={`roadmap-node relative flex gap-4 pb-8 sm:gap-5 ${isLast ? "pb-0" : ""}`}
                key={lv.code}
              >
                {/* Timeline Dot — neutral state; decorative repeat of the card heading */}
                <div aria-hidden="true" className="relative z-10 shrink-0">
                  <div
                    className="flex size-12 items-center justify-center rounded-full border-2 border-border bg-surface text-subtle transition-colors dark:border-border-hover dark:text-ink sm:size-14"
                  >
                    <span className="text-sm font-bold sm:text-base">{lv.code}</span>
                  </div>
                </div>

                {/* Level Content Card */}
                <Link
                  className="group flex-1 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-xs transition-all hover:border-[var(--color-border-hover)] hover:shadow-sm hover:-translate-y-0.5 sm:p-5"
                  href={`/${locale}/levels/${lv.code}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-h3 text-ink">{lv.code}</h2>
                      {name ? <p className="text-body-sm mt-1 text-muted">{name}</p> : null}
                    </div>
                    <span className="shrink-0 rounded-full bg-[var(--color-paper)] px-2.5 py-1 text-[10px] font-semibold tabular-nums text-muted ring-1 ring-[var(--color-border)]">
                      {lv.scoreMin}–{lv.scoreMax}
                    </span>
                  </div>

                  <p className="text-body-sm mt-3 leading-relaxed text-muted">{description}</p>

                  {/* Skill Chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {lv.vocabCount + lv.kanjiCount + lv.grammarCount > 0 ? (
                      <>
                        <span className="rounded-md bg-[var(--color-paper)] px-2 py-1 text-[10px] font-medium text-muted ring-1 ring-[var(--color-border)]">
                          {`${labels.vocab}: ${lv.vocabCount}`}
                        </span>
                        <span className="rounded-md bg-[var(--color-paper)] px-2 py-1 text-[10px] font-medium text-muted ring-1 ring-[var(--color-border)]">
                          {`${labels.kanji}: ${lv.kanjiCount}`}
                        </span>
                        <span className="rounded-md bg-[var(--color-paper)] px-2 py-1 text-[10px] font-medium text-muted ring-1 ring-[var(--color-border)]">
                          {`${labels.grammar}: ${lv.grammarCount}`}
                        </span>
                      </>
                    ) : (
                      <span className="rounded-md bg-[var(--color-paper)] px-2.5 py-1 text-[10px] font-semibold text-muted ring-1 ring-[var(--color-border)]">
                        {labels.lessonCount.replace("{count}", new Intl.NumberFormat(locale).format(lv.publishedLessonCount))}
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mock Exam Readiness Panel — only shows real data or truthful neutral */}
      <div className="mt-10 overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-xs sm:p-6">
        <h3 className="text-h3 text-ink">{labels.readinessTitle}</h3>
        <p className="text-body-sm mt-1 text-muted">
          {labels.readinessSubtitle}
        </p>

        {!analyticsReady ? (
          <div className="mt-4 flex items-center gap-3">
            <div className="h-10 w-20 animate-pulse rounded bg-border" />
            <div className="h-4 w-44 animate-pulse rounded bg-border" />
          </div>
        ) : hasSessions ? (
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-4xl font-bold tabular-nums text-ink">
              {`${readinessPct}%`}
            </span>
            <span className="text-body-sm text-muted">
              {labels.accuracyAcross.replace("{count}", String(completedSessionCount))}
            </span>
          </div>
        ) : (
          <p className="text-body-sm mt-3 text-muted">
            {analyticsFailed ? labels.analyticsError : labels.noSessions}
          </p>
        )}

        {hasSessions && (
          <div className="mt-4">
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-border">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${Math.min(readinessPct, 100)}%` }}
              />
            </div>
          </div>
        )}

        <Link
          className={`${quizLinkClassName} mt-5`}
          href={`/${locale}/quiz`}
        >
          {labels.readinessCta}
        </Link>
      </div>
    </div>
  );
}
