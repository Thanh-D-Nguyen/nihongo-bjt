// @vitest-environment jsdom

import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import vietnamese from "../../../../../messages/vi.json";

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));
vi.mock("../../../../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

import { LevelDetailClient } from "./level-detail-client";

const level = {
  code: "J5",
  nameJa: "J5",
  nameVi: "Nhập môn",
  scoreMin: 0,
  scoreMax: 199,
  jlptEquiv: "N5",
  descriptionVi: "description",
  descriptionJa: "説明",
  color: "#10B981",
  vocabCount: 10,
  kanjiCount: 5,
  grammarCount: 3
};
const kanji = (id: string, character: string) => ({
  id,
  character,
  meaningVi: "TRIỀU",
  glossVi: "buổi sáng",
  glossSource: "gloss",
  onyomi: "チョウ",
  kunyomi: "あさ",
  level: 5,
  audioUrl: null,
  illustrationUrl: "/k.webp",
  illustrationAlt: `Ảnh minh họa kanji ${character}`
});
const word = (id: string, headword: string) => ({
  id,
  headword,
  reading: "おかあさん",
  shortMeaningVi: "mẹ",
  senses: [],
  audioUrl: null,
  imageUrl: null,
  imageAlt: null
});

type Pending = { path: string; resolve: (rows: unknown[]) => void };
let pending: Pending[] = [];
let root: Root;
let host: HTMLDivElement;
let errors: unknown[];

beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host, {
    onUncaughtError: (e) => errors.push(e),
    onCaughtError: (e) => errors.push(e)
  });
  errors = [];
  pending = [];
  apiFetch.mockReset();
  apiFetch.mockImplementation((path: string) => {
    if (path === "/api/levels/J5") return Promise.resolve(new Response(JSON.stringify(level)));
    if (path === "/api/levels/J5/lessons") return Promise.resolve(new Response("[]"));
    return new Promise((resolve) => {
      pending.push({ path, resolve: (rows) => resolve(new Response(JSON.stringify(rows))) });
    });
  });
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

async function flush(ms = 0) {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
}

async function mount() {
  await act(async () => {
    root.render(<LevelDetailClient code="J5" labels={vietnamese.levelDetail} locale="vi" />);
  });
  await flush();
}

async function clickTab(label: string) {
  const button = [...host.querySelectorAll("button")].find((b) => b.textContent === label);
  expect(button, label).toBeTruthy();
  await act(async () => button!.click());
}

function take(kind: string): Pending {
  const index = pending.findIndex((p) => p.path.startsWith(`/api/levels/J5/${kind}?`));
  expect(index, `pending ${kind} request`).toBeGreaterThanOrEqual(0);
  return pending.splice(index, 1)[0];
}

async function answer(request: Pending, rows: unknown[]) {
  await act(async () => request.resolve(rows));
  await flush();
}

const labels = vietnamese.levelDetail;
const dictionaryLinks = () => [...host.querySelectorAll('a[href^="/vi/dictionary/"]')];
const kanjiLinks = () => [...host.querySelectorAll('a[href^="/vi/kanji/"]')];

describe("level detail tab switching", () => {
  it("switches Kanji → Vocabulary without rendering kanji rows as words", async () => {
    await mount();
    await clickTab(labels.tabKanji);
    await flush(300);
    await answer(take("kanji"), [kanji("k1", "朝")]);
    expect(kanjiLinks()).toHaveLength(1);

    await clickTab(labels.tabVocabulary);
    expect(errors).toEqual([]);
    expect(dictionaryLinks()).toHaveLength(0);
    expect(kanjiLinks()).toHaveLength(0);

    await flush(300);
    await answer(take("vocabulary"), [word("w1", "お母さん")]);
    expect(errors).toEqual([]);
    expect(dictionaryLinks().map((a) => a.getAttribute("href"))).toEqual(["/vi/dictionary/w1"]);
    expect(host.textContent).toContain("お母さん");
    expect(kanjiLinks()).toHaveLength(0);
  });

  it("switches Vocabulary → Kanji without rendering words as kanji cards", async () => {
    await mount();
    await clickTab(labels.tabVocabulary);
    await flush(300);
    await answer(take("vocabulary"), [word("w1", "お母さん")]);
    expect(dictionaryLinks()).toHaveLength(1);

    await clickTab(labels.tabKanji);
    expect(errors).toEqual([]);
    expect(dictionaryLinks()).toHaveLength(0);
    expect(kanjiLinks()).toHaveLength(0);

    await flush(300);
    await answer(take("kanji"), [kanji("k1", "朝")]);
    expect(errors).toEqual([]);
    expect(kanjiLinks().map((a) => a.getAttribute("href"))).toEqual(["/vi/kanji/k1"]);
    expect(dictionaryLinks()).toHaveLength(0);
  });

  it("drops a kanji response that arrives after the learner moved to Vocabulary", async () => {
    await mount();
    await clickTab(labels.tabKanji);
    await flush(300);
    const late = take("kanji");

    await clickTab(labels.tabVocabulary);
    await flush(300);
    await answer(take("vocabulary"), [word("w1", "お母さん")]);
    await answer(late, [kanji("k1", "朝")]);

    expect(errors).toEqual([]);
    expect(dictionaryLinks().map((a) => a.getAttribute("href"))).toEqual(["/vi/dictionary/w1"]);
    expect(kanjiLinks()).toHaveLength(0);
  });

  it("drops a late Load-more page from a tab the learner already left", async () => {
    await mount();
    await clickTab(labels.tabVocabulary);
    await flush(300);
    await answer(
      take("vocabulary"),
      Array.from({ length: 30 }, (_, i) => word(`w${i}`, `語${i}`))
    );
    const more = [...host.querySelectorAll("button")].find(
      (b) => b.textContent === labels.loadMore
    );
    expect(more).toBeTruthy();
    await act(async () => more!.click());
    const latePage = take("vocabulary");
    expect(latePage.path).toContain("offset=30");

    await clickTab(labels.tabKanji);
    await flush(300);
    await answer(take("kanji"), [kanji("k1", "朝")]);
    await answer(latePage, [word("w99", "遅い")]);

    expect(errors).toEqual([]);
    expect(kanjiLinks().map((a) => a.getAttribute("href"))).toEqual(["/vi/kanji/k1"]);
    expect(dictionaryLinks()).toHaveLength(0);
    expect(host.textContent).not.toContain("遅い");
  });

  it("drops a response for an older search query", async () => {
    await mount();
    await clickTab(labels.tabVocabulary);
    await flush(300);
    await answer(take("vocabulary"), [word("w1", "お母さん")]);
    const input = host.querySelector<HTMLInputElement>('input[type="search"]')!;
    const type = async (value: string) => {
      await act(async () => {
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
        setter.call(input, value);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      });
    };
    await type("あ");
    await flush(300);
    const older = take("vocabulary");
    await type("あさ");
    await flush(300);
    await answer(take("vocabulary"), [word("w2", "朝")]);
    await answer(older, [word("w3", "雨")]);

    expect(dictionaryLinks().map((a) => a.getAttribute("href"))).toEqual(["/vi/dictionary/w2"]);
  });
});

describe("level kanji card meaning", () => {
  async function showKanji(rows: unknown[]) {
    await mount();
    await clickTab(labels.tabKanji);
    await flush(300);
    await answer(take("kanji"), rows);
    return kanjiLinks().map((a) => a.textContent);
  }

  it("shows the real gloss as the meaning", async () => {
    const [card] = await showKanji([kanji("k1", "朝")]);
    expect(card).toContain("buổi sáng");
    expect(card).not.toContain("TRIỀU");
  });

  it("labels a Hán Việt fallback instead of presenting it as the meaning", async () => {
    const [card] = await showKanji([
      { ...kanji("k1", "朝"), glossVi: "TRIỀU", glossSource: "han_viet" }
    ]);
    expect(card).toContain("Hán Việt · TRIỀU");
    expect(host.querySelector("a[href='/vi/kanji/k1'] .font-semibold")).toBeNull();
  });

  it("omits the meaning line when the kanji has neither gloss nor Hán Việt", async () => {
    const [card] = await showKanji([
      { ...kanji("k1", "朝"), meaningVi: null, glossVi: null, glossSource: null }
    ]);
    expect(card).not.toContain("Hán Việt");
    expect(card).not.toContain("null");
    expect(host.querySelector("a[href='/vi/kanji/k1'] .font-semibold")).toBeNull();
  });
});
