import { useLayoutEffect, useSyncExternalStore } from "react";

// WEB-651: whether a pilot lesson with its own bottom bar is on screen. Only
// the loaded lesson knows this (not the route), and the app frame that owns
// the header, footer and tab bar is its ancestor, so the two share this small store.

let open = 0;
const listeners = new Set<() => void>();

function change(by: number) {
  open += by;
  listeners.forEach((listener) => listener());
}

/** Hides the app header, footer and tab bar while the calling component is mounted. */
export function useClaimLessonFocus() {
  // Before paint, so the app header does not flash above the lesson.
  useLayoutEffect(() => {
    change(1);
    return () => change(-1);
  }, []);
}

export function useLessonFocus(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => open > 0,
    () => false
  );
}
