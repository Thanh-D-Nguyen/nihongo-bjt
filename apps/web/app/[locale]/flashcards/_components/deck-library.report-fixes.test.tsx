// @vitest-environment jsdom

import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { DeckBrowser, type DeckLabels } from "./deck-browser";
import { deckDisplayDesc } from "./deck-card";
import type { DeckApiRow } from "./deck-types";
import { learnerApiFetch } from "../../../../lib/learner-api";

vi.mock("next/navigation", () => ({
  usePathname: () => "/vi/flashcards",
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams("tab=library")
}));
vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: "learner-1" })
}));
vi.mock("../../../../lib/learner-api", () => ({
  learnerApiFetch: vi.fn()
}));

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const labels = new Proxy<Record<string, string>>(
  {},
  { get: (_target, property) => String(property) }
) as unknown as DeckLabels;

function row(overrides: Partial<DeckApiRow>): DeckApiRow {
  return {
    descriptionJa: null,
    descriptionVi: null,
    id: "deck-1",
    ownerUserId: "learner-1",
    status: "active",
    titleJa: null,
    titleVi: "News 1",
    visibility: "private",
    ...overrides
  };
}

let host: HTMLDivElement | null = null;
let root: ReturnType<typeof createRoot> | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  host?.remove();
  root = null;
  host = null;
  vi.clearAllMocks();
});

describe("Deck library report fixes (WEB-465)", () => {
  it("hides internal markers used as a deck description (report #69)", () => {
    const desc = deckDisplayDesc(row({ descriptionVi: "nhk-article:livedoor:32691506" }), "vi");
    expect(desc, "internal marker nhk-article shown as description").toBeNull();
  });

  it("does not show a system deck's Vietnamese description on the Japanese page (report #78)", () => {
    const desc = deckDisplayDesc(
      row({ descriptionVi: "Bộ thẻ hệ thống", ownerUserId: null }),
      "ja"
    );
    expect(desc, "Vietnamese system description shown on ja").toBeNull();
    expect(
      deckDisplayDesc(row({ descriptionVi: "Bộ thẻ hệ thống", ownerUserId: null }), "vi")
    ).toBe("Bộ thẻ hệ thống");
    expect(deckDisplayDesc(row({ descriptionVi: "Ghi chú của tôi" }), "ja")).toBe(
      "Ghi chú của tôi"
    );
  });

  it("keeps the remove action behind a more-actions menu on each owned deck (report #68)", async () => {
    vi.mocked(learnerApiFetch).mockResolvedValue(
      new Response(JSON.stringify([row({})]), { status: 200 })
    );
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    act(() =>
      root?.render(
        <DeckBrowser
          createMode={false}
          filter="my"
          labels={labels}
          locale="vi"
          onCreateModeChange={() => undefined}
          searchQuery=""
        />
      )
    );
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    expect(host.textContent).toContain("News 1");
    expect(
      host.textContent?.includes("deleteOwnedDeck"),
      "remove button is visible without opening the more actions menu"
    ).toBe(false);
    const trigger = host.querySelector<HTMLButtonElement>('[aria-haspopup="menu"]');
    expect(trigger).not.toBeNull();
    act(() => trigger?.click());
    const item = host.querySelector<HTMLButtonElement>('[role="menuitem"]');
    expect(item?.textContent).toBe("deleteOwnedDeck");
    act(() => item?.click());
    expect(host.textContent).toContain("deleteOwnedDeckConfirmTitle");
  });
});
