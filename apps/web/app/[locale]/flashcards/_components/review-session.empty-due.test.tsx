// @vitest-environment jsdom

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import enMessages from "../../../../messages/en.json";
import { ReviewSession } from "./review-session";

vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "user-1" }) }));
const { fetchApi } = vi.hoisted(() => ({ fetchApi: vi.fn() }));
vi.mock("../../../../lib/learner-api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../../../lib/learner-api")>()),
  learnerApiFetch: fetchApi
}));
vi.mock("../../../../lib/japanese-speech", () => ({ speakJapanese: vi.fn() }));

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

let host: HTMLDivElement | null = null;
let root: Root | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  fetchApi.mockReset();
});

describe("ReviewSession EntryScreen zero-due empty state (WEB-452 item 6)", () => {
  it("renders truthful empty state with Search link and deck exit instead of fake celebration", async () => {
    fetchApi.mockResolvedValueOnce({ ok: true, json: async () => [] });
    const onExit = vi.fn();

    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);

    await act(async () => {
      root!.render(<ReviewSession labels={enMessages.reviewSession} locale="en" onExit={onExit} />);
    });

    expect(host.textContent).toContain(enMessages.reviewSession.emptyDueTitle);
    expect(host.textContent).not.toContain(enMessages.reviewSession.noCards);
    expect(host.textContent).not.toContain(enMessages.reviewSession.startSession);
    expect(host.querySelector('a[href="/en/search"]')).not.toBeNull();

    const exitBtn = [...host.querySelectorAll("button")].find((b) =>
      b.textContent?.includes(enMessages.reviewSession.emptyDueCtaDecks)
    );
    expect(exitBtn).toBeTruthy();
    await act(async () => {
      exitBtn!.click();
    });
    expect(onExit).toHaveBeenCalledTimes(1);
  });
});
