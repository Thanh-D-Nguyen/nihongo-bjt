import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import enMessages from "../../../../messages/en.json";
import jaMessages from "../../../../messages/ja.json";
import viMessages from "../../../../messages/vi.json";
import {
  ExamCard,
  OfficialAvailabilityPanel,
  QuizModeSelector,
  type QuizLabels,
  type Template
} from "./quiz-client";

const labels = {
  filterTypeMock: "Targeted practice",
  filterTypeOfficial: "Exam simulation",
  formatGuideBullet1: "Official format",
  formatGuideBullet5: "Estimated learning result",
  modeDescription: "Choose a path first.",
  modeHeading: "How would you like to practise?",
  officialAvailabilityErrorDescription: "Targeted practice is still available.",
  officialAvailabilityErrorTitle: "We could not check simulation availability",
  officialAvailabilityLoading: "Checking available simulations",
  officialAvailabilityRetry: "Try again",
  officialModeCardDescription: "Complete one full-format test.",
  officialModeCardTitle: "Take a BJT-style simulation",
  officialModeClosedDescription: "Continue with targeted practice in the meantime.",
  officialModeClosedTitle: "Simulations are taking a short break",
  officialModeLockedDescription: "Your current plan does not include exam simulations.",
  officialModeLockedTitle: "Unlock the full simulation",
  officialModeNoTemplatesDescription: "No simulation is ready right now.",
  officialModeNoTemplatesTitle: "A new simulation is being prepared",
  officialModeUpgradeCta: "View upgrade options",
  officialReferenceLink: "BJT format reference",
  practiceModeCardDescription: "Build confidence toward your target.",
  practiceModeCardTitle: "Practise toward a J rank",
  templateTypeMock: "Practice",
  templateTypeOfficial: "Simulation"
} as QuizLabels;

const status = {
  availableTemplates: 2,
  enabled: true,
  entitled: true,
  entitlementKey: "quiz.official_simulation",
  featureFlag: "quiz.official_simulation.enabled",
  planSlug: "standard"
};

describe("quiz hub learner mode hierarchy", () => {
  it("presents one accessible mode choice without technical controls", () => {
    const html = renderToStaticMarkup(
      <QuizModeSelector labels={labels} mode="practice" onChange={() => undefined} />
    );

    expect(html).toContain("How would you like to practise?");
    expect(html).toContain('aria-pressed="true"');
    expect(html).toContain("Practise toward a J rank");
    expect(html).toContain("Take a BJT-style simulation");
    expect(html).not.toContain("feature flag");
    expect(html).not.toContain("referral");
  });
});

describe("official simulation availability", () => {
  it("renders a calm skeleton while the server-authoritative gate is loading", () => {
    const html = renderToStaticMarkup(
      <OfficialAvailabilityPanel
        availability={{ phase: "loading" }}
        labels={labels}
        onRetry={() => undefined}
        locale="vi"
      />
    );

    expect(html).toContain('aria-busy="true"');
    expect(html).toContain("Checking available simulations");
  });

  it("offers retry when availability cannot be checked", () => {
    const html = renderToStaticMarkup(
      <OfficialAvailabilityPanel
        availability={{ phase: "error" }}
        labels={labels}
        onRetry={() => undefined}
        locale="vi"
      />
    );

    expect(html).toContain('role="alert"');
    expect(html).toContain("We could not check simulation availability");
    expect(html).toContain("Try again");
  });

  it("keeps server details out of learner-facing unavailable states", () => {
    const html = renderToStaticMarkup(
      <OfficialAvailabilityPanel
        availability={{ phase: "ready", status: { ...status, enabled: false } }}
        labels={labels}
        onRetry={() => undefined}
        locale="vi"
      />
    );

    expect(html).toContain("Simulations are taking a short break");
    expect(html).not.toContain(status.featureFlag);
    expect(html).not.toContain(status.entitlementKey);
    expect(html).not.toContain(status.planSlug);
    expect(html).not.toContain("referral");
  });

  it("shows only the upgrade action when the account is not entitled", () => {
    const html = renderToStaticMarkup(
      <OfficialAvailabilityPanel
        availability={{ phase: "ready", status: { ...status, entitled: false } }}
        labels={labels}
        onRetry={() => undefined}
        locale="vi"
      />
    );

    expect(html).toContain("Unlock the full simulation");
    expect(html).toContain("View upgrade options");
    expect(html, "upgrade must link directly to localized pricing").toContain('href="/vi/pricing"');
    expect(html).not.toContain("invite");
  });

  it("yields to the published template list when the server allows access", () => {
    const html = renderToStaticMarkup(
      <OfficialAvailabilityPanel
        availability={{ phase: "ready", status }}
        labels={labels}
        onRetry={() => undefined}
        locale="vi"
      />
    );

    expect(html).toBe("");
  });
});

describe("official simulation provenance", () => {
  it("links every canonical official form to the allow-listed BJT structure source", () => {
    const html = renderToStaticMarkup(
      <ExamCard
        labels={labels}
        locale="en"
        onStart={() => undefined}
        submitting={false}
        template={{
          createdAt: "2026-10-10T00:00:00Z",
          sectionCount: 9,
          sessionCount: 0,
          blueprintMeta: {
            reference: {
              purpose: "exam-structure-reference-only",
              sourceName: "BJT Business Japanese Proficiency Test",
              sourceUrl: "https://www.kanken.or.jp/bjt/english/about/feature.html"
            }
          },
          description: "Original KotobaWorks practice content.",
          id: "official-a",
          level: null,
          timeLimitSeconds: 6300,
          title: "Official simulation A",
          titleVi: "Đề thi thử BJT toàn diện A",
          titleJa: "BJT総合模擬試験 A",
          type: "official"
        }}
        userId="user-1"
      />
    );

    expect(html).toContain("BJT format reference");
    expect(html).toContain("https://www.kanken.or.jp/bjt/english/about/feature.html");
    expect(html).toContain('rel="noreferrer"');
  });

  it("does not render untrusted reference URLs", () => {
    const html = renderToStaticMarkup(
      <ExamCard
        labels={labels}
        locale="en"
        onStart={() => undefined}
        submitting={false}
        template={{
          createdAt: "2026-10-10T00:00:00Z",
          sectionCount: 9,
          sessionCount: 0,
          blueprintMeta: {
            reference: {
              sourceUrl: "javascript:alert(document.domain)"
            }
          },
          description: null,
          id: "official-a",
          level: null,
          timeLimitSeconds: 6300,
          title: "Official simulation A",
          titleJa: null,
          titleVi: "Official simulation A",
          type: "official"
        }}
        userId="user-1"
      />
    );

    expect(html).not.toContain("BJT format reference");
    expect(html).not.toContain("javascript:");
  });
});

describe("published template API contract", () => {
  it("renders the localized title and section count returned by Go", () => {
    const template = {
      id: "practice-1",
      title: "Đề luyện BJT J2",
      type: "practice",
      status: "published",
      sectionCount: 9,
      sessionCount: 0,
      createdAt: "2026-10-10T00:00:00Z"
    } as unknown as Template;
    const html = renderToStaticMarkup(
      <ExamCard
        labels={{ ...labels, hubMetaSections: "{n} phần", start: "Bắt đầu" }}
        locale="vi"
        onStart={() => undefined}
        submitting={false}
        template={template}
        userId="learner-1"
      />
    );

    expect(html).toContain("Đề luyện BJT J2");
    expect(html).toContain("9 phần");
  });
});

describe("mock-test title localization on /en (WEB-452 item 4)", () => {
  it("renders localized generic titles on /en when no English title exists while preserving vi and ja", () => {
    const practiceTemplate: Template = {
      createdAt: "2026-10-10T00:00:00Z",
      id: "practice-j3",
      level: "BJT-J3",
      sectionCount: 3,
      sessionCount: 0,
      timeLimitSeconds: 1800,
      title: "Đề luyện BJT chuẩn BJT-J3",
      titleJa: "BJT模擬テスト J3",
      titleVi: "Đề luyện BJT chuẩn BJT-J3",
      type: "practice"
    };
    const officialTemplate: Template = {
      createdAt: "2026-10-10T00:00:00Z",
      id: "official-full",
      level: null,
      sectionCount: 9,
      sessionCount: 0,
      timeLimitSeconds: 6300,
      title: "Đề thi thử BJT chính thức",
      titleJa: "BJT公式形式模擬試験",
      titleVi: "Đề thi thử BJT chính thức",
      type: "official"
    };

    const enPracticeHtml = renderToStaticMarkup(
      <ExamCard
        labels={enMessages.quiz}
        locale="en"
        onStart={() => undefined}
        submitting={false}
        template={practiceTemplate}
        userId="user-1"
      />
    );
    expect(enPracticeHtml, "en practice card must render generic English title with level").toContain(
      "BJT Practice Test — J3"
    );
    expect(enPracticeHtml, "en practice card must not leak Vietnamese titleVi").not.toContain(
      "Đề luyện BJT"
    );

    const enOfficialHtml = renderToStaticMarkup(
      <ExamCard
        labels={enMessages.quiz}
        locale="en"
        onStart={() => undefined}
        submitting={false}
        template={officialTemplate}
        userId="user-1"
      />
    );
    expect(enOfficialHtml, "en official card must render generic English official title").toContain(
      "BJT Official Simulation"
    );
    expect(enOfficialHtml, "en official card must not leak Vietnamese official titleVi").not.toContain(
      "Đề thi thử"
    );

    const viHtml = renderToStaticMarkup(
      <ExamCard
        labels={viMessages.quiz}
        locale="vi"
        onStart={() => undefined}
        submitting={false}
        template={practiceTemplate}
        userId="user-1"
      />
    );
    // WEB-468 (report #87): the repeated "BJT-" before the level is dropped.
    expect(viHtml).toContain("Đề luyện BJT chuẩn J3");

    const jaHtml = renderToStaticMarkup(
      <ExamCard
        labels={jaMessages.quiz}
        locale="ja"
        onStart={() => undefined}
        submitting={false}
        template={practiceTemplate}
        userId="user-1"
      />
    );
    expect(jaHtml).toContain("BJT模擬テスト J3");
  });
});
