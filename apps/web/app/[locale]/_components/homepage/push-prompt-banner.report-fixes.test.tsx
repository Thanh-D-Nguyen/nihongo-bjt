// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../../../../lib/go-auth-provider", () => ({ useGoAuth: () => ({ userId: "user-1" }) }));
vi.mock("../../../_hooks/use-push-subscription", () => ({
  usePushSubscription: () => ({ isSubscribed: false, isSupported: true, loading: false, subscribe: vi.fn() })
}));

import { PushPromptBanner } from "./push-prompt-banner";

const labels = { prompt: "Nhận thông báo Kanji mỗi ngày?", enable: "Bật", dismiss: "Đóng", error: "Lỗi" };

describe("PushPromptBanner report fixes", () => {
  let host: HTMLDivElement;
  let root: Root;
  beforeEach(() => {
    (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
    localStorage.clear();
    host = document.createElement("div");
    document.body.appendChild(host);
    root = createRoot(host);
  });
  afterEach(async () => {
    await act(async () => root.unmount());
    host.remove();
  });

  it("#52 waits until the learner has finished a session before asking", async () => {
    const Banner = PushPromptBanner as unknown as (props: { labels: typeof labels; hasStudied: boolean }) => import("react").ReactElement | null;
    await act(async () => root.render(<Banner hasStudied={false} labels={labels} />));
    expect(host.textContent).not.toContain(labels.prompt);
    await act(async () => root.render(<Banner hasStudied labels={labels} />));
    expect(host.textContent).toContain(labels.prompt);
  });
});
