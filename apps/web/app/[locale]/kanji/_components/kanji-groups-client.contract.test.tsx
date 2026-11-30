// @vitest-environment jsdom

import { act, createElement, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const { fetchMock } = vi.hoisted(() => ({ fetchMock: vi.fn() }));

vi.mock("../../../../lib/learner-api", () => ({
  learnerApiFetchOptional: (...args: unknown[]) => fetchMock(...args)
}));
vi.mock("next/link", () => ({
  default: ({ children, href }: { children: ReactNode; href: string }) =>
    createElement("a", { href }, children)
}));

import { KanjiGroupsClient, type KanjiGroupLabels } from "./kanji-groups-client";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const labels: KanjiGroupLabels = {
  title: "Kanji theo chủ đề",
  subtitle: "Mỗi ngày một nhóm — học nhẹ nhàng, dễ nhớ.",
  day: "Ngày",
  characters: "chữ",
  learnGroup: "Học nhóm này",
  kana: "Kana",
  romaji: "Romaji",
  illustrationPending: "Minh hoạ đang cập nhật",
  progress: "{done}/{total} chữ đã học",
  loading: "Đang tải...",
  error: "Không thể tải dữ liệu.",
  empty: "Chưa có nhóm kanji nào."
};

const groupsFixture = [
  {
    id: "group-1",
    slug: "dong-vat",
    titleVi: "Động vật",
    titleJa: "動物",
    dayIndex: 2,
    members: [
      {
        id: "kanji-neko",
        character: "猫",
        position: 1,
        cardReading: "ねこ",
        glossVi: "mèo",
        meaningVi: "MIÊU",
        onyomi: "ビョウ",
        kunyomi: "ねこ",
        illustrationAssetId: null,
        level: 3,
        radical: "犭"
      }
    ]
  }
];

const illustratedFixture = [
  {
    id: "group-2",
    slug: "an-uong",
    titleVi: "Ăn uống",
    titleJa: "食べ物・飲み物",
    dayIndex: 1,
    members: [
      {
        id: "kanji-tamago",
        character: "卵",
        position: 6,
        cardReading: "たまご",
        glossVi: "trứng",
        meaningVi: "NOÃN",
        onyomi: "ラン",
        kunyomi: "たまご",
        illustrationAssetId: "test/fluent-emoji-3d/egg",
        illustrationUrl: "https://example.test/egg_3d.png",
        level: 5,
        radical: "卩"
      }
    ]
  }
];

let root: ReturnType<typeof createRoot> | null = null;
let host: HTMLDivElement | null = null;

afterEach(() => {
  if (root) act(() => root?.unmount());
  root = null;
  host?.remove();
  host = null;
  fetchMock.mockReset();
  window.localStorage.clear();
});

async function renderClient(fixture: unknown = groupsFixture) {
  fetchMock.mockResolvedValue(new Response(JSON.stringify(fixture), { status: 200 }));
  host = document.createElement("div");
  document.body.append(host);
  root = createRoot(host);
  await act(async () => {
    root?.render(createElement(KanjiGroupsClient, { labels, locale: "vi" }));
  });
}

describe("KanjiGroupsClient API contract", () => {
  it("renders group sections and illustrated cards from /api/content/kanji/groups", async () => {
    await renderClient();

    expect(fetchMock).toHaveBeenCalledWith("/api/content/kanji/groups");
    // Group header anatomy: day badge, title, member count.
    expect(host?.textContent).toContain("Ngày 2");
    expect(host?.textContent).toContain("Động vật");
    expect(host?.textContent).toContain("1 chữ");
    // Card anatomy (SPEC 2.1): kana reading on top, gloss primary,
    // Han-Viet secondary, radical placeholder with honest caption.
    expect(host?.textContent).toContain("ねこ");
    expect(host?.textContent).toContain("猫");
    expect(host?.textContent).toContain("mèo");
    expect(host?.textContent).toContain("MIÊU");
    expect(host?.textContent).toContain("犭");
    expect(host?.textContent).toContain("Minh hoạ đang cập nhật");
    // Card links into the existing kanji detail page.
    const link = host?.querySelector('a[href="/vi/kanji/kanji-neko"]');
    expect(link).not.toBeNull();
    expect(host?.textContent).toContain("0/1 chữ đã học");
    expect(host?.textContent).not.toContain(labels.error);
  });

  it("switches the card face reading between kana and romaji", async () => {
    await renderClient();
    const romajiButton = [...(host?.querySelectorAll("button") ?? [])].find(
      (b) => b.textContent === "Romaji"
    );
    expect(romajiButton).toBeDefined();
    await act(async () => {
      romajiButton?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(host?.textContent).toContain("neko");
    expect(host?.textContent).not.toContain("ねこ");
  });

  it("tracks learned state locally and updates group progress", async () => {
    await renderClient();
    // The card's learned toggle is the aria-pressed button that also has an
    // aria-label (the kana/romaji mode buttons use aria-pressed too).
    const toggle = host?.querySelector('button[aria-pressed="false"][aria-label]');
    expect(toggle).not.toBeNull();
    await act(async () => {
      toggle?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(host?.textContent).toContain("1/1 chữ đã học");
    expect(window.localStorage.getItem("kanji-card-grid:learned")).toContain("kanji-neko");
  });

  it("renders the illustration image when the API resolves illustrationUrl", async () => {
    await renderClient(illustratedFixture);
    // The egg card (Phase 2 technique test): same face anatomy, but the
    // illustration area shows the resolved image instead of the placeholder.
    expect(host?.textContent).toContain("たまご");
    expect(host?.textContent).toContain("卵");
    expect(host?.textContent).toContain("trứng");
    const img = host?.querySelector('img[src="https://example.test/egg_3d.png"]');
    expect(img).not.toBeNull();
    expect(host?.textContent).not.toContain("Minh hoạ đang cập nhật");
  });

  it("falls back to the radical placeholder when the illustration fails to load", async () => {
    await renderClient(illustratedFixture);
    const img = host?.querySelector('img[src="https://example.test/egg_3d.png"]');
    expect(img).not.toBeNull();
    await act(async () => {
      img?.dispatchEvent(new Event("error"));
    });
    expect(host?.querySelector('img[src="https://example.test/egg_3d.png"]')).toBeNull();
    expect(host?.textContent).toContain("卩");
    expect(host?.textContent).toContain("Minh hoạ đang cập nhật");
  });
});
