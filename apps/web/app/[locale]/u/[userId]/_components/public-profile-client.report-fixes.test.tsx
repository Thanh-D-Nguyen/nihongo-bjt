// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const fetchProfile = vi.fn();

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("next/link", () => ({
  default: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}));
vi.mock("../../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ isAuthenticated: true }) }));
vi.mock("../../../../../lib/learner-api", () => ({
  learnerApiFetchOptional: (...args: unknown[]) => fetchProfile(...args),
  learnerApiFetch: vi.fn()
}));

import messages from "../../../../../messages/vi.json";
import { ProfileStats } from "./profile-stats";
import { PublicProfileClient } from "./public-profile-client";

const stats = {
  currentStreak: 2,
  longestStreak: 4,
  totalStudyDays: 6,
  achievementCount: 1,
  battleWins: 1,
  battleTotal: 3,
  battleWinRate: 33
};

function profile(overrides: Record<string, unknown>) {
  return {
    id: "learner-1",
    displayName: "Thanh",
    avatarUrl: null,
    coverUrl: null,
    targetBjtBand: null,
    learningPurpose: "reading_news",
    privacyLevel: "standard",
    memberSince: "2026-01-02T00:00:00Z",
    online: false,
    lastSeenAt: null,
    relationship: "self",
    stats,
    achievements: [],
    ...overrides
  };
}

const purposeLabels = Object.fromEntries(
  Object.entries(messages.homepage.onboardingFlow.goals).map(([code, goal]) => [code, goal.label])
);

describe("Public profile report fixes (WEB-467)", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    fetchProfile.mockReset();
  });

  async function renderProfile(data: Record<string, unknown>) {
    fetchProfile.mockResolvedValue(new Response(JSON.stringify(data), { status: 200 }));
    await act(async () => {
      root.render(
        <PublicProfileClient
          achievementNames={{}}
          labels={messages.publicProfile}
          locale="vi"
          purposeLabels={purposeLabels}
          userId="learner-1"
        />
      );
    });
  }

  it("tells the owner their profile is hidden and where to share it (report #137)", async () => {
    await renderProfile(profile({}));
    expect(host.textContent).toContain(messages.publicProfile.hiddenFromOthers);
    const link = [...host.querySelectorAll("a")].find((a) => a.textContent === messages.publicProfile.hiddenFromOthersCta);
    expect(link?.getAttribute("href")).toBe("/vi/settings/privacy");
  });

  it("shows the private wall to a stranger the API withholds stats from (report #137)", async () => {
    await renderProfile(profile({ relationship: "stranger", stats: null, achievements: null, learningPurpose: null }));
    expect(host.textContent).toContain(messages.publicProfile.privateProfile);
  });

  it("shows the learning purpose in words, not its code (report #138)", async () => {
    await renderProfile(profile({ privacyLevel: "public" }));
    expect(host.textContent).toContain(messages.homepage.onboardingFlow.goals.reading_news.label);
    expect(host.textContent).not.toContain("reading_news");
    expect(host.textContent).not.toContain(messages.publicProfile.hiddenFromOthers);
  });

  it("writes battle wins as a readable phrase (report #141)", async () => {
    await act(async () => {
      root.render(<ProfileStats labels={messages.publicProfile.stats} stats={stats} />);
    });
    expect(host.textContent).toContain("3 trận · 1 thắng");
  });
});
