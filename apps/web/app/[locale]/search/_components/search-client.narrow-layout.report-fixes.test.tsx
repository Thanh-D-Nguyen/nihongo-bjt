// @vitest-environment jsdom

import React from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { act } = React;
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

const mocks = vi.hoisted(() => ({
  fetch: vi.fn(),
  originalFetch: null as typeof fetch | null,
  originalMatchMedia: null as typeof window.matchMedia | null
}));

vi.mock("next/navigation", () => ({
  usePathname: () => "/vi/search",
  useRouter: () => ({ replace: vi.fn(), push: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams({ q: "会議" })
}));
vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "learner-1" }) }));
vi.mock("../../../../lib/use-recent-searches", () => ({
  useRecentSearches: () => ({ searches: [], addSearch: vi.fn() })
}));
vi.mock("../../../_components/search-advanced-inputs", () => ({ VoiceSearchButton: () => null }));
vi.mock("../../../_components/nav-icons", () => ({ IconSearch: () => null }));
vi.mock("../../../_components/search-dropdown", () => ({ SearchDropdown: () => null }));
vi.mock("../../_components/ads/ad-slot", () => ({ AdSlot: () => null }));
vi.mock("./search-detail-panel", () => ({
  SearchDetailPanel: ({ result }: { result: { id: string } | null }) => <div data-search-selected>{result?.id}</div>,
  normalizeKanjiDetailDto: () => ({ character: "" })
}));
vi.mock("./search-highlight", () => ({ HighlightMatch: ({ text }: { text: string }) => <span>{text}</span> }));

import messages from "../../../../messages/vi.json";
import { filterSearchResults, SearchClient } from "./search-client";

const row = (id: string, title: string, reading: string) => ({
  description: "meeting",
  id,
  jlptLevel: "N3",
  kind: "lexeme" as const,
  reading,
  title
});

const duplicated = [
  row("a", "会議録", "かいぎろく"),
  row("b", "会議室", "かいぎしつ"),
  row("c", "会議録", "かいぎろく"),
  row("d", "会議室", "かいぎしつ"),
  row("e", "会議", "かいぎ")
];

describe("search report #17 on a narrow screen", () => {
  beforeEach(() => {
    mocks.originalFetch = globalThis.fetch;
    mocks.originalMatchMedia = window.matchMedia;
    globalThis.fetch = mocks.fetch;
    window.matchMedia = ((query: string) => ({
      matches: query.includes("max-width"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    })) as unknown as typeof window.matchMedia;
    mocks.fetch.mockReset();
    mocks.fetch.mockImplementation(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/search?")) return { ok: true, json: async () => duplicated };
      return { ok: true, json: async () => ({}) };
    });
  });

  afterEach(() => {
    if (mocks.originalFetch) globalThis.fetch = mocks.originalFetch;
    if (mocks.originalMatchMedia) window.matchMedia = mocks.originalMatchMedia;
    document.body.innerHTML = "";
    vi.restoreAllMocks();
  });

  it("shows each word and reading once", () => {
    const visible = filterSearchResults(duplicated, "all", "");
    expect(visible.map((result) => result.title)).toEqual(["会議録", "会議室", "会議"]);
  });

  it("keeps the detail bar above the bottom navigation and leaves room under the list", async () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => {
      root.render(<SearchClient adLabels={messages.adSurface} labels={messages.search} locale="vi" />);
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    const openDetail = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === messages.search.openDetail
    );
    expect(openDetail, "the mobile detail bar must show for the selected result").toBeTruthy();
    const bar = openDetail!.closest<HTMLElement>(".fixed");
    expect(bar!.className, "the bar must sit above the 57px bottom navigation").toContain(
      "bottom-[calc(57px_+_env(safe-area-inset-bottom))]"
    );
    const list = container.querySelector(`section[aria-label="${messages.search.resultsRegionLabel}"]`);
    expect(list?.querySelectorAll("li")).toHaveLength(3);
    expect(list!.parentElement!.className, "the last results must not hide under the bar").toContain("pb-24");

    await act(async () => root.unmount());
    container.remove();
  });
});
