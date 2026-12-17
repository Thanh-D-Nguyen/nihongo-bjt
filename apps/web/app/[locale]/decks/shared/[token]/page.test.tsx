import type React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import viMessages from "../../../../../messages/vi.json";
import enMessages from "../../../../../messages/en.json";
import jaMessages from "../../../../../messages/ja.json";

vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => undefined })
}));
vi.mock("@/lib/server-api-url", () => ({
  getServerApiBaseUrl: () => "http://api.test"
}));
vi.mock("next/link", () => ({
  default: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => (
    <a className={className} href={href}>
      {children}
    </a>
  )
}));

import SharedDeckPage, { generateMetadata } from "./page";

const VIETNAMESE_LETTERS = /[ạảãàáâậầấẩẫăặằắẳẵđệềếểễẹẻẽèéêọỏõòóôộồốổỗơợờớởỡụủũùúưựừứửữịỉĩìíỳýỷỹỵ]/i;

const preview = {
  titleVi: "Deck A",
  titleJa: null,
  descriptionVi: null,
  descriptionJa: null,
  cardCount: 8,
  cloneCount: 3,
  sampleCards: [{ frontText: "会議", reading: "かいぎ" }]
};

function stubPreview(found: boolean) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => (found ? new Response(JSON.stringify(preview), { status: 200 }) : new Response("", { status: 404 })))
  );
}

async function render(locale: string, found: boolean) {
  stubPreview(found);
  const element = await SharedDeckPage({ params: Promise.resolve({ locale, token: "tok" }) });
  return renderToStaticMarkup(element);
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("shared deck page copy", () => {
  it("shows English copy with no Vietnamese text to English visitors", async () => {
    const found = await render("en", true);
    expect(found).not.toMatch(VIETNAMESE_LETTERS);
    expect(found).toContain("Add to my library");
    const missing = await render("en", false);
    expect(missing).not.toMatch(VIETNAMESE_LETTERS);
    expect(missing).toContain("Deck not found");
    stubPreview(true);
    const meta = await generateMetadata({ params: Promise.resolve({ locale: "en", token: "tok" }) });
    expect(String(meta.description)).not.toMatch(VIETNAMESE_LETTERS);
  });

  it("shows Japanese copy to Japanese visitors", async () => {
    const found = await render("ja", true);
    expect(found).not.toMatch(VIETNAMESE_LETTERS);
    expect(found).toContain("ライブラリに追加");
  });

  it("defines the same shared deck keys in every locale", () => {
    const keys = (messages: { decks: Record<string, unknown> }) =>
      Object.keys(messages.decks).filter((key) => key.startsWith("shared")).sort();
    expect(keys(viMessages).length).toBeGreaterThan(0);
    expect(keys(enMessages)).toEqual(keys(viMessages));
    expect(keys(jaMessages)).toEqual(keys(viMessages));
  });
});
