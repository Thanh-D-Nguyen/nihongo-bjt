import {
  createContext,
  useContext,
  useEffect,
  useState,
  type Dispatch,
  type SetStateAction
} from "react";

// WEB-651: a pilot lesson removes the stages that are not on screen, so the
// target sentence is not in the page while listening. What the learner typed,
// ticked and answered is kept here for one attempt at the lesson; starting the
// lesson again provides a new, empty memory.

export type Memory = Map<string, unknown>;

const LessonMemory = createContext<Memory | null>(null);
export const LessonMemoryProvider = LessonMemory.Provider;

/** useState that survives an unmount inside a pilot lesson; plain useState elsewhere. */
export function useKept<T>(key: string, initial: T): [T, Dispatch<SetStateAction<T>>] {
  const memory = useContext(LessonMemory);
  const [value, setValue] = useState<T>(() =>
    memory?.has(key) ? (memory.get(key) as T) : initial
  );
  useEffect(() => {
    memory?.set(key, value);
  }, [key, memory, value]);
  return [value, setValue];
}
