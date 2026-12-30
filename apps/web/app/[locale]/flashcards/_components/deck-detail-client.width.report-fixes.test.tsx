// @vitest-environment jsdom

import React from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const { act } = React;

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    React.createElement("a", { href, ...props }, children)
}));
vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "learner-1" }) }));
vi.mock("../../../../lib/learner-api", () => ({ learnerApiFetch: apiFetch }));
vi.mock("./deck-study-session", () => ({ DeckStudySession: () => <div>study</div> }));
vi.mock("./deck-composer-panel", () => ({ DeckComposerPanel: () => null }));
vi.mock("./deck-overflow-menu", () => ({ DeckOverflowMenu: () => null }));

import messages from "../../../../messages/vi.json";
import { DeckDetailClient } from "./deck-detail-client";

describe("deck detail report #82", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("uses the same content width as the deck library instead of a narrower column", async () => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    apiFetch.mockImplementation(async (path: string) => {
      if (path.startsWith("/api/flashcards/decks/")) {
        return new Response(
          JSON.stringify({
            cards: [],
            id: "deck-1",
            ownerUserId: "learner-1",
            status: "active",
            titleVi: "Bộ thẻ họp",
            visibility: "private"
          })
        );
      }
      return new Response(JSON.stringify({}), { status: 404 });
    });
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => {
      root.render(<DeckDetailClient deckId="deck-1" labels={messages.decks} locale="vi" />);
    });
    await act(async () => {
      await Promise.resolve();
    });

    const frame = container.firstElementChild as HTMLElement;
    expect(container.textContent).toContain("Bộ thẻ họp");
    expect(frame.className, "the page frame already limits the width").not.toContain("max-w-6xl");
    expect(frame.className, "the page frame already pads the sides").not.toMatch(/(^|\s)px-4(\s|$)/);
    expect(frame.className).toContain("w-full");

    await act(async () => root.unmount());
  });
});
