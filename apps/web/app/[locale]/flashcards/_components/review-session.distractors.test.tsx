// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { ReviewSession, type ReviewSessionLabels } from "./review-session";

vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "user-1" }) }));
const { fetchApi } = vi.hoisted(() => ({ fetchApi: vi.fn() }));
vi.mock("../../../../lib/learner-api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../lib/learner-api")>()),
  learnerApiFetch: fetchApi
}));
vi.mock("../../../../lib/japanese-speech", () => ({ speakJapanese: vi.fn() }));

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const labels = new Proxy<Record<string, string>>(
  {},
  { get: (_, property) => String(property) }
) as unknown as ReviewSessionLabels;

let host: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  fetchApi.mockReset();
});

async function advanceToThirdCard(distractors: string[]): Promise<HTMLDivElement> {
  const cards = [
    {
      id: "review-0",
      cardId: "card-0",
      card: { id: "card-0", frontText: "会議", backText: "Meeting", reading: "かいぎ" },
      primaryImage: null,
      primaryAudio: null,
      state: "review"
    },
    {
      id: "review-1",
      cardId: "card-1",
      card: { id: "card-1", frontText: "資料", backText: "Document", reading: "しりょう" },
      primaryImage: null,
      primaryAudio: null,
      state: "review"
    },
    {
      id: "review-2",
      cardId: "card-2",
      card: { id: "card-2", frontText: "仕事", backText: "Work", reading: "しごと" },
      primaryImage: null,
      primaryAudio: null,
      state: "review"
    }
  ];

  fetchApi.mockImplementation(async (path: string) => ({
    ok: true,
    json: async () => (path.includes("distractors") ? { items: distractors } : cards)
  }));

  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);

  await act(async () => {
    root!.render(<ReviewSession labels={labels} locale="en" onExit={() => {}} />);
  });
  // Start session -> card 0 (flip)
  await act(async () => {
    [...host!.querySelectorAll("button")]
      .find((b) => b.textContent?.includes("startSession"))
      ?.click();
  });
  // Flip card 0 & rate good -> card 1 (type)
  await act(async () => {
    host!.querySelector<HTMLButtonElement>("button[aria-pressed]")?.click();
  });
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "3" }));
  });
  // Submit card 1 & rate good -> card 2 (match)
  await act(async () => {
    [...host!.querySelectorAll("button")]
      .find((b) => b.textContent === "typeSubmit")
      ?.click();
  });
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "3" }));
  });
  // Flush async fetchDistractors microtask
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return host;
}

describe("ReviewSession match distractors and fallback (WEB-452 item 7)", () => {
  it("dedupes distractors by normalized text and never pads missing options with em-dash", async () => {
    const container = await advanceToThirdCard([
      "work",
      "  WORK  ",
      "Schedule",
      " schedule ",
      ""
    ]);

    const optionButtons = [...container.querySelectorAll<HTMLButtonElement>(".grid button")];
    const texts = optionButtons.map((b) => b.textContent?.trim() ?? "");

    expect(texts, "match options must never include synthetic em-dash placeholders").not.toContain("—");
    expect(texts.sort(), "match options must contain only deduplicated real options").toEqual([
      "Schedule",
      "Work"
    ]);
  });

  it("falls back to non-MC flip mode when fewer than two real options exist", async () => {
    const container = await advanceToThirdCard(["  work  ", "WORK", ""]);

    const allButtonTexts = [...container.querySelectorAll("button")].map((b) => b.textContent?.trim());
    expect(allButtonTexts, "fallback card must not invent em-dash options").not.toContain("—");
    expect(
      container.querySelector('button[aria-pressed="false"]'),
      "card with < 2 real options must fall back to flip presentation"
    ).not.toBeNull();
    expect(container.textContent).toContain("tapToReveal");
    expect(container.textContent).not.toContain("matchPrompt");
  });
});
