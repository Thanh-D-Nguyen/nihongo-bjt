// @vitest-environment jsdom

import React from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

const { act } = React;

vi.mock("next/navigation", () => ({
  useSearchParams: () => new URLSearchParams("tab=overview")
}));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement>) =>
    React.createElement("a", { href, ...props }, children)
}));
vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({
    displayName: "thanh",
    email: "learner@example.test",
    isAuthenticated: true,
    loading: false,
    reload: vi.fn()
  })
}));
vi.mock("../../profile/_components/use-profile-image-upload", () => ({
  useProfileImageUpload: () => ({ uploading: false, upload: vi.fn() })
}));
vi.mock("./me-tab-progress", () => ({ MeTabProgress: () => <div>Progress tab body</div> }));
vi.mock("./me-tab-achievements", () => ({ MeTabAchievements: () => null }));
vi.mock("./me-tab-settings", () => ({ MeTabSettings: () => null }));

import messages from "../../../../messages/vi.json";
import { MePageClient } from "./me-page-client";

async function renderMePage() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      const body = url.includes("/api/analytics/learner")
        ? { totals: { streakDays: 3, reviewCount: 7, bjtAccuracyPct: 80 } }
        : url.includes("/api/flashcards/reviews/due")
          ? []
          : url.includes("/api/users/learner-1/profile")
            ? { id: "learner-1", learningPurpose: "reading_news", targetBjtBand: null }
            : { id: "learner-1", displayName: "thanh", email: "learner@example.test", status: "active" };
      return new Response(JSON.stringify(body), { status: 200 });
    })
  );
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <MePageClient
        labels={messages.mePage}
        analyticsLabels={messages.analytics}
        gamificationLabels={messages.gamification}
        settingsLabels={{ settings: messages.settings, accountInfo: messages.accountInfo }}
        locale="vi"
      />
    );
  });
  return {
    container,
    cleanup: async () => {
      await act(async () => root.unmount());
      container.remove();
    }
  };
}

describe("MePageClient report fixes (WEB-467)", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("keeps the name below the cover and lifts only the avatar (report #126)", async () => {
    const { container, cleanup } = await renderMePage();
    const heading = container.querySelector("h1");
    const info = heading?.parentElement;
    const row = info?.parentElement;
    expect(row?.className).not.toContain("-mt-10");
    expect(row?.firstElementChild?.className).toContain("-mt-10");
    await cleanup();
  });

  it("shows the same single initial as the top bar (report #129)", async () => {
    const { container, cleanup } = await renderMePage();
    const avatar = container.querySelector(".rounded-2xl.border-\\[3px\\]");
    expect(avatar?.textContent).toBe("T");
    await cleanup();
  });

  it("separates a stat from its unit (report #130)", async () => {
    const { container, cleanup } = await renderMePage();
    const streak = [...container.querySelectorAll("p")].find((p) => p.textContent === messages.mePage.stats.streak);
    expect(streak?.nextElementSibling?.textContent).toBe(`3 ${messages.mePage.stats.days}`);
    await cleanup();
  });

  it("counts a learning purpose as a goal in profile completion (report #131)", async () => {
    const { container, cleanup } = await renderMePage();
    expect(container.textContent).not.toContain(messages.mePage.overview.completionHint);
    await cleanup();
  });

  it("opens the progress tab from the progress quick action (report #134)", async () => {
    const { container, cleanup } = await renderMePage();
    const action = [...container.querySelectorAll("button")].find((b) =>
      b.textContent?.includes(messages.mePage.overview.viewProgress)
    );
    expect(action).toBeTruthy();
    await act(async () => action!.click());
    expect(container.textContent).toContain("Progress tab body");
    await cleanup();
  });
});
