"use client";

import { cn } from "@nihongo-bjt/ui";
import { useCallback, useEffect, useState } from "react";

import { useDocumentTitle } from "../../../../../hooks/use-document-title";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGoAuth } from "../../../../../lib/go-auth-provider";
import { learnerApiFetch } from "../../../../../lib/learner-api";
import { useStudyFocusMode } from "../../../../../lib/use-study-focus-mode";
import { StudyFocusToggle } from "../../../_components/study-focus-toggle";

interface Choice {
  id: string;
  choiceKey: string;
  textVi: string;
  textJa: string | null;
}

interface Step {
  id: string;
  stepOrder: number;
  situationVi: string;
  situationJa: string | null;
  speakerName: string | null;
  speakerRole: string | null;
  choices: Choice[];
}

interface ScenarioData {
  id: string;
  titleVi: string;
  titleJa?: string | null;
  difficulty: string;
  steps: Step[];
}

interface ChoiceResult {
  stepOrder: number;
  choiceKey: string;
  points: number;
  isOptimal: boolean;
  feedbackVi: string | null;
  optimalChoiceKey: string | null;
}

interface AttemptResult { id: string; totalPoints: number; maxPoints: number }
interface ScenarioPlayCopy {
  loadError: string; answerError: string; completeError: string; notFound: string;
  score: string; replay: string; back: string; step: string; stepLabel: string;
  optimal: string; optimalAnswer: string; suboptimalAnswer: string; points: string;
  showResult: string; continue: string; retry: string; focusMode?: string;
  allScenarios?: string; bestChoice?: string; retryStep?: string;
  modelAnswerTitle?: string; modelAnswerHint?: string;
}

export function ScenarioPlayClient({
  locale,
  scenarioId,
  copy,
}: {
  locale: string;
  scenarioId: string;
  copy: ScenarioPlayCopy;
}) {
  const { userId } = useGoAuth();
  const { focused: studyFocus, toggle: toggleStudyFocus } = useStudyFocusMode();
  const router = useRouter();
  const [scenario, setScenario] = useState<ScenarioData | null>(null);
  useDocumentTitle(scenario ? (locale === "vi" ? scenario.titleVi : scenario.titleJa || scenario.titleVi) : null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    isOptimal: boolean;
    feedbackVi: string | null;
    pointsAwarded: number;
    optimalChoiceKey?: string | null;
  } | null>(null);
  const [results, setResults] = useState<ChoiceResult[]>([]);
  const [finished, setFinished] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<AttemptResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const r = await learnerApiFetch(`/api/scenarios/${scenarioId}`);
      if (r.status === 404) {
        setError(copy.notFound);
        return;
      }
      if (!r.ok) throw new Error("load");
      setScenario(await r.json());
    } catch {
      setError(copy.loadError);
    } finally {
      setLoading(false);
    }
  }, [userId, scenarioId, copy]);

  useEffect(() => {
    void load();
  }, [load]);

  const handleChoice = async (step: Step, choiceKey: string) => {
    if (selectedChoice || submitting) return;
    setError(null);
    setSubmitting(true);
    setSelectedChoice(choiceKey);
    try {
      const r = await learnerApiFetch(
        `/api/scenarios/steps/${step.id}/answer`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ choiceKey }),
        },
      );
      if (!r.ok) throw new Error("answer");
      const data = await r.json();
      setFeedback(data);
      setResults((prev) => [...prev, { stepOrder: step.stepOrder, choiceKey, points: data.pointsAwarded, isOptimal: data.isOptimal, feedbackVi: data.feedbackVi, optimalChoiceKey: data.optimalChoiceKey ?? (data.isOptimal ? choiceKey : null) }]);
    } catch {
      setSelectedChoice(null);
      setError(copy.answerError);
    } finally {
      setSubmitting(false);
    }
  };

  // Report #99: after a weaker answer the learner can try the same step again.
  const retryStep = (step: Step) => {
    setResults((prev) => prev.filter((r) => r.stepOrder !== step.stepOrder));
    setSelectedChoice(null);
    setFeedback(null);
    setError(null);
  };

  const handleNext = async () => {
    if (!scenario) return;
    if (currentStep >= scenario.steps.length - 1) {
      try {
        setError(null);
        setSubmitting(true);
        const response = await learnerApiFetch(`/api/scenarios/${scenarioId}/complete`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ choices: results.map(({ stepOrder, choiceKey, points }) => ({ stepOrder, choiceKey, points })) }),
        });
        if (!response.ok) throw new Error("complete");
        setAttempt(await response.json());
        setFinished(true);
      } catch {
        setError(copy.completeError);
      } finally {
        setSubmitting(false);
      }
    } else {
      setCurrentStep((s) => s + 1);
      setSelectedChoice(null);
      setFeedback(null);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl p-4 space-y-4 animate-pulse">
        <div className="h-6 w-64 rounded bg-ink/10" />
        <div className="h-40 rounded-2xl bg-ink/5" />
      </div>
    );
  }

  if (!scenario) {
    const isLoadError = error !== null && error !== copy.notFound;
    return (
      <div className="mx-auto max-w-2xl p-4 text-center py-20">
        <p
          role={isLoadError ? "alert" : undefined}
          className={isLoadError ? "text-sm text-sakura-strong" : "text-muted"}
        >
          {error ?? copy.notFound}
        </p>
        {error !== copy.notFound && (
          <button
            type="button"
            className="mt-4 min-h-12 rounded-xl border border-border bg-surface px-5 font-semibold text-ink hover:bg-ink/5"
            onClick={() => void load()}
          >
            {copy.retry}
          </button>
        )}
      </div>
    );
  }

  const scenarioTitle =
    locale === "vi" ? scenario.titleVi : scenario.titleJa || scenario.titleVi;
  const normalizeDisplayText = (value: string) => value.trim().replace(/\s+/g, " ");

  // Finished — show summary
  if (finished) {
    const totalPoints = attempt?.totalPoints ?? 0;
    const maxPossible = attempt?.maxPoints ?? 0;
    const pct = maxPossible > 0 ? Math.round((totalPoints / maxPossible) * 100) : 0;
    const optimal = results.filter((r) => r.isOptimal).length;
    const choiceText = (stepOrder: number, key: string | null) => {
      const choice = scenario.steps.find((s) => s.stepOrder === stepOrder)?.choices.find((c) => c.choiceKey === key);
      return choice ? choice.textJa || choice.textVi : null;
    };
    // Report #105: the best line of every step, put together as the finished piece.
    const modelLines = results
      .map((r) => choiceText(r.stepOrder, r.optimalChoiceKey))
      .filter((line): line is string => Boolean(line));

    return (
      <div className="mx-auto max-w-2xl p-4">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm text-center">
          {!studyFocus && (
            <p className="text-4xl" data-study-ambient="celebration">
              {pct >= 80 ? "🎉" : pct >= 50 ? "👍" : "💪"}
            </p>
          )}
          <h2 className="mt-3 text-lg font-black text-ink">
            {scenarioTitle}
          </h2>
          <p className="mt-2 text-2xl font-black text-matcha-strong dark:text-matcha">
            {copy.score.replace("{total}", String(totalPoints)).replace("{max}", String(maxPossible))}
          </p>
          <p className="mt-1 text-sm text-muted">
            {copy.optimal.replace("{count}", String(optimal)).replace("{total}", String(scenario.steps.length)).replace("{percent}", String(pct))}
          </p>

          <div className="mt-6 space-y-2 text-left">
            {results.map((r, i) => (
              <div
                key={i}
                className={cn(
                  "rounded-xl border p-3 text-xs text-ink",
                  r.isOptimal
                    ? "border-matcha-strong bg-matcha/10 dark:border-matcha"
                    : "border-sakura-strong bg-sakura/10",
                )}
              >
                <span className="font-bold">{copy.stepLabel.replace("{step}", String(r.stepOrder))}</span>{" "}
                {r.feedbackVi}
                <span className="ml-2 font-bold">+{r.points}</span>
                {!r.isOptimal && choiceText(r.stepOrder, r.optimalChoiceKey) && (
                  <p className="mt-1 text-ink">
                    {copy.bestChoice ?? "Lựa chọn tốt nhất"}: {choiceText(r.stepOrder, r.optimalChoiceKey)}
                  </p>
                )}
              </div>
            ))}
          </div>

          {modelLines.length > 0 && (
            <section className="mt-6 rounded-xl border border-border bg-paper p-4 text-left" aria-labelledby="scenario-model-answer">
              <h3 id="scenario-model-answer" className="text-sm font-bold text-ink">
                {copy.modelAnswerTitle ?? "Bài mẫu"}
              </h3>
              {copy.modelAnswerHint && <p className="mt-1 text-xs text-muted">{copy.modelAnswerHint}</p>}
              <p className="mt-2 whitespace-pre-line text-sm leading-[1.8] text-ink" lang="ja">
                {modelLines.join("\n")}
              </p>
            </section>
          )}

          <div className="mt-6 flex gap-3 justify-center">
            <button
              type="button"
              onClick={() => {
                setCurrentStep(0);
                setResults([]);
                setAttempt(null);
                setFinished(false);
                setSelectedChoice(null);
                setFeedback(null);
              }}
              className="rounded-xl bg-matcha-strong px-6 py-2.5 text-sm font-bold text-white"
            >
              {copy.replay}
            </button>
            <button
              type="button"
              onClick={() => router.push(`/${locale}/scenarios`)}
              className="rounded-xl border border-border bg-surface px-6 py-2.5 text-sm font-medium text-muted hover:text-ink hover:bg-ink/5"
            >
              {copy.back}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const step = scenario.steps[currentStep];
  const primarySituationText =
    locale === "ja" ? step.situationJa || step.situationVi : step.situationVi;
  const showSituationSubline =
    Boolean(step.situationJa) &&
    locale !== "ja" &&
    normalizeDisplayText(step.situationJa!) !== normalizeDisplayText(primarySituationText);

  return (
    <div className="mx-auto max-w-2xl p-4">
      <Link
        href={`/${locale}/scenarios`}
        className="mb-3 inline-flex min-h-11 items-center text-sm font-medium text-muted hover:text-ink"
      >
        ← {copy.allScenarios ?? copy.back}
      </Link>
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <h2 className="text-sm font-bold text-ink">{scenarioTitle}</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">
            {copy.step.replace("{current}", String(currentStep + 1)).replace("{total}", String(scenario.steps.length))}
          </span>
          <StudyFocusToggle
            focused={studyFocus}
            label={copy.focusMode ?? "Tập trung"}
            onToggle={toggleStudyFocus}
          />
        </div>
      </div>

      {/* Progress bar */}
      {!studyFocus && (
        <div className="h-1 w-full rounded-full bg-ink/10 mb-4" data-study-ambient="progress">
          <div
            className="h-full rounded-full bg-matcha-strong dark:bg-matcha transition-all duration-300"
            style={{
              width: `${((currentStep + 1) / scenario.steps.length) * 100}%`,
            }}
          />
        </div>
      )}

      {/* Situation */}
      <div className="rounded-2xl border border-border bg-surface p-4 shadow-sm">
        {step.speakerName && (
          <div className="flex items-center gap-2 mb-3">
            {!studyFocus && (
              <div
                className="h-8 w-8 rounded-full bg-ink/10 flex items-center justify-center text-sm"
                data-study-ambient="speaker-avatar"
              >
                {step.speakerRole === "Narrator" ? "📋" : "👤"}
              </div>
            )}
            <div>
              <span className="text-xs font-bold text-ink">
                {step.speakerName}
              </span>
              {step.speakerRole && step.speakerRole !== "Narrator" && (
                <span className="ml-1 text-[10px] text-muted">
                  · {step.speakerRole}
                </span>
              )}
            </div>
          </div>
        )}

        <p className="text-sm text-ink leading-[1.8]">{primarySituationText}</p>
        {showSituationSubline && (
          <p className="mt-2 text-xs text-muted leading-[1.8] italic">
            {step.situationJa}
          </p>
        )}
      </div>

      {/* Choices */}
      <div className="mt-4 space-y-2">
        {step.choices.map((c, idx) => {
          let choiceStyle = selectedChoice
            ? "border-border bg-paper cursor-default"
            : "border-border bg-surface hover:border-border-hover hover:bg-ink/5";
          if (selectedChoice === c.choiceKey && feedback) {
            choiceStyle = feedback.isOptimal
              ? "border-matcha-strong bg-matcha/10"
              : "border-sakura-strong bg-sakura/10";
          } else if (selectedChoice === c.choiceKey) {
            choiceStyle = "border-accent bg-surface cursor-wait";
          }
          const isBestChoice = Boolean(feedback) && !feedback?.isOptimal && feedback?.optimalChoiceKey === c.choiceKey;
          if (isBestChoice) {
            choiceStyle = "border-matcha-strong bg-matcha/10 cursor-default";
          }
          const displayLabel = idx < 26 ? String.fromCharCode(65 + idx) : String(idx + 1);
          // Choices are what the learner is practising, so they show in Japanese.
          // The Vietnamese meaning would give the answer away, so it appears only
          // once the step is graded (report #98).
          const primaryChoiceText = c.textJa || c.textVi;
          const showChoiceSubline =
            Boolean(feedback) &&
            locale !== "ja" &&
            Boolean(c.textJa) &&
            normalizeDisplayText(c.textVi) !== normalizeDisplayText(primaryChoiceText);

          return (
            <button
              key={c.choiceKey}
              data-choice-key={c.choiceKey}
              type="button"
              disabled={!!selectedChoice}
              onClick={() => void handleChoice(step, c.choiceKey)}
              className={cn(
                "min-h-12 w-full rounded-xl border p-3 text-left text-sm transition-all",
                choiceStyle,
                !selectedChoice && "active:scale-[0.98]",
              )}
            >
              <span className="font-bold text-ink/70 mr-2">
                {displayLabel}.
              </span>
              <span className="text-ink">{primaryChoiceText}</span>
              {isBestChoice && (
                <span className="ml-2 rounded-full bg-matcha-soft px-2 py-0.5 text-[10px] font-bold text-matcha-strong">
                  ✓ {copy.bestChoice ?? "Lựa chọn tốt nhất"}
                </span>
              )}
              {showChoiceSubline && (
                <p className="mt-1 text-xs text-muted">{c.textVi}</p>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback */}
      {error && <p role="alert" className="mt-3 text-sm text-sakura-strong">{error}</p>}
      {feedback && (
        <div
          className={cn(
            "mt-4 rounded-xl border p-3 text-sm animate-in fade-in slide-in-from-bottom-2",
            feedback.isOptimal
              ? "bg-matcha/10 border-matcha-strong"
              : "bg-sakura/10 border-sakura-strong",
          )}
        >
          <div className="flex items-center gap-2 mb-1">
            <span>{feedback.isOptimal ? "✅" : "💡"}</span>
            <span className="font-bold text-xs text-ink">
              {feedback.isOptimal ? copy.optimalAnswer : copy.suboptimalAnswer} (+
              {feedback.pointsAwarded} {copy.points})
            </span>
          </div>
          {feedback.feedbackVi && (
            <p className="text-xs text-muted">{feedback.feedbackVi}</p>
          )}
        </div>
      )}

      {/* Next button */}
      {feedback && (
        <button
          type="button"
          disabled={submitting}
          onClick={() => void handleNext()}
          className="mt-4 min-h-12 w-full rounded-xl bg-matcha-strong py-3 text-sm font-bold text-white shadow-sm transition-transform active:scale-[0.97] disabled:cursor-wait"
        >
          {currentStep >= scenario.steps.length - 1
            ? copy.showResult
            : copy.continue}
        </button>
      )}

      {feedback && !feedback.isOptimal && (
        <button
          type="button"
          disabled={submitting}
          onClick={() => retryStep(step)}
          className="mt-2 min-h-12 w-full rounded-xl border border-border bg-surface py-3 text-sm font-semibold text-ink hover:bg-ink/5"
        >
          {copy.retryStep ?? copy.retry}
        </button>
      )}
    </div>
  );
}
