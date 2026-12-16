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
  { get: (_, property) => `[${String(property)}]` }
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

/** Renders a session whose second card is shown in type mode, types `typed`, submits, and returns the grade line. */
async function gradeOf(backText: string, typed: string, reading: string | null = null): Promise<string> {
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
      card: { id: "card-1", frontText: "殿", backText, reading },
      primaryImage: null,
      primaryAudio: null,
      state: "review"
    }
  ];
  fetchApi.mockImplementation(async (path: string) => ({
    ok: true,
    json: async () => (path.includes("distractors") ? { items: [] } : cards)
  }));

  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => {
    root!.render(<ReviewSession labels={labels} locale="vi" onExit={() => {}} />);
  });
  await act(async () => {
    [...host!.querySelectorAll("button")].find((b) => b.textContent?.includes("[startSession]"))?.click();
  });
  // Card 0 is flip mode: reveal and rate good to reach card 1 (type mode).
  await act(async () => {
    host!.querySelector<HTMLButtonElement>("button[aria-pressed]")?.click();
  });
  await act(async () => {
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "3" }));
  });

  const input = host!.querySelector<HTMLInputElement>("#rs-type-input");
  expect(input, "card 1 must be shown in type mode").not.toBeNull();
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    setter.call(input, typed);
    input!.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await act(async () => {
    [...host!.querySelectorAll("button")].find((b) => b.textContent === "[typeSubmit]")?.click();
  });
  const text = host!.textContent ?? "";
  if (text.includes("[incorrect]")) return "incorrect";
  if (text.includes("[almost]")) return "almost";
  if (text.includes("[correct]")) return "correct";
  return "none";
}

describe("ReviewSession typed answers (report #53)", () => {
  it("accepts any one meaning from a comma-separated, upper-case answer list", async () => {
    expect(await gradeOf("ĐIỆN, ĐIẾN", "điện")).toBe("correct");
  });

  it("accepts a meaning from lists separated by 、 ; or /", async () => {
    expect(await gradeOf("nhà; gia đình", "gia đình")).toBe("correct");
  });

  it("treats decomposed Vietnamese input (as typed on macOS) like the composed answer", async () => {
    expect(await gradeOf("điện", "điện".normalize("NFD"))).toBe("correct");
  });

  it("still marks a different meaning wrong", async () => {
    expect(await gradeOf("ĐIỆN, ĐIẾN", "nhà")).toBe("incorrect");
  });
});
