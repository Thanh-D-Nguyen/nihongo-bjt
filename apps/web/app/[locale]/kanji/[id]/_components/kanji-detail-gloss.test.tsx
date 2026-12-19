// @vitest-environment jsdom

import { act, createElement, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const { fetchMock, actionProps } = vi.hoisted(() => ({
  actionProps: [] as Array<Record<string, unknown>>,
  fetchMock: vi.fn()
}));

vi.mock("../../../../../lib/learner-api", () => ({
  learnerApiFetchOptional: (...args: unknown[]) => fetchMock(...args)
}));
vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) => createElement("a", { href }, children)
}));
vi.mock("../../../_components/content-actions", () => ({
  ContentActions: (props: Record<string, unknown>) => {
    actionProps.push(props);
    return createElement("div");
  }
}));

import { normalizeKanjiDetailDto } from "../../../search/_components/kanji-detail-dto";
import { KanjiDetailClient } from "./kanji-detail-client";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const labels = {
  back: "Back",
  components: "Components",
  error: "Could not load kanji",
  examples: "Examples",
  frequency: "Frequency",
  kunyomi: "Kunyomi",
  loading: "Loading",
  notFound: "Not found",
  onyomi: "Onyomi",
  strokeCount: "Stroke count",
  title: "Kanji"
};

let root: ReturnType<typeof createRoot> | null = null;
let host: HTMLDivElement | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  fetchMock.mockReset();
  actionProps.length = 0;
});

// Report #59: 殿 showed only its Hán Việt reading.
describe("Kanji Vietnamese meaning (report #59)", () => {
  it("shows the meaning under the Hán Việt reading and saves both on the flashcard", async () => {
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          id: "kanji-den",
          character: "殿",
          meaningVi: "ĐIỆN, ĐIẾN",
          glossVi: "cung điện; ngài (hậu tố kính ngữ -dono)",
          onyomi: "デン テン",
          kunyomi: "との -どの",
          strokeCount: 13,
          level: 2,
          frequency: 1199,
          examples: []
        }),
        { status: 200 }
      )
    );
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
    await act(async () => {
      root?.render(createElement(KanjiDetailClient, { actionLabels: {} as never, id: "kanji-den", labels, locale: "vi" }));
    });

    expect(host.textContent).toContain("ĐIỆN, ĐIẾN");
    expect(host.textContent).toContain("cung điện; ngài (hậu tố kính ngữ -dono)");
    expect(actionProps.at(-1)?.backText).toBe("ĐIỆN, ĐIẾN; cung điện; ngài (hậu tố kính ngữ -dono)");
  });

  it("keeps glossVi when normalizing the search detail payload", () => {
    const dto = normalizeKanjiDetailDto({ id: "k", character: "殿", meaningVi: "ĐIỆN, ĐIẾN", gloss_vi: "cung điện" });
    expect(dto.glossVi).toBe("cung điện");
    expect(normalizeKanjiDetailDto({ id: "k", character: "日", glossVi: "ngày" }).glossVi).toBe("ngày");
    expect(normalizeKanjiDetailDto(null).glossVi).toBeNull();
  });
});
