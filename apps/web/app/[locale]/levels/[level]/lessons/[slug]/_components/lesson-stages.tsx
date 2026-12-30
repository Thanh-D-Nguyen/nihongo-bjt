"use client";

import { Sheet } from "@nihongo-bjt/ui";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode
} from "react";
import { FuriganaText } from "../../../../../../../components/furigana-text";
import { useGoAuth } from "../../../../../../../lib/go-auth-provider";
import {
  Listen,
  claimPlayback,
  local,
  releasePlayback
} from "../../../../../_components/study-media";
import {
  hideSentences,
  hideSentencesInHtml,
  lessonTarget,
  localizeLessonTextVi,
  mentions,
  scenarioJa,
  scenarioVi,
  splitTitle,
  studyPoints,
  targetSegments
} from "./lesson-content";
import type { Labels, LessonActivity, LessonData } from "./lesson-detail-client";
import {
  LessonDialoguePlayer,
  fill,
  showsReadingByDefault,
  showsVietnameseByDefault,
  splitSpeaker
} from "./lesson-dialogue-player";
import { useClaimLessonFocus } from "./lesson-focus";
import { VietnameseText, japaneseSizes } from "./lesson-japanese";
import { LessonMemoryProvider, useKept, type Memory } from "./lesson-memory";
import { GrammarEnrichment, ProductionTasks, WordEnrichment } from "./lesson-pilot";
import { Production, Recall, type Example } from "./lesson-practice";
import { useActivityResults, useLessonStages, type Stage } from "./lesson-stage-state";
import { TextSwitch } from "./lesson-text-switch";

/** UI copy of the stages (messages/*.json lessonDetail.stages). */
export type StageLabels = Record<Stage, string> & {
  /** "{current}" and "{total}" are stage numbers. */
  position: string;
  contents: string;
  about: string;
  exit: string;
  back: string;
  next: string;
  done: string;
  /** Opened, but not worked through. */
  seen: string;
  goal: string;
  /** "{count}" is a number in both. */
  words: string;
  grammarPoints: string;
  speakAlong: string;
  moreExamples: string;
  /** Opens the speed and text controls of the examples. */
  practiceExamples: string;
  usage: string;
  writeSentences: string;
  remember: string;
  /** "{correct}" of "{total}" questions. */
  result: string;
  previousItem: string;
  nextItem: string;
  reviewAll: string;
  restart: string;
};

/** Takes the sentences the learner hid out of a text; the same text when none is hidden. */
export type Quiet = (text: string, as?: "html") => string;

const card = "rounded-2xl border border-border bg-surface p-3";
const heading = "text-base font-bold text-ink";
const secondary =
  "min-h-11 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-ink disabled:opacity-40";
const primary = "min-h-11 rounded-xl bg-action px-5 text-sm font-bold text-white";
const panel = "scroll-mt-4 space-y-2 outline-none";

/** Ends whatever clip or speech is playing on the page. */
function stopAudio() {
  const nothing = () => {};
  claimPlayback(nothing);
  releasePlayback(nothing);
}

type Props = {
  lesson: LessonData;
  levelCode: string;
  levelHref: string;
  labels: Labels;
  locale: string;
  /** Extra words, kanji and grammar linked to the lesson, their texts passed through `quiet`. */
  contentGroups: (quiet: Quiet) => ReactNode[];
  /** The learner hid or showed the Japanese text, so an earlier `quiet` is out of date. */
  onTextSwitch: () => void;
  progress: {
    canSave: boolean;
    completed: boolean;
    saving: boolean;
    failed: boolean;
    /** Resolves to the saved state, or null when saving failed. */
    toggle: () => Promise<boolean | null>;
  };
  onAllActivitiesChecked: () => Promise<boolean | null>;
  renderActivity: (
    activity: LessonActivity,
    index: number,
    onChecked: (id: string, correct: boolean | null) => void
  ) => ReactNode;
};

/**
 * A pilot lesson (WEB-651 layout C): Listen, Understand, Speak, Check and
 * Wrap-up, one at a time. Only the stage on screen is in the page, so the target
 * sentence is absent while listening; answers and drafts are kept in the
 * lesson memory. A finished lesson opens as one scrolling review with
 * everything shown.
 */
export function LessonStages(props: Props) {
  const { userId, isLoading } = useGoAuth();
  // Each learner on a shared device has an own saved stage. An account whose id
  // cannot be read (/api/auth/me failed) has none: another one could reopen it.
  const learner = props.progress.canSave ? userId : "guest";
  if (!learner && isLoading) return null;
  return <StagesOf key={learner} learner={learner} {...props} />;
}

function StagesOf({
  learner,
  lesson,
  levelCode,
  levelHref,
  labels,
  locale,
  contentGroups,
  onTextSwitch,
  progress,
  onAllActivitiesChecked,
  renderActivity
}: Props & { learner: string | null }) {
  const t = labels.stages;
  const content = lesson.lessonContent;
  const { topic } = splitTitle(lesson.titleJa);
  // A review or checkpoint covers the whole week: its title ends in the kind of
  // unit ("週間復習", "実務チェック"), not in a sentence to practise.
  const target =
    lesson.unitType === "lesson"
      ? lessonTarget(lesson.titleJa, content.workplaceScenario.contextJa)
      : "";
  const hasStudy =
    content.vocabulary.length + content.grammar.length + content.examples.length > 0 ||
    contentGroups.length > 0;
  const stages: Stage[] = [
    "listen",
    ...(hasStudy ? (["understand"] as const) : []),
    "speak",
    ...(content.activities.length ? (["check"] as const) : []),
    "wrap"
  ];
  const position = useLessonStages(
    learner,
    lesson.slug,
    stages,
    progress.canSave ? progress.completed : null
  );
  const { stage, review, markDone } = position;
  // One memory and one score per attempt at the lesson.
  const [memory, setMemory] = useState<Memory>(() => new Map());
  const {
    results,
    onChecked,
    reset: resetResults
  } = useActivityResults(
    content.activities,
    useCallback(() => {
      markDone("check");
      return onAllActivitiesChecked();
    }, [markDone, onAllActivitiesChecked])
  );
  const checkedCount = Object.keys(results).length;
  const [contentsOpen, setContentsOpen] = useState(false);
  const contentsButton = useRef<HTMLButtonElement>(null);
  const panels = useRef<HTMLDivElement>(null);
  useClaimLessonFocus();

  const shown = (name: Stage) => review || stage === name;
  const at = stages.indexOf(stage);

  // After a move, start at the top of the new stage (or at the section of the
  // review), for the eye and for a screen reader. A new object every move.
  const [arrival, setArrival] = useState<{ section?: Stage } | null>(null);
  useEffect(() => {
    if (!arrival) return;
    const section =
      arrival.section &&
      panels.current?.querySelector<HTMLElement>(`[data-stage="${arrival.section}"]`);
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
    (section || panels.current)?.focus({ preventScroll: true });
  }, [arrival]);

  const move = (action: () => void, section?: Stage) => {
    stopAudio();
    setContentsOpen(false);
    action();
    setArrival({ section });
  };
  const go = (to: Stage) => (review ? move(() => {}, to) : move(() => position.go(to)));
  const next = () =>
    move(() => {
      // The quiz is done when every question was checked, not by moving on.
      if (stage !== "check") markDone(stage);
      position.go(stages[at + 1]!);
    });
  const restart = () =>
    move(() => {
      setMemory(new Map());
      resetResults();
      position.restart();
    });
  const toggleCompleted = async () => {
    if (!progress.canSave) return position.complete();
    const completed = await progress.toggle();
    if (completed) position.complete();
    else if (completed === false) position.reopen();
  };

  const closeContents = () => {
    setContentsOpen(false);
    contentsButton.current?.focus();
  };
  const onContentsKey = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape") closeContents();
    if (event.key !== "Tab") return;
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>("button, summary")];
    const from = items.indexOf(document.activeElement as HTMLElement);
    if (event.shiftKey ? from > 0 : from >= 0 && from < items.length - 1) return;
    event.preventDefault();
    items.at(event.shiftKey ? -1 : 0)?.focus();
  };

  const contents = (
    <StageContents
      active={review ? null : stage}
      done={position.done}
      labels={labels}
      lesson={lesson}
      onSelect={go}
      seen={position.seen}
      stages={stages}
    />
  );
  const stagePanel = (name: Stage, children: ReactNode) =>
    shown(name) && (
      <section
        aria-label={review ? t[name] : undefined}
        className={panel}
        data-stage={name}
        tabIndex={-1}
      >
        {review && <h2 className="pt-4 text-xl font-black text-ink">{t[name]}</h2>}
        {children}
      </section>
    );
  const oneByOne = (name: string) => (cards: ReactNode[]) => (
    <OneByOne all={review} cards={cards} labels={t} name={name} />
  );

  return (
    <LessonMemoryProvider value={memory}>
      <div className="mx-auto max-w-5xl pb-[calc(4.5rem+env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)] lg:grid lg:grid-cols-[14rem_minmax(0,48rem)] lg:gap-8">
        <aside className="hidden lg:block">
          <div className="sticky top-4">{contents}</div>
        </aside>
        <div className="min-w-0">
          <header className="mb-2">
            <div className="flex items-center justify-between gap-2 text-sm">
              <p
                aria-live="polite"
                className="font-bold text-ink"
                data-testid="lesson-stage-progress"
              >
                {review
                  ? t.reviewAll
                  : `${fill(fill(t.position, "current", at + 1), "total", stages.length)} · ${t[stage]}`}
              </p>
              <Link
                className="inline-flex min-h-11 items-center rounded-xl px-2 font-semibold text-accent"
                href={levelHref}
              >
                {t.exit}
              </Link>
            </div>
            {!review && (
              <div
                aria-label={t[stage]}
                aria-valuemax={stages.length}
                aria-valuemin={1}
                aria-valuenow={at + 1}
                className="flex gap-1"
                role="progressbar"
              >
                {stages.map((name, index) => (
                  <span
                    className={
                      "h-1.5 flex-1 rounded-full " +
                      (index === at
                        ? "bg-action"
                        : position.done.includes(name)
                          ? "bg-success"
                          : "bg-border")
                    }
                    key={name}
                  />
                ))}
              </div>
            )}
            {!shown("listen") && <h1 className="sr-only">{lesson.titleVi}</h1>}
          </header>

          {/* The player comes before the Speak panel, so a move focuses this region. */}
          <div
            aria-label={review ? t.reviewAll : t[stage]}
            className={`space-y-2 outline-none ${japaneseSizes}`}
            ref={panels}
            role="region"
            tabIndex={-1}
          >
            {stagePanel("listen", <ListenIntro labels={labels} lesson={lesson} target={target} />)}

            {/* The only dialogue player: Listen hears it, Speak practises with it. */}
            <section className="space-y-2" hidden={!shown("listen") && !shown("speak")}>
              <h2 className={heading}>
                {stage === "speak" && !review
                  ? t.speakAlong
                  : labels.dialoguePlayer.dialogueSection}
              </h2>
              <LessonDialoguePlayer
                dialogue={content.dialogue}
                key={review ? "review" : "stages"}
                labels={labels.dialoguePlayer}
                levelCode={levelCode}
                open={review}
                practice={review || stage === "speak"}
                speakerReadings={
                  showsReadingByDefault(levelCode)
                    ? Object.fromEntries(content.vocabulary.map((w) => [w.japanese, w.reading]))
                    : undefined
                }
                testId="lesson-pilot-dialogue"
              />
            </section>

            {hasStudy &&
              stagePanel(
                "understand",
                // Without the memory the review starts open, whatever was hidden while studying.
                <LessonMemoryProvider value={review ? null : memory}>
                  <Understand
                    key={review ? "review" : "stages"}
                    contentGroups={contentGroups}
                    onTextSwitch={onTextSwitch}
                    labels={labels}
                    lesson={lesson}
                    levelCode={levelCode}
                    locale={locale}
                    points={studyPoints(content.knowledgePoints, target)}
                    review={review}
                    target={target}
                  />
                </LessonMemoryProvider>
              )}

            {stagePanel(
              "speak",
              <>
                <Recall
                  layout={oneByOne("recall")}
                  locale={locale}
                  pilot
                  words={content.vocabulary}
                />
                <ProductionTasks
                  labels={labels.pilot}
                  layout={oneByOne("tasks")}
                  levelCode={levelCode}
                  tasks={content.productionTasks ?? []}
                />
                {content.grammar.length > 0 && (
                  <section className={card}>
                    <h2 className={heading}>{t.writeSentences}</h2>
                    {oneByOne("write")(
                      content.grammar.map((item) => (
                        <Production
                          examples={content.examples}
                          key={item.pattern}
                          locale={locale}
                          pattern={item.pattern}
                          pilot
                        />
                      ))
                    )}
                  </section>
                )}
              </>
            )}

            {content.activities.length > 0 &&
              stagePanel(
                "check",
                oneByOne("quiz")(
                  content.activities.map((activity, index) =>
                    renderActivity(activity, index, onChecked)
                  )
                )
              )}

            {stagePanel(
              "wrap",
              <>
                <section className="rounded-2xl border border-accent/30 bg-accent-soft p-4">
                  <h2 className="text-sm font-bold text-accent">{t.remember}</h2>
                  {target && (
                    <p className="mt-1 text-2xl font-bold leading-loose text-ink" lang="ja">
                      <FuriganaText
                        segments={targetSegments(lesson.titleJaFurigana)}
                        text={target}
                      />
                    </p>
                  )}
                  <p className="text-muted" lang="ja">
                    {topic}
                  </p>
                </section>
                <section className={card}>
                  <h2 className={heading}>{labels.summarySection}</h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-ink">
                    {content.summaryVi.map((item) => (
                      <li key={item}>
                        <VietnameseText text={item} />
                      </li>
                    ))}
                  </ul>
                  {/* Only answers of this attempt count; without any there is no score to show. */}
                  {checkedCount > 0 && (
                    <p className="mt-3 text-sm font-bold text-ink">
                      {fill(
                        fill(t.result, "correct", Object.values(results).filter(Boolean).length),
                        "total",
                        content.activities.length
                      )}
                    </p>
                  )}
                </section>
                <section className={card + " space-y-2"}>
                  <button
                    aria-pressed={position.completed}
                    className={
                      "min-h-12 w-full rounded-xl px-4 text-sm font-bold disabled:cursor-wait " +
                      (position.completed ? "bg-success-soft text-success" : "bg-action text-white")
                    }
                    // A guest finish cannot be undone by pressing again; studying again is its own button.
                    disabled={progress.saving || (position.completed && !progress.canSave)}
                    onClick={() => void toggleCompleted()}
                    type="button"
                  >
                    {progress.saving
                      ? labels.savingProgress
                      : position.completed
                        ? labels.completed
                        : labels.markComplete}
                  </button>
                  {progress.failed && (
                    <p className="text-sm text-danger" role="alert">
                      {labels.progressError}
                    </p>
                  )}
                  {!progress.canSave && (
                    <Link
                      className="flex min-h-11 items-center justify-center text-sm font-semibold text-accent"
                      href={`/${locale}/login?returnTo=${encodeURIComponent(`${levelHref}/lessons/${lesson.slug}`)}`}
                    >
                      {labels.loginToSave}
                    </Link>
                  )}
                </section>
                <Link
                  className={card + " block"}
                  href={
                    lesson.nextLesson
                      ? `${levelHref}/lessons/${lesson.nextLesson.slug}`
                      : `/${locale}/quiz`
                  }
                >
                  <span className="block text-sm text-muted">
                    {lesson.nextLesson ? labels.nextLesson : labels.practiceQuiz}
                  </span>
                  {lesson.nextLesson && (
                    <span className="font-bold text-ink">{lesson.nextLesson.titleVi}</span>
                  )}
                </Link>
              </>
            )}
          </div>
        </div>

        <div
          className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-surface pb-[env(safe-area-inset-bottom)]"
          data-testid="lesson-stage-bar"
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-2">
            {!review && (
              <button
                className={secondary}
                disabled={at === 0}
                onClick={() => go(stages[at - 1]!)}
                type="button"
              >
                {t.back}
              </button>
            )}
            <button
              aria-expanded={contentsOpen}
              className={secondary + " lg:hidden"}
              onClick={() => setContentsOpen(true)}
              ref={contentsButton}
              type="button"
            >
              {t.contents}
            </button>
            {review ? (
              <button className={primary} onClick={restart} type="button">
                {t.restart}
              </button>
            ) : stage === "wrap" ? (
              position.completed && (
                <button className={primary} onClick={() => move(position.openReview)} type="button">
                  {t.reviewAll}
                </button>
              )
            ) : (
              <button className={primary} onClick={next} type="button">
                {t.next}
              </button>
            )}
          </div>
        </div>

        <Sheet
          aria-label={t.contents}
          aria-modal="true"
          className="border-border bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
          onClick={closeContents}
          onKeyDown={onContentsKey}
          open={contentsOpen}
          role="dialog"
        >
          <div className="outline-none" onClick={(event) => event.stopPropagation()} tabIndex={-1}>
            <button
              autoFocus
              className="ml-auto flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-semibold text-accent"
              onClick={closeContents}
              type="button"
            >
              {labels.close}
            </button>
            {contents}
          </div>
        </Sheet>
      </div>
    </LessonMemoryProvider>
  );
}

function StageContents({
  stages,
  active,
  seen,
  done,
  lesson,
  labels,
  onSelect
}: {
  stages: Stage[];
  active: Stage | null;
  seen: Stage[];
  done: Stage[];
  lesson: LessonData;
  labels: Labels;
  onSelect: (stage: Stage) => void;
}) {
  const t = labels.stages;
  return (
    <nav aria-label={t.contents}>
      <ol className="space-y-1">
        {stages.map((name, index) => {
          const isDone = done.includes(name);
          const onlySeen = !isDone && seen.includes(name) && active !== name;
          return (
            <li key={name}>
              <button
                aria-current={active === name ? "step" : undefined}
                className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-sm font-semibold text-ink hover:bg-accent/10 aria-[current=step]:bg-accent-soft"
                data-done={isDone}
                data-seen={onlySeen}
                onClick={() => onSelect(name)}
                type="button"
              >
                <span className="tabular-nums text-muted">{index + 1}</span>
                <span data-stage-name>{t[name]}</span>
                {(isDone || onlySeen) && (
                  <span
                    className={
                      "ml-auto text-xs font-semibold " + (isDone ? "text-success" : "text-muted")
                    }
                  >
                    {isDone ? `✓ ${t.done}` : t.seen}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ol>
      <details className="mt-3 border-t border-border pt-1 text-sm text-muted">
        <summary className="flex min-h-11 cursor-pointer items-center px-3 font-semibold">
          {t.about}
        </summary>
        <p className="px-3 pb-2">
          {`${labels.pageTitle} ${lesson.sortOrder} · ${labels.weekLabel} ${lesson.weekNumber}`}
        </p>
      </details>
    </nav>
  );
}

/** What the learner needs before pressing play, without the target sentence. */
function ListenIntro({
  lesson,
  target,
  labels
}: {
  lesson: LessonData;
  target: string;
  labels: Labels;
}) {
  const t = labels.stages;
  const content = lesson.lessonContent;
  const situation = localizeLessonTextVi(scenarioVi(content.workplaceScenario.contextVi));
  const goal = content.learningObjectives.find((objective) => !mentions(objective, target));
  const counts = [
    `${lesson.estimatedDurationMin} ${labels.minutesLabel}`,
    fill(t.words, "count", content.vocabulary.length),
    fill(t.grammarPoints, "count", content.grammar.length)
  ];
  return (
    <>
      <div data-testid="lesson-hero">
        <h1 className="text-xl font-black leading-7 text-ink">{lesson.titleVi}</h1>
        <p className="mt-1 text-sm text-muted">{counts.join(" · ")}</p>
      </div>
      <div className="space-y-1 text-sm leading-6 text-ink">
        {situation && !mentions(situation, target) && (
          <p>
            <VietnameseText text={situation} />
          </p>
        )}
        {goal && (
          <p className="text-muted">
            <span className="font-semibold text-ink">{t.goal}: </span>
            <VietnameseText text={localizeLessonTextVi(goal)} />
          </p>
        )}
      </div>
    </>
  );
}

function Understand({
  lesson,
  target,
  points,
  contentGroups,
  onTextSwitch,
  levelCode,
  review,
  labels,
  locale
}: {
  lesson: LessonData;
  target: string;
  /** Knowledge points that are neither metadata nor the target sentence. */
  points: string[];
  contentGroups: (quiet: Quiet) => ReactNode[];
  onTextSwitch: () => void;
  levelCode: string;
  review: boolean;
  labels: Labels;
  locale: string;
}) {
  const t = labels.stages;
  const content = lesson.lessonContent;
  const [showVi, setShowVi] = useKept("understand:vi", showsVietnameseByDefault(levelCode));
  const [showUsage, setShowUsage] = useKept("understand:usage", review);
  // For practising the example sentences, the key sentence included.
  const [showText, setShowText] = useKept("examples:text", true);
  const [rate, setRate] = useKept("examples:rate", 1);
  // The first example that is exactly the target sentence becomes the key
  // sentence, so the stage shows it once, with its clip and note.
  const key = content.examples.find(
    (example) => target !== "" && splitSpeaker(example.japanese).script === target
  );
  const examples = content.examples.filter((example) => example !== key);
  const notes = content.nuanceNotesVi.filter(
    (note) => !content.examples.some((example) => example.noteVi === note)
  );
  // Hidden sentences are hidden wherever the stage quotes them, not only in their own line.
  const scripts = [target, ...content.examples.map((e) => splitSpeaker(e.japanese).script)];
  const quiet: Quiet = (text, as) =>
    showText ? text : (as === "html" ? hideSentencesInHtml : hideSentences)(text, scripts);
  const quietly = (text?: string) => text && quiet(text);
  const situation = quiet(scenarioJa(content.workplaceScenario.contextJa));
  const keyName = local(locale, "câu trọng tâm", "key sentence", "キーセンテンス");
  return (
    <>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <h2 className={heading}>{labels.knowledgeSection}</h2>
          <TextSwitch label={labels.pilot.vietnamese} checked={showVi} onChange={setShowVi} />
        </div>
        {target && (
          <div className="flex items-start gap-2">
            {showText ? (
              <p className="flex-1 text-xl font-bold leading-9 text-ink" lang="ja">
                <FuriganaText segments={targetSegments(lesson.titleJaFurigana)} text={target} />
              </p>
            ) : (
              <HiddenSentence name={keyName} />
            )}
            <Listen
              fallback
              label={keyName}
              locale={locale}
              rate={rate}
              text={target}
              url={key?.audioUrl}
            />
          </div>
        )}
        {showVi && key && (
          <>
            <p className="text-sm text-ink">
              <VietnameseText text={quiet(key.vietnamese.replace(/^[^:：]{1,40}[:：]\s*/u, ""))} />
            </p>
            {key.noteVi && (
              <p className="mt-1 text-sm text-muted">
                <VietnameseText text={quiet(key.noteVi)} />
              </p>
            )}
          </>
        )}
        {points.map((point) => (
          <p className="mt-2 text-sm leading-6 text-ink" key={point}>
            <VietnameseText text={quiet(localizeLessonTextVi(point))} />
          </p>
        ))}
        {situation && (
          <div className="mt-2 border-t border-border pt-2">
            <h3 className="text-sm font-bold text-ink">{labels.scenarioSection}</h3>
            <p className="leading-7 text-ink" lang="ja">
              {situation}
            </p>
          </div>
        )}
      </section>

      {content.vocabulary.length > 0 && (
        <section className={card} data-testid="lesson-vocabulary">
          <div className="flex flex-wrap items-center justify-between gap-x-2">
            <h2 className={heading}>{labels.vocabularyFocusSection}</h2>
            {content.vocabulary.some((word) => word.collocationJa || word.exampleJa) && (
              <TextSwitch label={t.usage} checked={showUsage} onChange={setShowUsage} />
            )}
          </div>
          <dl className="divide-y divide-border">
            {content.vocabulary.map((word) => (
              <div
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-1.5"
                key={`${word.japanese}-${word.reading}`}
              >
                <div>
                  <dt className="font-semibold text-ink" lang="ja">
                    {word.japanese}
                    <span className="ml-2 font-normal text-muted">{word.reading}</span>
                  </dt>
                  <dd className="text-sm text-muted">
                    <VietnameseText text={quiet(word.meaningVi)} />
                  </dd>
                </div>
                <dd>
                  <Listen
                    fallback
                    locale={locale}
                    text={word.reading || word.japanese}
                    url={word.audioUrl}
                  />
                </dd>
                {showUsage && (
                  <WordEnrichment
                    word={{
                      ...word,
                      collocationJa: quietly(word.collocationJa),
                      collocationVi: quietly(word.collocationVi),
                      exampleJa: quietly(word.exampleJa),
                      exampleVi: quietly(word.exampleVi)
                    }}
                  />
                )}
              </div>
            ))}
          </dl>
        </section>
      )}

      {content.grammar.length > 0 && (
        <section className={card} data-testid="lesson-grammar">
          <h2 className={heading}>{labels.grammarFocusSection}</h2>
          <div className="divide-y divide-border">
            {content.grammar.map((item) => (
              <div className="py-2" key={item.pattern}>
                <p className="font-semibold text-ink" lang="ja">
                  {item.pattern}
                </p>
                <p className="text-sm leading-6 text-muted">
                  <VietnameseText text={quiet(item.explanationVi)} />
                </p>
                <GrammarEnrichment
                  item={{
                    ...item,
                    structureJa: quietly(item.structureJa),
                    contrastJa: quietly(item.contrastJa),
                    contrastVi: quietly(item.contrastVi),
                    pitfallVi: quietly(item.pitfallVi)
                  }}
                  labels={labels.pilot}
                  levelCode={levelCode}
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {contentGroups(quiet)}

      {examples.length > 0 && (
        <Examples
          examples={examples}
          labels={labels}
          locale={locale}
          onRate={setRate}
          onShowText={(shown) => {
            setShowText(shown);
            onTextSwitch();
          }}
          quiet={quiet}
          rate={rate}
          showText={showText}
          showVi={showVi}
        />
      )}

      <Notes items={notes.map((note) => quiet(note))} open={review} title={labels.nuanceSection} />
      <Notes
        items={content.vietnameseLearnerPitfalls.map((pitfall) => quiet(pitfall))}
        open={review}
        title={labels.commonMistakesSection}
      />
    </>
  );
}

/** Stands for a sentence the learner hid to practise listening. */
function HiddenSentence({ name }: { name: string }) {
  return (
    <p className="flex min-h-11 flex-1 items-center text-sm text-muted first-letter:uppercase">
      {name}
    </p>
  );
}

/**
 * Example and comparison sentences. On request, the speed and hidden text for
 * practising, which also apply to the key sentence at the top of the stage.
 */
function Examples({
  examples,
  showVi,
  showText,
  onShowText,
  quiet,
  rate,
  onRate,
  labels,
  locale
}: {
  examples: Example[];
  showVi: boolean;
  showText: boolean;
  onShowText: (shown: boolean) => void;
  quiet: Quiet;
  rate: number;
  onRate: (rate: number) => void;
  labels: Labels;
  locale: string;
}) {
  const t = labels.stages;
  const [practising, setPractising] = useKept("examples:practice", false);
  return (
    <section className={card} data-testid="lesson-examples">
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2 className={heading}>{t.moreExamples}</h2>
        <button
          aria-expanded={practising}
          className="min-h-11 text-sm font-semibold text-accent after:ml-1 after:content-['▾'] aria-expanded:after:content-['▴']"
          onClick={() => setPractising(!practising)}
          type="button"
        >
          {t.practiceExamples}
        </button>
      </div>
      {practising && (
        <div className="flex flex-wrap items-center gap-x-3">
          {[0.75, 1].map((speed) => (
            <button
              aria-pressed={rate === speed}
              className="min-h-11 min-w-11 rounded-lg px-2 text-sm font-semibold tabular-nums text-muted aria-pressed:bg-accent/10 aria-pressed:text-accent"
              key={speed}
              onClick={() => onRate(speed)}
              type="button"
            >
              {speed}×
            </button>
          ))}
          <TextSwitch
            checked={showText}
            label={labels.dialoguePlayer.japaneseText}
            onChange={onShowText}
          />
        </div>
      )}
      <ul className="divide-y divide-border">
        {examples.map((example, index) => {
          const name = `${local(locale, "câu", "sentence", "例文")} ${index + 1}`;
          return (
            <li className="flex items-start gap-2 py-2" key={example.japanese}>
              <div className="flex-1">
                {showText ? (
                  <p className="leading-7 text-ink" lang="ja">
                    {example.japanese}
                  </p>
                ) : (
                  <HiddenSentence name={name} />
                )}
                {showVi && (
                  <>
                    <p className="text-sm text-ink">
                      <VietnameseText text={quiet(example.vietnamese)} />
                    </p>
                    {example.noteVi && (
                      <p className="text-sm text-muted">
                        <VietnameseText text={quiet(example.noteVi)} />
                      </p>
                    )}
                  </>
                )}
              </div>
              <Listen
                fallback
                label={name}
                locale={locale}
                rate={rate}
                text={example.japanese}
                url={example.audioUrl}
              />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Notes({ title, items, open }: { title: string; items: string[]; open: boolean }) {
  if (!items.length) return null;
  return (
    <details className="rounded-2xl border border-border bg-surface px-3" open={open}>
      <summary className="flex min-h-12 cursor-pointer items-center font-bold text-ink">
        {title}
      </summary>
      <ul className="list-disc space-y-2 pb-4 pl-5 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>
            <VietnameseText text={item} />
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Shows one card at a time; hidden cards stay mounted and keep their answers. */
function OneByOne({
  name,
  cards,
  all,
  labels
}: {
  /** Remembers which card is open. */
  name: string;
  cards: ReactNode[];
  /** Review: every card in one column. */
  all: boolean;
  labels: StageLabels;
}) {
  const [at, setAt] = useKept(`card:${name}`, 0);
  const show = (index: number) => {
    stopAudio();
    setAt(index);
  };
  return (
    <div className="space-y-2">
      {cards.map((item, index) => (
        <div hidden={!all && index !== at} key={index}>
          {item}
        </div>
      ))}
      {!all && cards.length > 1 && (
        <div className="flex items-center justify-between gap-2">
          <button
            aria-label={labels.previousItem}
            className={secondary}
            disabled={at === 0}
            onClick={() => show(at - 1)}
            type="button"
          >
            <span aria-hidden>←</span>
          </button>
          <span aria-live="polite" className="text-sm font-semibold tabular-nums text-muted">
            {at + 1}/{cards.length}
          </span>
          <button
            aria-label={labels.nextItem}
            className={secondary}
            disabled={at === cards.length - 1}
            onClick={() => show(at + 1)}
            type="button"
          >
            <span aria-hidden>→</span>
          </button>
        </div>
      )}
    </div>
  );
}
