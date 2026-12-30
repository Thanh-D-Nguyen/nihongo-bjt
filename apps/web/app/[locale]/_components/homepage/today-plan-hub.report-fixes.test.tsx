import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi as mock } from "vitest";

import viMessages from "../../../../messages/vi.json";

import { TodayPlanHub } from "./today-plan-hub";

const hub = {
  dueReviews: 0,
  greeting: { japanese: "おはようございます", reading: null },
  today: "2026-12-16"
};

const baseProps = {
  analytics: null,
  analyticsError: false,
  analyticsReady: true,
  hub,
  hubError: false,
  hubReady: true,
  isLoggedIn: true,
  isOffline: false,
  labels: viMessages.homepage,
  locale: "vi",
  onRetry: mock.fn()
};

describe("TodayPlanHub report fixes", () => {
  it("#47 says how many due cards one review session takes", () => {
    const html = renderToStaticMarkup(<TodayPlanHub {...baseProps} hub={{ ...hub, dueReviews: 256 }} />);
    expect(html).toContain("Ôn 256 thẻ đến hạn");
    expect(html).toContain("Phiên này 50 thẻ");
  });

  it("#48 estimates time from the cards in the session", () => {
    const html = renderToStaticMarkup(<TodayPlanHub {...baseProps} hub={{ ...hub, dueReviews: 20 }} />);
    expect(html).toContain("khoảng 3 phút");
    expect(html).not.toContain("~8 phút");
  });

  it("#50 only shows accuracy from the last 7 days next to the 7-day badge", () => {
    const analytics = {
      insight: "",
      rangeTotals: { bjtAccuracyPct: 0, completedBjtSessions: 0, reviewCount: 2 },
      totals: { bjtAccuracyPct: 48, completedBjtSessions: 1, completedSessions: 1, reviewCount: 10, streakDays: 0 }
    };
    const html = renderToStaticMarkup(<TodayPlanHub {...baseProps} analytics={analytics} />);
    expect(html).not.toContain("48%");
    expect(html).toContain("Chưa làm bài trong 7 ngày");
  });

  it("#51 explains when to use the greeting shown", () => {
    const html = renderToStaticMarkup(
      <TodayPlanHub {...baseProps} hub={{ ...hub, greeting: { japanese: "こんにちは", reading: null } }} />
    );
    expect(html).toContain("Chào ban ngày");
  });
});
