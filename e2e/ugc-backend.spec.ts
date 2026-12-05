import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";

async function api<T>(
  page: Page,
  method: string,
  path: string,
  status: number,
  body?: object
): Promise<T> {
  const result = await page.evaluate(
    async ({ method, path, body }) => {
      const response = await fetch(path, {
        method,
        credentials: "same-origin",
        headers: body ? { "Content-Type": "application/json" } : undefined,
        body: body ? JSON.stringify(body) : undefined
      });
      const data = response.status === 204 ? null : await response.json();
      return { status: response.status, data };
    },
    { method, path, body }
  );
  expect(result.status, `${method} ${path}`).toBe(status);
  return result.data as T;
}

test("browser sessions enforce shared deck author blocks and account deletion", async ({
  browser,
  baseURL
}) => {
  if (!baseURL) throw new Error("A local test server URL is required");
  const authorContext = await browser.newContext({ baseURL });
  const viewerContext = await browser.newContext({ baseURL });
  const author = await authorContext.newPage();
  const viewer = await viewerContext.newPage();

  try {
    for (const page of [author, viewer]) {
      await page.goto("/api/auth/me");
      const email = `ugc-${randomUUID()}@example.test`;
      const password = randomUUID();
      await api(page, "POST", "/api/auth/register", 201, {
        email,
        password,
        displayName: "UGC test"
      });
      await api(page, "POST", "/api/auth/login", 200, { email, password });
      await api(page, "GET", "/api/auth/me", 200);
    }
    const { id } = await api<{ id: string }>(author, "POST", "/api/flashcards/decks", 201, {
      titleVi: "Browser fixture",
      cards: [{ frontText: "会議", backText: "meeting" }]
    });
    const { shareToken } = await api<{ shareToken: string }>(
      author,
      "POST",
      `/api/flashcards/decks/${id}/share`,
      200
    );
    const preview = `/api/public/decks/${shareToken}`;
    const sharePage = `/en/decks/shared/${shareToken}`;
    await viewer.goto(sharePage);
    await expect(viewer.getByRole("heading", { name: "Browser fixture" })).toBeVisible();
    await expect(viewer).toHaveTitle(/Browser fixture/);
    const { authorId } = await api<{ authorId: string }>(viewer, "GET", preview, 200);
    await api(viewer, "POST", `${preview}/report`, 200, { reason: "abuse" });
    await api(viewer, "POST", `${preview}/block-author`, 200);
    await viewer.reload();
    await expect(viewer.getByRole("heading", { name: "Browser fixture" })).toHaveCount(0);
    await expect(viewer.getByText("会議", { exact: true })).toHaveCount(0);
    await expect(viewer).not.toHaveTitle(/Browser fixture/);
    await api(viewer, "GET", preview, 403);
    await api(viewer, "POST", `/api/flashcards/decks/clone/${shareToken}`, 403);
    await api(viewer, "DELETE", `/api/flashcards/author-blocks/${authorId}`, 204);
    await api(viewer, "GET", preview, 200);
    await viewer.reload();
    await expect(viewer.getByRole("heading", { name: "Browser fixture" })).toBeVisible();

    await api(author, "POST", "/api/auth/delete", 200);
    await api(author, "GET", "/api/auth/me", 401);
    await api(viewer, "GET", preview, 404);
    await api(viewer, "POST", "/api/auth/delete", 200);
  } finally {
    await authorContext.close();
    await viewerContext.close();
  }
});
