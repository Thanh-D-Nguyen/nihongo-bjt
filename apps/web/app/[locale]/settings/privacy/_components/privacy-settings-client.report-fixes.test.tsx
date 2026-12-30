// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const apiFetch = vi.fn();

vi.mock("../../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "learner-1" }) }));
vi.mock("../../../../../lib/learner-api", () => ({
  learnerApiFetch: (...args: unknown[]) => apiFetch(...args)
}));

import messages from "../../../../../messages/vi.json";
import { PrivacySettingsClient } from "./privacy-settings-client";

describe("Privacy settings report fixes (WEB-467)", () => {
  let host: HTMLDivElement;
  let root: Root;

  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
    apiFetch.mockImplementation(async (path: string, init?: RequestInit) => {
      if (path.startsWith("/api/learner/privacy/requests")) return new Response("[]", { status: 200 });
      if (path === "/api/auth/profile" && !init?.method) {
        return new Response(JSON.stringify({ profile: { privacyLevel: "standard", sharePostcardOptIn: false } }), { status: 200 });
      }
      return new Response("{}", { status: 200 });
    });
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
    apiFetch.mockReset();
  });

  it("lets the learner turn their public profile on (report #137)", async () => {
    await act(async () => {
      root.render(<PrivacySettingsClient labels={messages.privacyPage} />);
    });
    const section = [...host.querySelectorAll("section")].find((s) =>
      s.textContent?.includes(messages.privacyPage.publicProfileTitle)
    );
    expect(section).toBeTruthy();
    const toggle = section!.querySelector<HTMLButtonElement>('[role="switch"]');
    expect(toggle?.getAttribute("aria-checked")).toBe("false");
    await act(async () => toggle!.click());
    const save = [...section!.querySelectorAll("button")].find((b) => b.textContent === messages.privacyPage.publicProfileSave);
    await act(async () => save!.click());
    const put = apiFetch.mock.calls.find(([path, init]) => path === "/api/auth/profile" && init?.method === "PUT");
    expect(JSON.parse(String(put?.[1]?.body))).toEqual({ privacyLevel: "public" });
    expect(section!.textContent).toContain(messages.privacyPage.publicProfileSaved);
  });
});
