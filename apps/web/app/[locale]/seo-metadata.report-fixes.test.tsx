// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const state = vi.hoisted(() => ({ pathname: "/vi" as string | null }));
vi.mock("next/headers", () => ({
  headers: async () => new Headers(state.pathname ? { "x-kiokoto-pathname": state.pathname } : {})
}));

import RootLayout from "../layout";
import { generateMetadata as localeMetadata } from "./layout";
import { generateMetadata as lessonMetadata } from "./levels/[level]/lessons/[slug]/page";
import { generateMetadata as levelMetadata } from "./levels/[level]/page";
import { generateMetadata as newsMetadata } from "./news/[id]/page";
import { generateMetadata as scenariosMetadata } from "./scenarios/page";
import vietnamese from "../../messages/vi.json";

function stubFetch(body: unknown, ok = true) {
  vi.stubGlobal("fetch", vi.fn(async () => ({ ok, json: async () => body })));
}

beforeEach(() => {
  state.pathname = "/vi";
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("#7 pages say what language they are in and where they live", () => {
  it("sets <html lang> from the page's locale", async () => {
    state.pathname = "/ja/levels/J5";
    const html = (await RootLayout({ children: null })) as { props: { lang?: string } };
    expect(html.props.lang).toBe("ja");
  });

  it("gives each page a Vietnamese description, canonical, hreflang and Open Graph", async () => {
    state.pathname = "/vi/levels/J5";
    expect(localeMetadata, "the locale layout must describe the page").toBeTypeOf("function");
    const meta = await localeMetadata({ params: Promise.resolve({ locale: "vi" }) });
    expect(meta.description).toBe(vietnamese.seo.description);
    expect(meta.description).not.toContain("BJT and daily Japanese learning platform");
    expect(meta.alternates?.canonical).toBe("/vi/levels/J5");
    expect(meta.alternates?.languages).toMatchObject({
      en: "/en/levels/J5",
      ja: "/ja/levels/J5",
      vi: "/vi/levels/J5",
      "x-default": "/vi/levels/J5"
    });
    expect(meta.openGraph).toMatchObject({ locale: "vi_VN", siteName: "Kiokoto", url: "/vi/levels/J5" });
  });
});

describe("#8 tab titles name what the page shows", () => {
  it("names a lesson by level, number and title", async () => {
    stubFetch({ levelCode: "J5", sortOrder: 1, titleJa: "おはようございます", titleVi: "Chào buổi sáng" });
    const meta = await lessonMetadata({
      params: Promise.resolve({ level: "j5", locale: "vi", slug: "j5-greetings" })
    });
    expect(meta.title).toBe("J5 Bài 1: Chào buổi sáng — Kiokoto");
  });

  it("names a level page after its level, not the levels list", async () => {
    const meta = await levelMetadata({ params: Promise.resolve({ level: "j5", locale: "vi" }) });
    expect(meta.title).toBe(`J5 — ${vietnamese.levels.title} — Kiokoto`);
  });

  it("names a news page after the article", async () => {
    stubFetch({ title: "消費税が上がります" });
    const meta = await newsMetadata({ params: Promise.resolve({ id: "easy%3A123", locale: "vi" }) });
    expect(meta.title).toBe(`消費税が上がります — ${vietnamese.nhkDetail.title} — Kiokoto`);
  });

  it("keeps a news title when the article can't be read", async () => {
    stubFetch({}, false);
    const meta = await newsMetadata({ params: Promise.resolve({ id: "easy:123", locale: "vi" }) });
    expect(meta.title).toBe(`${vietnamese.nhkDetail.title} — Kiokoto`);
  });

  it("names the scenarios page instead of just Kiokoto", async () => {
    expect(scenariosMetadata, "the scenarios page must name its tab").toBeTypeOf("function");
    const meta = await scenariosMetadata({ params: Promise.resolve({ locale: "vi" }) });
    expect(meta.title).toBe(`${vietnamese.scenarios.list.title} — Kiokoto`);
  });
});
