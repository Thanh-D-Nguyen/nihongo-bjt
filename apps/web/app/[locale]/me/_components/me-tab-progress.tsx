"use client";

import { LearnerAnalyticsClient } from "../../analytics/analytics-client";

/**
 * Thin wrapper that embeds the analytics client inside the Me page Progress tab.
 * The embedded client renders no <main> or h1, since the Me page owns both.
 */
export function MeTabProgress({
  labels,
  locale,
}: {
  labels: unknown;
  locale: string;
}) {
  return (
    <div className="me-tab-progress">
      <LearnerAnalyticsClient
        embedded
        labels={labels as Parameters<typeof LearnerAnalyticsClient>[0]["labels"]}
        locale={locale}
      />
    </div>
  );
}
