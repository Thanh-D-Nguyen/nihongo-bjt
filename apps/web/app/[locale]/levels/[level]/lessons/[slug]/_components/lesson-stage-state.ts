import { useCallback, useEffect, useRef, useState } from "react";

// WEB-651: where the learner is in a pilot lesson. Kept per known learner and
// lesson on this device; the server only knows whether the whole lesson is completed.

export const STAGES = ["listen", "understand", "speak", "check", "wrap"] as const;
export type Stage = (typeof STAGES)[number];

type Saved = {
  stage: Stage | null;
  /** Stages that were opened. */
  seen: Stage[];
  /** Stages the learner worked through. */
  done: Stage[];
  /** A guest finished on this device. Never set for an account: the server decides. */
  completed: boolean;
  /** Studying a finished lesson again, so reopening must not jump to the review. */
  again: boolean;
};

const storageKey = (learner: string, slug: string) => `kiokoto:lesson-stage:v1:${learner}:${slug}`;
const isStage = (value: unknown): value is Stage => STAGES.includes(value as Stage);
const stageList = (value: unknown) => (Array.isArray(value) ? value.filter(isStage) : []);
const add = (list: Stage[], stage: Stage) => (list.includes(stage) ? list : [...list, stage]);

function read(key: string | null): Saved {
  let raw: Partial<Record<keyof Saved, unknown>> | null = null;
  try {
    raw = JSON.parse((key && window.localStorage.getItem(key)) || "null");
  } catch {
    // Unreadable or blocked storage: start from the first stage.
  }
  return {
    stage: isStage(raw?.stage) ? raw.stage : null,
    seen: stageList(raw?.seen),
    done: stageList(raw?.done),
    completed: raw?.completed === true,
    again: raw?.again === true
  };
}

function write(key: string | null, { stage, seen, done, completed, again }: Saved) {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify({ stage, seen, done, completed, again }));
  } catch {
    // Private browsing or a full quota must not break the lesson.
  }
}

/** Keeps ?stage= in step with the screen without adding history entries. */
function writeUrl(stage: Stage | null) {
  const url = new URL(window.location.href);
  if (stage) url.searchParams.set("stage", stage);
  else url.searchParams.delete("stage");
  window.history.replaceState(window.history.state, "", url);
}

/**
 * The current stage of a lesson. `learner` is an account id, "guest", or null
 * for an account whose id is unknown: its stage lasts for this visit only.
 * `serverCompleted` is null for a guest. Opening order: ?stage= link, review
 * of a finished lesson, saved stage, first stage.
 * Must first render in the browser (the lesson is loaded there).
 */
export function useLessonStages(
  learner: string | null,
  slug: string,
  stages: Stage[],
  serverCompleted: boolean | null
) {
  const key = learner && storageKey(learner, slug);
  const [state, setState] = useState(() => {
    const saved = read(key);
    const linked = new URLSearchParams(window.location.search).get("stage");
    const deep = stages.find((stage) => stage === linked);
    const stage = deep ?? stages.find((name) => name === saved.stage) ?? stages[0]!;
    return {
      ...saved,
      stage,
      seen: add(saved.seen, stage),
      review: !deep && (serverCompleted ?? saved.completed) && !saved.again
    };
  });
  const { stage, seen, done, again } = state;
  const completed = serverCompleted ?? state.completed;
  // Only a finished lesson has a review: it holds every answer.
  const review = state.review && completed;

  // Also saves the stage a link opened, before the learner moves.
  useEffect(() => write(key, state), [key, state]);

  // The address follows the learner's moves, not the opening, so a link stays as
  // it was. A finished lesson has no ?stage=: reloading it opens the review.
  const shown = review || (completed && !again) ? null : stage;
  const address = useRef({ shown, stage });
  useEffect(() => {
    const last = address.current;
    if (last.shown === shown && last.stage === stage) return;
    address.current = { shown, stage };
    writeUrl(shown);
  }, [shown, stage]);

  return {
    stage,
    seen,
    done,
    review,
    completed,
    go: (to: Stage) =>
      setState((now) => ({
        ...now,
        stage: to,
        seen: add(now.seen, to),
        again: now.again && to !== "wrap"
      })),
    markDone: useCallback(
      (name: Stage) => setState((now) => ({ ...now, done: add(now.done, name) })),
      []
    ),
    /** The lesson was finished; for an account, only after the server saved it. */
    complete: () =>
      setState((now) => ({
        ...now,
        completed: serverCompleted === null,
        again: false,
        done: add(now.done, "wrap")
      })),
    /** An account took its finish back. */
    reopen: () =>
      setState((now) => ({
        ...now,
        review: false,
        // The save can answer after the learner moved on: only the review has to close.
        stage: now.review ? "wrap" : now.stage,
        done: now.done.filter((name) => name !== "wrap")
      })),
    openReview: () => setState((now) => ({ ...now, review: true, again: false })),
    restart: () =>
      setState((now) => ({
        ...now,
        review: false,
        again: true,
        seen: [stages[0]!],
        done: [],
        stage: stages[0]!
      }))
  };
}

/**
 * Results of the checked practice questions; reports once when all are checked.
 * When `onAllChecked` resolves to null (not saved), checking a question again reports again.
 */
export function useActivityResults(
  activities: Array<{ id: string }>,
  onAllChecked?: () => Promise<boolean | null>
) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const reported = useRef(false);
  /** `correct` null takes the result back: the question is being tried again. */
  const onChecked = useCallback((id: string, correct: boolean | null) => {
    setResults(({ [id]: _, ...others }) =>
      correct === null ? others : { ...others, [id]: correct }
    );
  }, []);
  /** Forgets every result, for a new attempt at the lesson. */
  const reset = useCallback(() => {
    reported.current = false;
    setResults({});
  }, []);
  useEffect(() => {
    if (activities.length === 0 || reported.current) return;
    if (activities.every((activity) => activity.id in results)) {
      reported.current = true;
      void onAllChecked?.().then((saved) => {
        if (saved === null) reported.current = false;
      });
    }
  }, [activities, onAllChecked, results]);
  return { results, onChecked, reset };
}
