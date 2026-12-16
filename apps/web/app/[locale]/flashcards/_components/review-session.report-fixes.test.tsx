// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { fetchApi } = vi.hoisted(() => ({ fetchApi: vi.fn() }));

vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: "user-1" })
}));

vi.mock("../../../../lib/learner-api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../lib/learner-api")>()),
  learnerApiFetch: fetchApi
}));

vi.mock("../../../../lib/offline-review-queue", () => ({
  enqueueReview: vi.fn(async () => undefined)
}));

vi.mock("../../../../lib/japanese-speech", () => ({
  speakJapanese: vi.fn()
}));

import viMessages from "../../../../messages/vi.json";
import { ReviewSession } from "./review-session";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const labels = viMessages.reviewSession as typeof viMessages.reviewSession & Record<string, string>;

type TestCard = {
  id: string;
  front: string;
  back: string;
  reading: string;
  state?: string;
  nextIntervalDays?: Record<string, number>;
};

function dueCard(c: TestCard) {
  return {
    id: c.id,
    cardId: `card-${c.id}`,
    card: { id: `card-${c.id}`, frontText: c.front, backText: c.back, reading: c.reading },
    nextIntervalDays: c.nextIntervalDays,
    primaryAudio: null,
    primaryImage: null,
    state: c.state ?? "new"
  };
}

const CARDS: TestCard[] = [
  { id: "r1", front: "納期", back: "Thời hạn giao hàng", reading: "のうき" },
  { id: "r2", front: "会議", back: "cuộc họp", reading: "かいぎ" },
  { id: "r3", front: "商店", back: "cửa hàng", reading: "しょうてん" },
  { id: "r4", front: "電話", back: "điện thoại", reading: "でんわ" },
  { id: "r5", front: "社員", back: "nhân viên", reading: "しゃいん" }
];

let root: Root | null = null;
let container: HTMLDivElement | null = null;
let posted: Array<{ path: string; body: { rating: string } }> = [];

function mockApi(cards: TestCard[]) {
  posted = [];
  fetchApi.mockImplementation(async (path: string, init?: RequestInit) => {
    if (init?.method === "POST") {
      posted.push({ path, body: JSON.parse(String(init.body)) });
      return { ok: true, json: async () => ({}) };
    }
    if (path.includes("distractors")) return { ok: true, json: async () => ({ items: [] }) };
    return { ok: true, json: async () => cards.map(dueCard) };
  });
}

async function mount(
  cards: TestCard[],
  options: { autoStart?: boolean; onExit?: () => void } = {}
) {
  mockApi(cards);
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  await act(async () => {
    root!.render(
      <ReviewSession
        autoStart={options.autoStart}
        labels={labels}
        locale="vi"
        onExit={options.onExit ?? (() => {})}
      />
    );
  });
  return container;
}

async function start(c: HTMLDivElement) {
  await act(async () => {
    buttonWithText(c, labels.startSession)?.click();
  });
}

function buttonWithText(c: HTMLElement, text: string) {
  return [...c.querySelectorAll("button")].find((b) => b.textContent?.includes(text)) ?? null;
}

async function click(el: Element | null) {
  expect(el, "expected element to click").not.toBeNull();
  await act(async () => {
    (el as HTMLElement).click();
  });
}

async function flipAndRate(c: HTMLDivElement, rating: string) {
  await click(c.querySelector(`button[aria-label="${labels.tapToReveal}"]`));
  await click(buttonWithText(c, rating));
}

async function typeAnswer(c: HTMLDivElement, value: string) {
  const input = c.querySelector<HTMLInputElement>("#rs-type-input");
  expect(input, "type mode input").not.toBeNull();
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setter.call(input, value);
    input!.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    input!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
  });
}

beforeEach(() => {
  fetchApi.mockReset();
  document.body.style.overflow = "";
  document.documentElement.style.overflow = "";
});

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  container?.remove();
  container = null;
});

describe("ReviewSession report fixes (WEB-464)", () => {
  it("counts the session as 1 / 5 with spaces (report #63)", async () => {
    const c = await mount(CARDS);
    await start(c);
    expect(c.textContent).toContain("1 / 5");
    expect(c.textContent).not.toContain(`1${labels.sessionOf}5`);
  });

  it("goes straight to the first card when opened from a start button (report #54)", async () => {
    const c = await mount(CARDS, { autoStart: true });
    expect(buttonWithText(c, labels.startSession), "no second start button").toBeNull();
    expect(c.textContent).toContain("納期");
  });

  it("shows when the card comes back under each rating button (report #56)", async () => {
    const c = await mount([
      { ...CARDS[0], state: "review", nextIntervalDays: { again: 1, hard: 3, good: 8, easy: 45 } }
    ]);
    await start(c);
    await click(c.querySelector(`button[aria-label="${labels.tapToReveal}"]`));
    expect(buttonWithText(c, labels.good)?.textContent).toContain("8 ngày");
    expect(buttonWithText(c, labels.easy)?.textContent).toContain("2 tháng");
  });

  it("undoes the last rating before it is sent (report #57)", async () => {
    const c = await mount(CARDS.slice(0, 3));
    await start(c);
    await flipAndRate(c, labels.good);
    expect(c.textContent).toContain("会議");
    expect(posted, "the rating waits while it can still be undone").toHaveLength(0);

    await click(buttonWithText(c, labels.undo));
    expect(c.textContent).toContain("納期");
    expect(c.textContent).toContain("1 / 3");

    await flipAndRate(c, labels.again);
    await act(async () => {
      root?.unmount();
      root = null;
    });
    expect(posted.map((p) => [p.path, p.body.rating])).toEqual([
      ["/api/flashcards/reviews/r1", "again"]
    ]);
  });

  it("shows a summary when leaving after rating cards (report #62)", async () => {
    const onExit = vi.fn();
    const c = await mount(CARDS.slice(0, 3), { onExit });
    await start(c);
    await flipAndRate(c, labels.good);
    await click(c.querySelector(`header button[aria-label="${labels.exitSession}"]`));
    expect(onExit).not.toHaveBeenCalled();
    expect(c.textContent).toContain(labels.summaryTitle);
    expect(posted).toHaveLength(1);
    await click(buttonWithText(c, labels.backToLibrary));
    expect(onExit).toHaveBeenCalledTimes(1);
  });

  it("stops the page behind the session from scrolling (report #64)", async () => {
    await mount(CARDS);
    expect(document.body.style.overflow).toBe("hidden");
    await act(async () => {
      root?.unmount();
      root = null;
    });
    expect(document.body.style.overflow).toBe("");
  });

  it("keeps the theme font for Japanese text only (report #65)", async () => {
    const c = await mount(CARDS);
    await start(c);
    const card = c.querySelector<HTMLElement>("[data-review-card]");
    expect(card, "review card").not.toBeNull();
    expect(card!.style.fontFamily).toBe("");
    expect(card!.style.getPropertyValue("--flashcard-ja-font")).not.toBe("");
  });

  it("hides the reading on the front of a flip card until asked (report #61)", async () => {
    const c = await mount(CARDS);
    await start(c);
    expect(c.textContent).not.toContain("のうき");
    await click(buttonWithText(c, labels.showReading));
    expect(c.textContent).toContain("のうき");
  });

  it("explains type mode, keeps Enter away from the rating buttons, and switches the hint (reports #58, #60, #67)", async () => {
    const c = await mount(CARDS);
    await start(c);
    expect(c.textContent).toContain(labels.keyboardHint);
    await flipAndRate(c, labels.good);

    const prompt = c.querySelector("[data-type-prompt]");
    expect(prompt?.textContent).toBe(labels.typePrompt);
    expect(prompt?.className).not.toContain("sr-only");
    expect(c.textContent).toContain(labels.keyboardHintType);
    expect(c.textContent).not.toContain(labels.keyboardHint);

    await typeAnswer(c, "sai");
    const active = document.activeElement as HTMLElement | null;
    expect(active?.hasAttribute("data-review-result"), "focus moves to the result").toBe(true);
    await act(async () => {
      active!.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
    expect(c.textContent).toContain("会議");
  });

  it("resets the streak after a wrong typed answer (report #66)", async () => {
    const c = await mount(CARDS);
    await start(c);
    await flipAndRate(c, labels.good); // 1
    await typeAnswer(c, "cuộc họp");
    await click(buttonWithText(c, labels.good)); // 2
    await flipAndRate(c, labels.good); // 3
    expect(c.textContent).toContain("x3");
    await typeAnswer(c, "sai");
    await click(buttonWithText(c, labels.hard));
    expect(c.textContent).toContain("社員");
    expect(c.textContent).not.toContain("x3");
  });
});
