import { NextResponse, type NextRequest } from "next/server";

import { negotiateLocale } from "./lib/locale-negotiation";
import { PATHNAME_HEADER } from "./lib/page-path";

/**
 * Sends the bare site root (e.g. kiokoto.com) to the locale that matches the browser's language.
 * The response varies by Accept-Language, so caches must key on that header.
 *
 * Every other page passes through with its path in a request header, so the root layout can
 * set `<html lang>` and pages can name their canonical and hreflang addresses (report #7).
 */
export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname !== "/") {
    const headers = new Headers(request.headers);
    headers.set(PATHNAME_HEADER, request.nextUrl.pathname);
    return NextResponse.next({ request: { headers } });
  }

  const locale = negotiateLocale(request.headers.get("accept-language"));
  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;

  const response = NextResponse.redirect(url, 307);
  response.headers.append("Vary", "Accept-Language");
  return response;
}

export const config = {
  matcher: ["/", "/(vi|ja|en)", "/(vi|ja|en)/:path*"]
};
