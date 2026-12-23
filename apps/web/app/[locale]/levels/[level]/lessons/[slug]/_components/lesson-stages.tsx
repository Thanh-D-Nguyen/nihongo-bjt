"use client";

import { Sheet } from "@nihongo-bjt/ui";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FuriganaText } from "../../../../../../../components/furigana-text";
import { Listen, claimPlayback, releasePlayback } from "../../../../../_components/study-media";
import {
  localizeLessonTextVi,
  mentions,
  scenarioJa,
  scenarioVi,
  splitKnowledge,
  splitTitle,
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
import { GrammarEnrichment, ProductionTasks, WordEnrichment } from "./lesson-pilot";
import { Production, Recall } from "./lesson-practice";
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
  goal: string;
  /** "{count}" is a number in both. */
  words: string;
  grammarPoints: string;
  speakAlong: string;
  moreExamples: string;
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

const card = "rounded-2xl border border-border bg-surface p-4";
const heading = "text-base font-bold text-ink";
const secondary =
  "min-h-11 rounded-xl border border-border bg-surface px-4 text-sm font-semibold text-ink disabled:opacity-40";
const primary = "min-h-11 rounded-xl bg-action px-5 text-sm font-bold text-white";
// Japanese body text is at least 18 px in every stage panel.
const panel = "scroll-mt-20 space-y-3 outline-none [&_[lang=ja]]:text-lg";

/** Ends whatever clip or speech is playing on the page. */
function stopAudio() {
  const nothing = () => {};
  claimPlayback(nothing);
  releasePlayback(nothing);
}

/**
 * A pilot lesson (WEB-651 layout C): Listen, Understand, Speak, Check and
 * Wrap-up, one at a time. Visited stages stay mounted and hidden, so answers
 * and drafts survive moving around. A finished lesson opens as one scrolling
 * review with everything shown.
 */
export function LessonStages({
  lesson,
  levelCode,
  levelHref,
  labels,
  locale,
  contentGroups,
  progress,
  onAllActivitiesChecked,
  renderActivity
}: {
  lesson: LessonData;
  levelCode: string;
  levelHref: string;
  labels: Labels;
  locale: string;
  /** Extra words, kanji and grammar linked to the lesson. */
  contentGroups: ReactNode[];
  progress: {
    canSave: boolean;
    completed: boolean;
    saving: boolean;
    failed: boolean;
    toggle: () => Promise<void>;
  };
  onAllActivitiesChecked: () => void;
  renderActivity: (
    activity: LessonActivity,
    index: number,
    onChecked: (id: string, correct: boolean) => void
  ) => ReactNode;
}) {
  const t = labels.stages;
  const content = lesson.lessonContent;
  const { topic, target } = splitTitle(lesson.titleJa);
  const knowledge = splitKnowledge(content.knowledgePoints, target);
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
    lesson.slug,
    stages,
    progress.canSave ? progress.completed : null
  );
  const { stage, review } = position;
  const { results, onChecked } = useActivityResults(content.activities, onAllActivitiesChecked);
  const [visited, setVisited] = useState<Stage[]>([stage]);
  const [contentsOpen, setContentsOpen] = useState(false);
  const panels = useRef<HTMLDivElement>(null);
  useClaimLessonFocus();

  const shown = (name: Stage) => review || stage === name;
  const mounted = (name: Stage) => review || visited.includes(name) || stage === name;
  const at = stages.indexOf(stage);

  // After a move, start at the top of the new stage, for the eye and for a screen reader.
  const moved = useRef(false);
  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    window.scrollTo(0, 0);
    panels.current
      ?.querySelector<HTMLElement>(`[data-stage="${review ? "listen" : stage}"]`)
      ?.focus({ preventScroll: true });
  }, [review, stage]);

  const move = (action: () => void) => {
    stopAudio();
    moved.current = true;
    action();
  };
  const go = (to: Stage, finish = false) => {
    setContentsOpen(false);
    if (review) {
      panels.current?.querySelector(`[data-stage="${to}"]`)?.scrollIntoView();
      return;
    }
    setVisited((previous) => (previous.includes(to) ? previous : [...previous, to]));
    move(() => position.go(to, finish));
  };
  const openReview = () => move(position.openReview);
  const restart = () => {
    setVisited([stages[0]!]);
    move(position.restart);
  };

  const contents = (
    <StageContents
      about={knowledge.about}
      active={review ? null : stage}
      done={position.done}
      labels={labels}
      lesson={lesson}
      onSelect={go}
      stages={stages}
    />
  );
  const stagePanel = (name: Stage, children: ReactNode) =>
    mounted(name) && (
      <section
        aria-label={t[name]}
        className={panel}
        data-stage={name}
        hidden={!shown(name)}
        tabIndex={-1}
      >
        {review && <h2 className="pt-4 text-xl font-black text-ink">{t[name]}</h2>}
        {children}
      </section>
    );
  const oneByOne = (cards: ReactNode[]) => <OneByOne all={review} cards={cards} labels={t} />;

  return (
    <div className="mx-auto max-w-5xl pb-24 lg:grid lg:grid-cols-[14rem_minmax(0,48rem)] lg:gap-8">
      <aside className="hidden lg:block">
        <div className="sticky top-20">{contents}</div>
      </aside>
      <div className="min-w-0">
        <header className="mb-3">
          <div className="flex items-center justify-between gap-2 text-sm">
            <p className="font-bold text-ink" data-testid="lesson-stage-progress">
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

        <div className="space-y-3" ref={panels}>
          {stagePanel("listen", <ListenIntro labels={labels} lesson={lesson} target={target} />)}

          {/* The only dialogue player: Listen hears it, Speak practises with it. */}
          <section className="space-y-2" hidden={!shown("listen") && !shown("speak")}>
            <h2 className={heading}>
              {stage === "speak" && !review ? t.speakAlong : labels.dialoguePlayer.dialogueSection}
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
              <Understand
                // Review starts with everything shown.
                key={review ? "review" : "stages"}
                contentGroups={contentGroups}
                labels={labels}
                lesson={lesson}
                levelCode={levelCode}
                locale={locale}
                points={knowledge.study}
                review={review}
                target={target}
              />
            )}

          {stagePanel(
            "speak",
            <>
              <Recall layout={oneByOne} locale={locale} words={content.vocabulary} />
              <ProductionTasks
                labels={labels.pilot}
                layout={oneByOne}
                levelCode={levelCode}
                tasks={content.productionTasks ?? []}
              />
              {content.grammar.length > 0 && (
                <section className={card}>
                  <h2 className={heading}>{t.writeSentences}</h2>
                  {oneByOne(
                    content.grammar.map((item) => (
                      // The lesson examples are one stage back, so none are repeated here.
                      <Production
                        examples={[]}
                        key={item.pattern}
                        locale={locale}
                        pattern={item.pattern}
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
              oneByOne(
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
                  <p className="mt-1 !text-2xl font-bold leading-loose text-ink" lang="ja">
                    <FuriganaText segments={targetSegments(lesson.titleJaFurigana)} text={target} />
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
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {content.activities.length > 0 && (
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
                  onClick={() => {
                    if (!position.completed) position.complete();
                    if (progress.canSave) void progress.toggle();
                  }}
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
            type="button"
          >
            {t.contents}
          </button>
          {review ? (
            <button className={primary} onClick={restart} type="button">
              {t.restart}
            </button>
          ) : stage === "wrap" ? (
            <button className={primary} onClick={openReview} type="button">
              {t.reviewAll}
            </button>
          ) : (
            <button className={primary} onClick={() => go(stages[at + 1]!, true)} type="button">
              {t.next}
            </button>
          )}
        </div>
      </div>

      <Sheet
        aria-label={t.contents}
        aria-modal="true"
        className="border-border bg-surface p-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
        onClick={() => setContentsOpen(false)}
        onKeyDown={(event) => event.key === "Escape" && setContentsOpen(false)}
        open={contentsOpen}
        role="dialog"
      >
        <div onClick={(event) => event.stopPropagation()}>
          <button
            autoFocus
            className="ml-auto flex min-h-11 items-center px-2 text-sm font-semibold text-accent"
            onClick={() => setContentsOpen(false)}
            type="button"
          >
            {labels.close}
          </button>
          {contents}
        </div>
      </Sheet>
    </div>
  );
}

function StageContents({
  stages,
  active,
  done,
  about,
  lesson,
  labels,
  onSelect
}: {
  stages: Stage[];
  active: Stage | null;
  done: Stage[];
  about: string[];
  lesson: LessonData;
  labels: Labels;
  onSelect: (stage: Stage) => void;
}) {
  const t = labels.stages;
  return (
    <nav aria-label={t.contents}>
      <ol className="space-y-1">
        {stages.map((name, index) => (
          <li key={name}>
            <button
              aria-current={active === name ? "step" : undefined}
              className="flex min-h-11 w-full items-center gap-2 rounded-xl px-3 text-left text-sm font-semibold text-ink hover:bg-accent/10 aria-[current=step]:bg-accent-soft"
              data-done={done.includes(name)}
              onClick={() => onSelect(name)}
              type="button"
            >
              <span className="tabular-nums text-muted">{index + 1}</span>
              {t[name]}
              {done.includes(name) && (
                <span className="ml-auto text-xs font-semibold text-success">✓ {t.done}</span>
              )}
            </button>
          </li>
        ))}
      </ol>
      <details className="mt-3 border-t border-border pt-1 text-sm text-muted">
        <summary className="flex min-h-11 cursor-pointer items-center px-3 font-semibold">
          {t.about}
        </summary>
        <ul className="space-y-2 px-3 pb-2 leading-6">
          <li>{`${labels.pageTitle} ${lesson.sortOrder} · ${labels.weekLabel} ${lesson.weekNumber}`}</li>
          {about.map((line) => (
            <li key={line}>{localizeLessonTextVi(line)}</li>
          ))}
        </ul>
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
        {situation && !mentions(situation, target) && <p>{situation}</p>}
        {goal && (
          <p className="text-muted">
            <span className="font-semibold text-ink">{t.goal}: </span>
            {localizeLessonTextVi(goal)}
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
  levelCode,
  review,
  labels,
  locale
}: {
  lesson: LessonData;
  target: string;
  /** Knowledge points that are neither metadata nor the target sentence. */
  points: string[];
  contentGroups: ReactNode[];
  levelCode: string;
  review: boolean;
  labels: Labels;
  locale: string;
}) {
  const t = labels.stages;
  const content = lesson.lessonContent;
  const [showVi, setShowVi] = useState(() => showsVietnameseByDefault(levelCode));
  const [showUsage, setShowUsage] = useState(review);
  // The first example that is exactly the target sentence becomes the key
  // sentence, so the stage shows it once, with its clip and note.
  const key = content.examples.find(
    (example) => target !== "" && splitSpeaker(example.japanese).script === target
  );
  const examples = content.examples.filter((example) => example !== key);
  const notes = content.nuanceNotesVi.filter(
    (note) => !content.examples.some((example) => example.noteVi === note)
  );
  const situation = scenarioJa(content.workplaceScenario.contextJa);
  return (
    <>
      <section className={card}>
        <div className="flex flex-wrap items-center justify-between gap-x-2">
          <h2 className={heading}>{labels.knowledgeSection}</h2>
          <TextSwitch label={labels.pilot.vietnamese} checked={showVi} onChange={setShowVi} />
        </div>
        {target && (
          <div className="flex items-start gap-2">
            <p className="flex-1 !text-xl font-bold leading-loose text-ink" lang="ja">
              <FuriganaText segments={targetSegments(lesson.titleJaFurigana)} text={target} />
            </p>
            <Listen fallback locale={locale} text={target} url={key?.audioUrl} />
          </div>
        )}
        {showVi && key && (
          <>
            <p className="text-sm text-ink">
              {key.vietnamese.replace(/^[^:：]{1,40}[:：]\s*/u, "")}
            </p>
            {key.noteVi && <p className="mt-1 text-sm text-muted">{key.noteVi}</p>}
          </>
        )}
        {points.map((point) => (
          <p className="mt-2 text-sm leading-6 text-ink" key={point}>
            {localizeLessonTextVi(point)}
          </p>
        ))}
        {situation && (
          <div className="mt-3 border-t border-border pt-3">
            <h3 className="text-sm font-bold text-ink">{labels.scenarioSection}</h3>
            <p className="leading-8 text-ink" lang="ja">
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
                className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1 py-2"
                key={`${word.japanese}-${word.reading}`}
              >
                <div>
                  <dt className="font-semibold text-ink" lang="ja">
                    {word.japanese}
                    <span className="ml-2 text-sm font-normal text-muted">{word.reading}</span>
                  </dt>
                  <dd className="text-sm text-muted">{word.meaningVi}</dd>
                </div>
                <dd>
                  <Listen
                    fallback
                    locale={locale}
                    text={word.reading || word.japanese}
                    url={word.audioUrl}
                  />
                </dd>
                {showUsage && <WordEnrichment word={word} />}
              </div>
            ))}
          </dl>
        </section>
      )}

      {content.grammar.length > 0 && (
        <section className={card} data-testid="lesson-grammar">
          <h2 className={heading}>{labels.grammarFocusSection}</h2>
          <div className="mt-2 space-y-3">
            {content.grammar.map((item) => (
              <div className="rounded-xl bg-paper p-3" key={item.pattern}>
                <p className="font-semibold text-ink" lang="ja">
                  {item.pattern}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">{item.explanationVi}</p>
                <GrammarEnrichment item={item} labels={labels.pilot} levelCode={levelCode} />
              </div>
            ))}
          </div>
        </section>
      )}

      {contentGroups}

      {examples.length > 0 && (
        <section className={card}>
          <h2 className={heading}>{t.moreExamples}</h2>
          <ul className="divide-y divide-border">
            {examples.map((example) => (
              <li className="flex items-start gap-2 py-2" key={example.japanese}>
                <div className="flex-1">
                  <p className="leading-8 text-ink" lang="ja">
                    {example.japanese}
                  </p>
                  {showVi && (
                    <>
                      <p className="text-sm text-ink">{example.vietnamese}</p>
                      {example.noteVi && <p className="text-sm text-muted">{example.noteVi}</p>}
                    </>
                  )}
                </div>
                <Listen fallback locale={locale} text={example.japanese} url={example.audioUrl} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <Notes items={notes} open={review} title={labels.nuanceSection} />
      <Notes
        items={content.vietnameseLearnerPitfalls}
        open={review}
        title={labels.commonMistakesSection}
      />
    </>
  );
}

function Notes({ title, items, open }: { title: string; items: string[]; open: boolean }) {
  if (!items.length) return null;
  return (
    <details className="rounded-2xl border border-border bg-surface px-4" open={open}>
      <summary className="flex min-h-12 cursor-pointer items-center font-bold text-ink">
        {title}
      </summary>
      <ul className="list-disc space-y-2 pb-4 pl-5 text-sm leading-6 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </details>
  );
}

/** Shows one card at a time; hidden cards stay mounted and keep their answers. */
function OneByOne({
  cards,
  all,
  labels
}: {
  cards: ReactNode[];
  /** Review: every card in one column. */
  all: boolean;
  labels: StageLabels;
}) {
  const [at, setAt] = useState(0);
  const show = (index: number) => {
    stopAudio();
    setAt(index);
  };
  return (
    <div className="space-y-3">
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
