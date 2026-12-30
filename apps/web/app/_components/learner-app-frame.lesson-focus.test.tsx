// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import viMessages from "../../messages/vi.json";

// WEB-651: a pilot lesson (one with a dialogue) replaces the app tab bar with
// its own bottom bar and hides the app header and footer; a regular lesson keeps them.

const { apiFetch } = vi.hoisted(() => ({ apiFetch: vi.fn() }));
vi.mock("next/navigation", () => ({
  usePathname: () => "/vi/levels/J5/lessons/j5-w01-l01",
  useRouter: () => ({ push: vi.fn() })
}));
vi.mock("../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ isAuthenticated: false, loading: false, logout: vi.fn() })
}));
vi.mock("../../lib/learner-api", () => ({ learnerApiFetchOptional: apiFetch }));
vi.mock("./announcement-strip", () => ({ AnnouncementStrip: () => null }));
vi.mock("./companion-bot", () => ({ CompanionBot: () => null }));
vi.mock("./search-dropdown", () => ({ SearchDropdown: () => null }));

import { LearnerAppFrame, type LearnerNavLabels } from "./learner-app-frame";
import { LessonDetailClient } from "../[locale]/levels/[level]/lessons/[slug]/_components/lesson-detail-client";

let root: Root;
let host: HTMLDivElement;

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.stubGlobal("matchMedia", () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn()
  }));
  host = document.createElement("div");
  document.body.appendChild(host);
  root = createRoot(host);
});

afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
  vi.unstubAllGlobals();
});

const dialogue = [
  {
    speakerJa: "先輩",
    speakerVi: "Tiền bối",
    japanese: "はい。",
    vietnamese: "Vâng.",
    audioUrl: null
  }
];

async function open(lessonContent: Record<string, unknown>, showLesson = true) {
  const lesson = {
    id: "l",
    slug: "j5-w01-l01",
    levelCode: "J5",
    sortOrder: 1,
    titleVi: "Bài",
    titleJa: "課",
    weekNumber: 1,
    unitType: "lesson",
    estimatedDurationMin: 20,
    prevLesson: null,
    nextLesson: null,
    contents: [],
    isCompleted: false,
    canSaveProgress: false,
    lessonContent: {
      schemaVersion: "1",
      learningObjectives: [],
      knowledgePoints: [],
      vocabulary: [],
      grammar: [],
      businessUsageVi: "",
      examples: [],
      nuanceNotesVi: [],
      politenessHierarchyVi: "",
      vietnameseLearnerPitfalls: [],
      activities: [],
      summaryVi: [],
      workplaceScenario: {
        contextJa: "",
        contextVi: "",
        problemVi: "",
        desiredOutcomeVi: "",
        relationship: ""
      },
      ...lessonContent
    }
  };
  apiFetch.mockImplementation(async () => new Response(JSON.stringify(lesson)));
  await act(async () => {
    root.render(
      <LearnerAppFrame
        companionLabels={viMessages.nav.companion}
        locale="vi"
        nav={viMessages.nav as unknown as LearnerNavLabels}
        searchLabels={viMessages.search}
      >
        {showLesson ? (
          <LessonDetailClient
            slug="j5-w01-l01"
            levelCode="J5"
            labels={viMessages.lessonDetail}
            locale="vi"
          />
        ) : (
          <p>other page</p>
        )}
      </LearnerAppFrame>
    );
  });
  await act(async () => {
    await Promise.resolve();
  });
}

const tabBar = () => host.querySelector("nav.fixed");

it("hides the app tab bar in a pilot lesson and restores it on leaving", async () => {
  await open({ dialogue });
  expect(host.querySelector('[data-testid="lesson-pilot-dialogue"]')).toBeTruthy();
  expect(tabBar(), "tab bar in a pilot lesson").toBeNull();
  await open({ dialogue }, false);
  expect(tabBar()).toBeTruthy();
});

it("hides the app header, footer and tab bar padding in a pilot lesson only", async () => {
  // The lesson has a header of its own; the app's is the one with the search.
  const appHeader = () => host.querySelector('header [role="search"]');
  const padded = () => !host.querySelector(".min-h-screen")!.classList.contains("[&>div]:pb-0");
  await open({ dialogue });
  expect(appHeader()).toBeNull();
  expect(host.querySelector("footer")).toBeNull();
  expect(padded()).toBe(false);
  expect(host.textContent).toContain("Thoát bài học");
  await open({ dialogue }, false);
  expect(appHeader()).toBeTruthy();
  expect(host.querySelector("footer")).toBeTruthy();
  expect(padded()).toBe(true);
  await open({});
  expect(appHeader()).toBeTruthy();
  expect(host.querySelector("footer")).toBeTruthy();
});

it("keeps the app tab bar in a regular lesson", async () => {
  await open({});
  expect(host.querySelector('[data-testid="lesson-bottom-bar"]')).toBeTruthy();
  expect(tabBar()).toBeTruthy();
});
