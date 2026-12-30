// @vitest-environment jsdom
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";

import vietnamese from "../../../../../messages/vi.json";

const state = vi.hoisted(() => ({ article: {} as unknown, userId: null as string | null }));
vi.mock("../../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: state.userId }) }));
vi.mock("../../../../../lib/learner-api", () => ({
  learnerApiFetch: vi.fn(async () => ({ ok: false, json: async () => ({}) })),
  learnerApiFetchOptional: vi.fn(async () => ({ ok: true, json: async () => state.article }))
}));
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: { children: ReactNode; href: string }) =>
    createElement("a", { href, ...props }, children)
}));

import { NhkArticleDetailClient } from "./nhk-article-detail-client";

const easyArticle = {
  id: "easy:nhkeasier-1", title: "消費税のニュース", sourceType: "easy", publishedAt: "2026-12-01T00:00:00Z",
  imageUrl: null, difficulty: "N4", url: "https://nhkeasier.com/story/1/", titleWithRuby: null,
  audioUrl: "https://nhkeasier.com/media/audio/1.mp3",
  bodyHtml: '<p>本文です。</p><p><a href="https://www3.nhk.or.jp/news/easy/k1/k1.html">Original</a> | <a href="https://nhkeasier.com/story/1/">Permalink</a></p>',
  bodyPlain: "本文です。",
  vocabulary: [
    { word: "消費税", reading: "しょうひぜい", meaning: "Thuế tiêu dùng; THUẾ GIÁ TRỊ GIA TĂNG + phí", pos: "n" },
    { word: "政治", reading: "せいじ", meaning: "chánh trị", pos: "adj-no" }
  ],
  hasBody: true, canGenerateCards: true
};

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
  state.article = easyArticle;
  state.userId = null;
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

async function renderArticle() {
  await act(async () => {
    root.render(<NhkArticleDetailClient articleId={easyArticle.id} labels={vietnamese.nhkDetail} locale="vi" />);
  });
  await act(async () => { await Promise.resolve(); });
}

describe("NHK article report fixes", () => {
  it("#12 points the original button at NHK and drops the feed's English links", async () => {
    await renderArticle();
    const links = [...host.querySelectorAll("a")];
    expect(links.map((link) => link.textContent)).not.toContain("Permalink");
    expect(links.map((link) => link.textContent)).not.toContain("Original");
    const original = links.find((link) => link.textContent === vietnamese.nhkDetail.originalArticle);
    expect(original?.getAttribute("href")).toBe("https://www3.nhk.or.jp/news/easy/k1/k1.html");
  });

  it("#11 shows a short meaning with Vietnamese spelling and word-type names", async () => {
    await renderArticle();
    const text = host.textContent ?? "";
    expect(text).toContain("Thuế tiêu dùng");
    expect(text).not.toContain("THUẾ GIÁ TRỊ GIA TĂNG");
    expect(text).toContain("chính trị");
    expect(text).not.toContain("chánh trị");
    expect(text).toContain("danh từ");
  });

  it("#13 gives easy news no made-up level", async () => {
    await renderArticle();
    expect(host.textContent).not.toContain(`${vietnamese.nhkDetail.difficulty}: N4`);
  });

  it("#45 hides the audio player until the audio actually loads", async () => {
    await renderArticle();
    const player = host.querySelector("audio");
    expect(player?.closest("div")?.className).toContain("hidden");
    await act(async () => { player?.dispatchEvent(new Event("error")); });
    expect(host.querySelector("audio")).toBeNull();
  });

  it("#46 turns the sign-in line into a link back to the article", async () => {
    await renderArticle();
    const signIn = [...host.querySelectorAll("a")].find((link) => link.textContent === vietnamese.nhkDetail.signInToAdd);
    expect(signIn?.getAttribute("href")).toBe(`/vi/login?returnTo=${encodeURIComponent("/vi/news/easy:nhkeasier-1")}`);
  });
});
