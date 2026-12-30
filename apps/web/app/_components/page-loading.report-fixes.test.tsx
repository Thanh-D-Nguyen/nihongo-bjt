// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import viMessages from "../../messages/vi.json";

const state = vi.hoisted(() => ({ loading: true, pathname: "/vi" }));

vi.mock("next/navigation", () => ({
  usePathname: () => state.pathname,
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams()
}));
vi.mock("../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({
    displayName: null,
    email: null,
    isAuthenticated: false,
    isLoading: state.loading,
    loading: state.loading,
    logout: vi.fn(),
    userId: null
  })
}));
vi.mock("../../lib/learner-api", () => ({
  learnerApiFetch: vi.fn(() => new Promise(() => undefined)),
  learnerApiFetchOptional: vi.fn(() => new Promise(() => undefined))
}));
vi.mock("./announcement-strip", () => ({ AnnouncementStrip: () => null }));
vi.mock("./companion-bot", () => ({ CompanionBot: () => null }));
vi.mock("./search-dropdown", () => ({ SearchDropdown: () => null }));
vi.mock("../_hooks/use-push-subscription", () => ({
  usePushSubscription: () => ({ isSubscribed: true, isSupported: false, loading: false, subscribe: vi.fn() })
}));

import { RequireAuth } from "../../components/auth/require-auth";
import { HomepageClient } from "../[locale]/_components/homepage/homepage-client";
import { LevelsClient } from "../[locale]/levels/_components/levels-client";
import { PricingClient } from "../[locale]/pricing/_components/pricing-client";
import { LearnerAppFrame, type LearnerNavLabels } from "./learner-app-frame";

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("fetch", vi.fn(() => new Promise(() => undefined)));
  vi.stubGlobal("matchMedia", (query: string) => ({
    addEventListener: vi.fn(),
    addListener: vi.fn(),
    matches: false,
    media: query,
    removeEventListener: vi.fn(),
    removeListener: vi.fn()
  }));
  state.loading = true;
  state.pathname = "/vi";
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

async function renderFrame() {
  await act(async () => {
    root.render(
      <LearnerAppFrame
        companionLabels={viMessages.nav.companion}
        locale="vi"
        nav={viMessages.nav as unknown as LearnerNavLabels}
        searchLabels={viMessages.search}
      >
        <a href="/vi/levels/J5">J5</a>
      </LearnerAppFrame>
    );
  });
}

describe("#9 the site answers quickly and shows when it is working", () => {
  it("doesn't flash the session check on every page, only when it is slow", async () => {
    vi.useFakeTimers();
    await renderFrame();
    expect(host.textContent).not.toContain(viMessages.nav.sessionChecking);
    await act(async () => {
      vi.advanceTimersByTime(1600);
    });
    expect(host.textContent).toContain(viMessages.nav.sessionChecking);
  });

  it("shows a progress bar from a link click until the new page shows", async () => {
    state.loading = false;
    await renderFrame();
    expect(host.querySelector('[role="progressbar"]')).toBeNull();
    const link = [...host.querySelectorAll("a")].find((a) => a.getAttribute("href") === "/vi/levels/J5");
    await act(async () => {
      link?.addEventListener("click", (event) => event.preventDefault(), { once: true });
      link?.dispatchEvent(new MouseEvent("click", { bubbles: true, button: 0, cancelable: true }));
    });
    expect(host.querySelector('[role="progressbar"]')?.getAttribute("aria-label")).toBe("Đang mở trang…");
    state.pathname = "/vi/levels/J5";
    await renderFrame();
    expect(host.querySelector('[role="progressbar"]')).toBeNull();
  });

  it("#21 shows Ctrl K instead of ⌘K on Windows", async () => {
    vi.stubGlobal("navigator", { ...window.navigator, platform: "Win32", userAgent: "Windows NT 10.0" });
    state.loading = false;
    await renderFrame();
    const hint = host.querySelector("kbd");
    expect(hint?.textContent).toBe("CtrlK");
  });
});

describe("#7 pages have a heading before the session check ends", () => {
  it("names a signed-in page while its session is checked", async () => {
    await act(async () => {
      root.render(
        <RequireAuth locale="vi" title={viMessages.exercises.title}>
          <p>content</p>
        </RequireAuth>
      );
    });
    expect(host.querySelector("h1")?.textContent).toBe(viMessages.exercises.title);
  });

  it("gives the home page a heading and its news section before the session check ends", async () => {
    await act(async () => {
      root.render(
        <HomepageClient
          adLabels={viMessages.adSurface}
          labels={viMessages.homepage}
          locale="vi"
          pushBannerLabels={viMessages.pushBanner}
        />
      );
    });
    expect(host.querySelector("h1")?.textContent).toBe("Kiokoto: học tiếng Nhật thương mại và luyện thi BJT");
    expect(host.textContent).toContain(viMessages.homepage.readingStripTitle);
  });

  it("shows the levels heading while levels load", async () => {
    await act(async () => {
      root.render(<LevelsClient labels={viMessages.levels} locale="vi" studyTrackLabels={viMessages.studyTracks} />);
    });
    expect(host.querySelector("h1")?.textContent).toBe(viMessages.levels.title);
  });

  it("shows the pricing heading while plans load", async () => {
    await act(async () => {
      root.render(<PricingClient labels={viMessages.pricing} locale="vi" />);
    });
    expect(host.querySelector("h1")?.textContent).toBe(viMessages.pricing.title);
  });
});
