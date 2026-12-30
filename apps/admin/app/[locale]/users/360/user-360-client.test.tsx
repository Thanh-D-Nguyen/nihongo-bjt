// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const searchParams = new URLSearchParams("id=user-1");
vi.mock("next/navigation", () => ({ useSearchParams: () => searchParams }));
vi.mock("@/lib/admin-api", () => ({ adminApiFetch: vi.fn() }));

import en from "../../../../messages/en.json";
import { adminApiFetch } from "@/lib/admin-api";
import { User360Client } from "./user-360-client";

const um = en.userManagement as Record<string, string>;
const T0 = new Date("2026-12-22T09:00:00.000Z").getTime();
const MINUTE = 60_000;

const detail = {
  learning: { bjtBandEstimate: null, dueFlashcards: 0, onboarding: null, reviewEvents7d: 0, streak: null },
  loginEvents: [],
  plan: { entitlements: [], periodEnd: null, planNameKey: "free", planSlug: "free", quotas: [], source: "default", status: "active" },
  profile: {
    createdAt: "2026-01-01T00:00:00.000Z",
    displayName: "Learner One",
    email: "learner@example.test",
    explanationLocale: "en",
    id: "user-1",
    keycloakSubjectMasked: null,
    privacyLevel: "standard",
    status: "active",
    targetBjtBand: null,
    timezone: "UTC",
    uiLocale: "en",
    updatedAt: "2026-01-01T00:00:00.000Z"
  },
  providerAccounts: [],
  supportNotesCapability: { appendViaAudit: true },
  usageCounters: []
};

function timeLeft(minutes: number) {
  return um.user360AccessReasonTimeLeft.replace("{{minutes}}", String(minutes));
}

function button(host: HTMLElement, label: string) {
  const found = Array.from(host.querySelectorAll("button")).find((b) => b.textContent === label);
  if (!found) throw new Error(`button not found: ${label}`);
  return found;
}

function typeInto(el: HTMLTextAreaElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")!.set!;
  setter.call(el, value);
  el.dispatchEvent(new Event("input", { bubbles: true }));
}

async function saveStatusChange(host: HTMLElement) {
  await act(async () => button(host, um.user360ChangeStatus).click());
  const reason = host.querySelector<HTMLTextAreaElement>(`textarea[placeholder="${um.user360ActionReasonPlaceholder}"]`)!;
  await act(async () => typeInto(reason, "support ticket 42"));
  await act(async () => button(host, um.save).click());
}

describe("User360Client access grant countdown", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(T0);
    window.sessionStorage.setItem(
      "bjt-user360-grant:user-1",
      JSON.stringify({ category: "support", expiresAt: T0 + 30 * MINUTE, reason: "ticket 42 follow-up" })
    );
    vi.mocked(adminApiFetch).mockImplementation(async (path, init) => {
      const p = String(path);
      if (init?.method === "PATCH") return new Response(JSON.stringify({ ok: true }));
      if (p.includes("/audit")) return new Response(JSON.stringify([]));
      return new Response(JSON.stringify(detail));
    });
    host = document.createElement("div");
    document.body.append(host);
    root = createRoot(host);
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    window.sessionStorage.clear();
    vi.mocked(adminApiFetch).mockReset();
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("recomputes remaining minutes from expiresAt after a detail reload, and hides it once expired", async () => {
    await act(async () => root.render(<User360Client common={{ error: "error", loading: "loading" }} locale="en" um={um} />));
    expect(host.textContent).toContain(timeLeft(30));

    vi.setSystemTime(T0 + 10 * MINUTE);
    await saveStatusChange(host);
    expect(vi.mocked(adminApiFetch).mock.calls.filter(([, init]) => init?.method === "PATCH")).toHaveLength(1);
    expect(host.textContent).toContain(detail.profile.displayName);
    expect(host.textContent).toContain(timeLeft(20));
    expect(host.textContent).not.toContain(timeLeft(30));

    vi.setSystemTime(T0 + 31 * MINUTE);
    await saveStatusChange(host);
    expect(vi.mocked(adminApiFetch).mock.calls.filter(([, init]) => init?.method === "PATCH")).toHaveLength(2);
    expect(host.textContent).toContain(detail.profile.displayName);
    expect(host.textContent).not.toContain(um.user360AccessReasonTimeLeft.split("{{minutes}}")[1]!.trim());
  });
});
