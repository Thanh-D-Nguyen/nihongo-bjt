// @vitest-environment jsdom

import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DeckStudySession, type DeckStudySessionLabels } from "./deck-study-session";

const { recordProgress } = vi.hoisted(() => ({ recordProgress: vi.fn() }));
vi.mock("../../../_hooks/use-study-progress", () => ({ recordStudyProgress: recordProgress }));
vi.mock("../../../_components/battle-bot-avatar", () => ({ BattleBotAvatar: () => null }));

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const labels = new Proxy<Record<string, string>>(
  {},
  { get: (_target, property) => String(property) }
) as DeckStudySessionLabels;

const CARDS = [
  { id: "a", frontText: "会議", backText: "cuộc họp", reading: "かいぎ" },
  { id: "b", frontText: "商店", backText: "cửa hàng", reading: "しょうてん" },
  { id: "c", frontText: "電話", backText: "điện thoại", reading: "でんわ" },
  { id: "d", frontText: "社員", backText: "nhân viên", reading: "しゃいん" }
];

let host: HTMLDivElement | null = null;
let root: Root | null = null;

function render(cards: Parameters<typeof DeckStudySession>[0]["cards"]) {
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  act(() => root!.render(<DeckStudySession cards={cards} labels={labels} />));
  return host;
}

function button(h: HTMLElement, text: string) {
  return [...h.querySelectorAll("button")].find((b) => b.textContent?.includes(text)) ?? null;
}

function press(el: Element | null) {
  expect(el, "button to press").not.toBeNull();
  act(() => (el as HTMLButtonElement).click());
}

beforeEach(() => {
  window.localStorage.clear();
  vi.useFakeTimers();
});

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  vi.useRealTimers();
});

function studyText(h: HTMLElement) {
  return h.querySelector('[data-testid="deck-study-workspace"]')?.textContent ?? "";
}

describe("DeckStudySession report fixes (WEB-465)", () => {
  it("keeps the same card when switching to quiz mode (report #71)", () => {
    const h = render(CARDS);
    press(button(h, "deckStudyNext"));
    act(() => vi.advanceTimersByTime(400));
    expect(studyText(h)).toContain("商店");
    press(button(h, "deckStudyModeQuiz"));
    expect(studyText(h)).toContain("商店");
    expect(studyText(h)).not.toContain("会議");
  });

  it("keeps previous and next buttons in quiz mode after answering (report #72)", () => {
    const h = render(CARDS);
    press(button(h, "deckStudyModeQuiz"));
    const answer = [...h.querySelectorAll("button")].find((b) =>
      CARDS.some((c) => b.textContent?.endsWith(c.backText))
    );
    press(answer ?? null);
    expect(button(h, "deckStudyNext"), "next button in quiz mode").not.toBeNull();
    expect(button(h, "deckStudyPrev"), "previous button in quiz mode").not.toBeNull();
  });

  it("shows the reading and an example on the back (report #73)", () => {
    const h = render([
      {
        ...CARDS[0],
        examples: [
          {
            id: "ex1",
            japaneseText: "明日の会議は十時からです。",
            reading: null,
            sourceKind: "lexeme",
            translationVi: "Cuộc họp ngày mai bắt đầu lúc 10 giờ."
          }
        ]
      }
    ]);
    const back = h.querySelectorAll<HTMLElement>(
      ".fc-card-shell .flashcard-theme-surface[aria-hidden]"
    )[1];
    expect(back?.textContent).toContain("かいぎ");
    expect(back?.textContent).toContain("明日の会議は十時からです。");
  });

  it("separates the example count from its heading (report #79)", () => {
    const h = render(CARDS);
    expect(h.textContent).toContain("exampleHeading 0");
  });

  it("does not show a locked image button as switched on (report #81)", () => {
    const h = render(CARDS);
    const toggle = h.querySelector<HTMLButtonElement>('button[aria-label="deckStudyShowImages"]');
    expect(toggle, "image toggle offers to show images when the deck has none").not.toBeNull();
    expect(toggle?.disabled).toBe(true);
    expect(toggle?.getAttribute("aria-pressed")).toBe("false");
  });
});
