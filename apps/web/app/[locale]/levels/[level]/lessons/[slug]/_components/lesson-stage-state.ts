import { useCallback, useEffect, useRef, useState } from "react";

// WEB-651: where the learner is in a pilot lesson. Kept per lesson on this
// device; the server only knows whether the whole lesson is completed.

export const STAGES = ["listen", "understand", "speak", "check", "wrap"] as const;
export type Stage = (typeof STAGES)[number];

type Saved = {
  stage: Stage | null;
  done: Stage[];
  /** Finished on this device. Only used for guests; the server decides otherwise. */
  completed: boolean;
  /** Studying a finished lesson again, so reopening must not jump to the review. */
  again: boolean;
};

const storageKey = (slug: string) => `kiokoto:lesson-stage:v1:${slug}`;
const isStage = (value: unknown): value is Stage => STAGES.includes(value as Stage);

function read(slug: string): Saved {
  let raw: Partial<Record<keyof Saved, unknown>> | null = null;
  try {
    raw = JSON.parse(window.localStorage.getItem(storageKey(slug)) ?? "null");
  } catch {
    // Unreadable or blocked storage: start from the first stage.
  }
  return {
    stage: isStage(raw?.stage) ? raw.stage : null,
    done: Array.isArray(raw?.done) ? raw.done.filter(isStage) : [],
    completed: raw?.completed === true,
    again: raw?.again === true
  };
}

function write(slug: string, saved: Saved) {
  try {
    window.localStorage.setItem(storageKey(slug), JSON.stringify(saved));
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
 * The current stage of a lesson. `serverCompleted` is null for a guest.
 * Opening order: ?stage= link, review of a finished lesson, saved stage, first.
 * Must first render in the browser (the lesson is loaded there).
 */
export function useLessonStages(slug: string, stages: Stage[], serverCompleted: boolean | null) {
  const [state, setState] = useState(() => {
    const saved = read(slug);
    const linked = new URLSearchParams(window.location.search).get("stage");
    const deep = stages.find((stage) => stage === linked);
    const completed = serverCompleted ?? saved.completed;
    return {
      ...saved,
      stage: deep ?? stages.find((stage) => stage === saved.stage) ?? stages[0]!,
      review: !deep && completed && !saved.again
    };
  });

  const update = (next: typeof state, url: Stage | null) => {
    setState(next);
    write(slug, {
      stage: next.stage,
      done: next.done,
      completed: next.completed,
      again: next.again
    });
    writeUrl(url);
  };

  const { stage, done, review } = state;
  return {
    stage,
    done,
    review,
    completed: serverCompleted ?? state.completed,
    /** Moves to a stage; `finish` marks the one being left as done. */
    go: (to: Stage, finish = false) =>
      update(
        {
          ...state,
          stage: to,
          done: finish && !done.includes(stage) ? [...done, stage] : done,
          again: state.again && to !== "wrap"
        },
        to
      ),
    /** Records a finish on this device; reopening the lesson then shows the review. */
    complete: () => update({ ...state, completed: true, again: false, done: stages }, null),
    openReview: () => update({ ...state, review: true, again: false }, null),
    restart: () =>
      update({ ...state, review: false, again: true, done: [], stage: stages[0]! }, stages[0]!)
  };
}

/** Results of the checked practice questions; reports once when all are checked. */
export function useActivityResults(activities: Array<{ id: string }>, onAllChecked?: () => void) {
  const [results, setResults] = useState<Record<string, boolean>>({});
  const reported = useRef(false);
  const onChecked = useCallback((id: string, correct: boolean) => {
    setResults((previous) => ({ ...previous, [id]: correct }));
  }, []);
  useEffect(() => {
    if (activities.length === 0 || reported.current) return;
    if (activities.every((activity) => activity.id in results)) {
      reported.current = true;
      onAllChecked?.();
    }
  }, [activities, onAllChecked, results]);
  return { results, onChecked };
}
