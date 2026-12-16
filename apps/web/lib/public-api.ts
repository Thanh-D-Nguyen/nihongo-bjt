import { getServerApiBaseUrl } from "./server-api-url";

/**
 * Reads a public API resource from a server component, for page titles and metadata.
 * Gives up quickly and returns null on any failure, so a slow API never holds the page.
 */
export async function fetchPublicJson<T>(path: string, timeoutMs = 1500): Promise<T | null> {
  try {
    const res = await fetch(`${getServerApiBaseUrl()}${path}`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(timeoutMs)
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}
