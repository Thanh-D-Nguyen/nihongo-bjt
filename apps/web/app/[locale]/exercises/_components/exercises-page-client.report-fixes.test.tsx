// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import vi_ from "../../../../messages/vi.json";
import { ExercisesPageClient, type ExercisesLabels } from "./exercises-page-client";

const { api } = vi.hoisted(() => ({ api: vi.fn() }));
vi.mock("../../../../lib/learner-api", () => ({ learnerApiFetch: api }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
const labels = vi_.exercises as unknown as ExercisesLabels;
let host: HTMLDivElement;
let root: ReturnType<typeof createRoot>;
afterEach(() => {
  act(() => root?.unmount());
  host?.remove();
  vi.clearAllMocks();
  vi.restoreAllMocks();
});

function mockApi(isCorrect = false) {
  api.mockImplementation(async (url: string) => ({
    ok: true,
    json: async () => {
      if (url.includes("study-feed")) return { items: [] };
      if (url.includes("daily-progress")) return { completed: 0, goal: 10, progress: 0, isComplete: false };
      if (url.endsWith("/generate")) {
        return [
          { id: "q1", exerciseType: "meaning_match", prompt: { text: "仕事" }, choices: [{ key: "A", text: "công việc" }, { key: "B", text: "trường học" }] },
          { id: "q2", exerciseType: "meaning_match", prompt: { text: "会社" }, choices: [{ key: "A", text: "công ty" }, { key: "B", text: "nhà ga" }] }
        ];
      }
      if (url.endsWith("/answer")) return { isCorrect, correctAnswer: { key: "A" }, explanation: null };
      if (url.endsWith("/sessions")) return { id: "session", totalQuestions: 2, correctCount: 0, score: 0 };
      return [];
    }
  }));
}

async function renderPage() {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => root.render(<ExercisesPageClient labels={labels} locale="vi" />));
}

function button(text: string) {
  return [...host.querySelectorAll("button")].find((item) => item.textContent?.trim() === text);
}

async function startPractice() {
  const generate = [...host.querySelectorAll("button")].find((item) => item.textContent?.includes(labels.generate));
  await act(async () => generate?.click());
}

describe("Exercises page report fixes", () => {
  it("#111 #117 drops the keigo chip and names the type picker plainly", async () => {
    mockApi();
    await renderPage();
    expect(button("Kính ngữ")).toBeUndefined();
    expect(host.querySelector("h2")?.textContent).toBeDefined();
    expect([...host.querySelectorAll("h2")].map((h) => h.textContent)).toContain("Chọn dạng bài");
  });

  it("#112 says the daily goal counts questions done today", async () => {
    mockApi();
    await renderPage();
    expect(host.textContent).toContain("0/10 câu hôm nay");
  });

  it("#113 shows the question counter once", async () => {
    mockApi();
    await renderPage();
    await startPractice();
    expect(host.textContent).toContain("Câu 1 / 2");
    expect(host.textContent?.match(/1\s*\/\s*2/g)).toHaveLength(1);
  });

  it("#116 answers a wrong pick gently and offers to hear the word", async () => {
    mockApi(false);
    const speak = vi.fn();
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speak, cancel: vi.fn(), getVoices: () => [] } });
    (globalThis as { SpeechSynthesisUtterance?: unknown }).SpeechSynthesisUtterance = class {
      lang = "";
      constructor(public text: string) {}
    };
    await renderPage();
    await startPractice();
    await act(async () => host.querySelectorAll<HTMLButtonElement>(".exercise-answer-btn")[1]?.click());
    await act(async () => button(labels.submitAnswer)?.click());
    expect(host.textContent).not.toContain("Sai rồi!");
    const listen = [...host.querySelectorAll("button")].find((item) => item.textContent?.includes("🔊"));
    expect(listen).toBeDefined();
    await act(async () => listen?.click());
    expect(speak).toHaveBeenCalledWith(expect.objectContaining({ text: "仕事", lang: "ja-JP" }));
  });

  it("#110 asks before leaving a practice in progress", async () => {
    mockApi();
    await renderPage();
    await startPractice();
    const unload = new Event("beforeunload", { cancelable: true });
    window.dispatchEvent(unload);
    expect(unload.defaultPrevented).toBe(true);

    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const link = document.createElement("a");
    link.href = "/vi/levels";
    document.body.append(link);
    const click = new MouseEvent("click", { bubbles: true, cancelable: true });
    link.dispatchEvent(click);
    link.remove();
    expect(confirm).toHaveBeenCalled();
    expect(click.defaultPrevented).toBe(true);
  });
});
