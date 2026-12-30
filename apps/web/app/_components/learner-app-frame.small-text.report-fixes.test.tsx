// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import en from "../../messages/en.json";
import vi_ from "../../messages/vi.json";

const { route } = vi.hoisted(() => ({ route: { pathname: "/vi" } }));

vi.mock("next/navigation", () => ({ usePathname: () => route.pathname, useRouter: () => ({ push: vi.fn() }) }));
vi.mock("../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ isAuthenticated: false, loading: false, displayName: "Learner", email: null, logout: vi.fn() })
}));
vi.mock("../../lib/learner-api", () => ({
  learnerApiFetchOptional: vi.fn(async () => new Response("[]", { status: 200 }))
}));
vi.mock("./announcement-strip", () => ({ AnnouncementStrip: () => null }));
vi.mock("./companion-bot", () => ({ CompanionBot: () => null }));
vi.mock("./search-dropdown", () => ({ SearchDropdown: () => null }));

import { LearnerAppFrame } from "./learner-app-frame";

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 200 })));
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn()
  }));
  route.pathname = "/vi";
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

async function renderFrame(locale: "vi" | "en" = "vi") {
  const messages = locale === "en" ? en : vi_;
  await act(async () => {
    root.render(
      <LearnerAppFrame companionLabels={messages.nav.companion} locale={locale} nav={messages.nav} searchLabels={messages.search}>
        <p>content</p>
      </LearnerAppFrame>
    );
  });
  await act(async () => { await Promise.resolve(); });
}

describe("learner frame small-text report fixes", () => {
  it("#23 names Kiokoto once at the bottom of the footer", async () => {
    await renderFrame();
    const footer = host.querySelector("footer")!;
    const lastRow = footer.lastElementChild as HTMLElement;
    expect([...lastRow.querySelectorAll("p")].map((p) => p.textContent)).toEqual([vi_.nav.footerCopyright]);
  });

  it("#22 leaves the header search box out on the search page", async () => {
    route.pathname = "/vi/search";
    await renderFrame();
    expect(host.querySelectorAll('header form[role="search"]')).toHaveLength(0);

    await act(async () => root.unmount());
    root = createRoot(host);
    route.pathname = "/vi/flashcards";
    await renderFrame();
    expect(host.querySelectorAll('header form[role="search"]').length).toBeGreaterThan(0);
  });

  it("#150 capitalizes the English footer feedback link and the main navigation name", async () => {
    route.pathname = "/en";
    await renderFrame("en");
    expect(en.nav.ariaMain).toBe("Main navigation");
    expect(host.querySelector(`nav[aria-label="${en.nav.ariaMain}"]`)).not.toBeNull();
    const footerLinks = [...host.querySelectorAll("footer a")].map((a) => a.textContent);
    expect(footerLinks).toContain("Feedback");
  });

  it("#22 #29 #77 uses plain wording for the search hint, due cards and the JLPT filter", () => {
    expect(vi_.search.placeholder.startsWith("例"), "Vietnamese hint must not open with a Japanese word").toBe(false);
    expect(en.feedbackPage.title).toBe("Send feedback");
    expect(en.exercises.title).toBe("Practice");
    expect(en.flashcards.emptyTitle).not.toMatch(/expired/i);
    expect(vi_.exercises.filterLevel).toContain("JLPT");
    expect(en.exercises.filterLevel).toContain("JLPT");
  });
});
