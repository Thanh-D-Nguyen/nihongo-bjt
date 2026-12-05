// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it, vi } from "vitest";
import enMessages from "../../../../messages/en.json";
import { FlashcardsClient, type FlashcardLabels } from "./flashcards-client";
import { FlashcardsPageClient } from "./flashcards-page-client";
import type { QueuedReview } from "../../../../lib/offline-review-queue";

const queueStore: QueuedReview[] = [];
const enqueueReviewMock = vi.fn(async (item: QueuedReview) => {
  queueStore.push(item);
});

vi.mock("next/navigation", () => ({
  usePathname: () => "/en/flashcards",
  useRouter: () => ({ replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams("tab=review")
}));

vi.mock("../../../../lib/go-auth-provider", () => ({
  useGoAuth: () => ({ userId: "learner-batch" })
}));

vi.mock("./deck-browser", () => ({
  DeckBrowser: () => <div data-testid="deck-browser-mock" />
}));

vi.mock("./review-session", () => ({
  ReviewSession: () => <div data-testid="review-session-mock" />
}));

vi.mock("./auto-gen-dialog", () => ({
  AutoGenDialog: () => null
}));

vi.mock("./flashcard-style-picker", () => ({
  FlashcardStylePickerModal: () => null
}));

vi.mock("../../_components/ads/ad-slot", () => ({
  AdSlot: () => null
}));

vi.mock("../../../../lib/offline-review-queue", () => ({
  drainForUser: async (uid: string) => {
    const matching = queueStore.filter((q) => q.userId === uid);
    for (let i = queueStore.length - 1; i >= 0; i -= 1) {
      if (queueStore[i]?.userId === uid) {
        queueStore.splice(i, 1);
      }
    }
    return matching;
  },
  enqueueReview: (item: QueuedReview) => enqueueReviewMock(item),
  peekForUser: async (uid: string) => queueStore.filter((q) => q.userId === uid),
  queueSizeForUser: async (uid: string) => queueStore.filter((q) => q.userId === uid).length,
  removeQueuedReviewsForUser: async (uid: string, ids: ReadonlySet<string>) => {
    for (let i = queueStore.length - 1; i >= 0; i -= 1) {
      const row = queueStore[i];
      if (row && row.userId === uid && ids.has(row.clientMutationId)) {
        queueStore.splice(i, 1);
      }
    }
  }
}));

const batchCallSizes: number[] = [];
const inFlightQueueSizes: number[] = [];
let switchAccountBetweenChunks = false;
let failMode:
  | { callIndex: number; kind: "http503" | "malformed200" | "missingResults200" }
  | { callIndex: number; kind: "customResults"; results: Array<Record<string, unknown>> }
  | null = null;

vi.mock("../../../../lib/learner-api", async (importOriginal) => {
  const original = await importOriginal<typeof import("../../../../lib/learner-api")>();
  return {
    ...original,
    learnerApiFetch: async (url: string, init?: RequestInit) => {
      if (url.includes("/api/flashcards/reviews/batch")) {
        const parsed = JSON.parse(String(init?.body ?? "{}")) as {
          items?: Array<{ clientMutationId: string }>;
          userId?: string;
        };
        const items = parsed.items ?? [];
        const callIndex = batchCallSizes.length;
        batchCallSizes.push(items.length);
        inFlightQueueSizes.push(queueStore.filter((q) => q.userId === "learner-batch").length);
        // The session cookie now belongs to another learner while the flush still owns the old queue.
        if (switchAccountBetweenChunks && callIndex > 0) {
          if (parsed.userId === "learner-batch") {
            return new Response(null, { status: 409 });
          }
          return new Response(JSON.stringify({
            results: items.map(({ clientMutationId }) => ({ clientMutationId, ok: false, status: "not_found" }))
          }));
        }
        if (failMode && failMode.callIndex === callIndex) {
          if (failMode.kind === "customResults") {
            const customResults = failMode.results;
            return {
              ok: true,
              status: 200,
              json: async () => ({ results: customResults })
            } as Response;
          }
          if (failMode.kind === "http503") {
            return {
              ok: false,
              status: 503,
              json: async () => ({ error: "temporary outage" })
            } as Response;
          }
          if (failMode.kind === "malformed200") {
            return {
              ok: true,
              status: 200,
              json: async () => {
                throw new SyntaxError("Unexpected end of JSON input");
              }
            } as unknown as Response;
          }
          return {
            ok: true,
            status: 200,
            json: async () => ({})
          } as Response;
        }
        // Server enforces MaxBatchItems = 100 in batchReviewHandler.
        if (items.length < 1 || items.length > 100) {
          return {
            ok: false,
            status: 400,
            json: async () => ({ error: "items array must contain between 1 and 100 entries" })
          } as Response;
        }
        return {
          ok: true,
          status: 200,
          json: async () => ({
            results: items.map((it) => ({
              clientMutationId: it.clientMutationId,
              ok: true,
              status: "applied"
            }))
          })
        } as Response;
      }
      if (url.includes("/api/flashcards/styles/active")) {
        return { ok: true, status: 200, json: async () => ({ config: null }) } as Response;
      }
      if (url.includes("/reviews/due")) {
        return { ok: true, status: 200, json: async () => [] } as Response;
      }
      return { ok: false, status: 404, json: async () => ({}) } as Response;
    }
  };
});

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

describe("FlashcardsClient offline batch flush", () => {
  it("chunks offline queues larger than 100 items instead of failing and requeuing forever", async () => {
    queueStore.length = 0;
    batchCallSizes.length = 0;
    inFlightQueueSizes.length = 0;
    failMode = null;
    enqueueReviewMock.mockClear();

    for (let i = 0; i < 205; i += 1) {
      queueStore.push({
        clientMutationId: `offline-mut-${i}`,
        elapsedMs: 1200,
        rating: "good",
        userFlashcardId: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
        userId: "learner-batch"
      });
    }

    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    const labels = new Proxy<Record<string, string>>(
      {},
      { get: (_, key) => String(key) }
    ) as unknown as FlashcardLabels;

    await act(async () => {
      root.render(<FlashcardsClient labels={labels} locale="en" />);
    });

    await act(async () => {
      window.dispatchEvent(new Event("online"));
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(batchCallSizes).toEqual([100, 100, 5]);
    // While each chunk is in flight (before server acknowledgement), unacknowledged items stay durable in IndexedDB!
    expect(inFlightQueueSizes).toEqual([205, 105, 5]);
    expect(queueStore).toHaveLength(0);
    expect(enqueueReviewMock).not.toHaveBeenCalled();
    expect(host.textContent).toContain("offlineFlushOk");

    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  it("re-enqueues only the failed chunk and remaining chunks when a mid-stream chunk fails", async () => {
    for (const kind of ["http503", "malformed200", "missingResults200"] as const) {
      queueStore.length = 0;
      batchCallSizes.length = 0;
      inFlightQueueSizes.length = 0;
      failMode = { callIndex: 1, kind };
      enqueueReviewMock.mockClear();

      for (let i = 0; i < 210; i += 1) {
        queueStore.push({
          clientMutationId: `partial-${kind}-${i}`,
          elapsedMs: 800,
          rating: "easy",
          userFlashcardId: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
          userId: "learner-batch"
        });
      }

      const host = document.createElement("div");
      document.body.append(host);
      const root = createRoot(host);
      const labels = new Proxy<Record<string, string>>(
        {},
        { get: (_, key) => String(key) }
      ) as unknown as FlashcardLabels;

      await act(async () => {
        root.render(<FlashcardsClient labels={labels} locale="en" />);
      });

      await act(async () => {
        window.dispatchEvent(new Event("online"));
        await new Promise((resolve) => setTimeout(resolve, 30));
      });

      expect(batchCallSizes).toEqual([100, 100]);
      expect(inFlightQueueSizes).toEqual([210, 110]);
      // Chunk 1 (100 items) was acknowledged; failed chunk 2 (100) + unsent chunk 3 (10) = 110 stayed durable in IndexedDB!
      expect(enqueueReviewMock).not.toHaveBeenCalled();
      expect(queueStore).toHaveLength(110);
      expect(host.textContent).toContain("offlineFlushFail");

      await act(async () => {
        root.unmount();
      });
      host.remove();
    }
  });

  it("flushes offline queued reviews in <=100-item chunks on the live FlashcardsPageClient route", async () => {
    queueStore.length = 0;
    batchCallSizes.length = 0;
    inFlightQueueSizes.length = 0;
    failMode = null;
    enqueueReviewMock.mockClear();

    for (let i = 0; i < 205; i += 1) {
      queueStore.push({
        clientMutationId: `live-page-mut-${i}`,
        elapsedMs: 950,
        rating: "good",
        userFlashcardId: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
        userId: "learner-batch"
      });
    }

    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);

    await act(async () => {
      root.render(
        <FlashcardsPageClient
          adLabels={enMessages.adSurface}
          cardgenLabels={enMessages.cardgen}
          deckLabels={enMessages.decks}
          flashcardLabels={enMessages.flashcards}
          initialMain="review"
          locale="en"
          reviewSessionLabels={enMessages.reviewSession}
        />
      );
    });

    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(batchCallSizes).toEqual([100, 100, 5]);
    expect(inFlightQueueSizes).toEqual([205, 105, 5]);
    expect(enqueueReviewMock).not.toHaveBeenCalled();
    expect(queueStore).toHaveLength(0);

    await act(async () => {
      root.unmount();
    });
    host.remove();
  });

  it("retains the original learner’s remaining reviews when the session switches between chunks", async () => {
    batchCallSizes.length = 0;
    inFlightQueueSizes.length = 0;
    failMode = null;
    const queued = Array.from({ length: 101 }, (_, i): QueuedReview => ({
      clientMutationId: `switched-${i}`,
      rating: "good",
      userFlashcardId: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
      userId: "learner-batch"
    }));
    queueStore.splice(0, queueStore.length, ...queued);
    switchAccountBetweenChunks = true;
    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    try {
      await act(async () => {
        root.render(<FlashcardsClient labels={enMessages.flashcards} locale="en" />);
      });
      await act(async () => {
        window.dispatchEvent(new Event("online"));
      });

      expect(batchCallSizes).toEqual([100, 1]);
      expect(queueStore).toEqual([queued[100]]);
      expect(host.textContent).toContain(enMessages.flashcards.offlineFlushFail);
    } finally {
      switchAccountBetweenChunks = false;
      await act(async () => root.unmount());
      host.remove();
    }
  });

  it("validates per-item outcomes by clientMutationId and retains unknown or malformed results in IndexedDB", async () => {
    queueStore.length = 0;
    batchCallSizes.length = 0;
    inFlightQueueSizes.length = 0;
    enqueueReviewMock.mockClear();

    for (let i = 0; i < 10; i += 1) {
      queueStore.push({
        clientMutationId: `mix-${i}`,
        elapsedMs: 700,
        rating: "good",
        userFlashcardId: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
        userId: "learner-batch"
      });
    }

    failMode = {
      callIndex: 0,
      kind: "customResults",
      results: [
        { clientMutationId: "mix-0", ok: true, status: "applied" },
        { clientMutationId: "mix-1", ok: true, status: "duplicate" },
        { clientMutationId: "mix-2", ok: true, status: "superseded" },
        { clientMutationId: "mix-3", ok: false, status: "invalid", error: "bad rating" },
        { clientMutationId: "mix-4", ok: false, status: "not_found", error: "deleted card" },
        { clientMutationId: "mix-5", ok: false, error: "internal error" },
        { clientMutationId: "mix-6", ok: false, status: "retry_later" },
        { clientMutationId: "mix-7", status: "applied" },
        { clientMutationId: "mix-8", ok: true, status: "mystery_status" }
        // mix-9 intentionally omitted from results
      ]
    };

    const host = document.createElement("div");
    document.body.append(host);
    const root = createRoot(host);
    const labels = new Proxy<Record<string, string>>(
      {},
      { get: (_, key) => String(key) }
    ) as unknown as FlashcardLabels;

    await act(async () => {
      root.render(<FlashcardsClient labels={labels} locale="en" />);
    });

    await act(async () => {
      window.dispatchEvent(new Event("online"));
      await new Promise((resolve) => setTimeout(resolve, 30));
    });

    expect(batchCallSizes).toEqual([10]);
    expect(inFlightQueueSizes).toEqual([10]);
    expect(queueStore.map((q) => q.clientMutationId)).toEqual([
      "mix-5",
      "mix-6",
      "mix-7",
      "mix-8",
      "mix-9"
    ]);
    expect(host.textContent).toContain("offlineFlushFail");

    await act(async () => {
      root.unmount();
    });
    host.remove();
  });
});
