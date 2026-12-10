import { NextResponse } from "next/server";

import { getServerApiBaseUrl } from "@/lib/server-api-url";

export const dynamic = "force-dynamic";

function sessionCookies(req: Request) {
  const cookies = req.headers.get("cookie")?.split(";").map((cookie) => cookie.trim()) ?? [];
  const session = cookies.find((cookie) => cookie.startsWith("bjt_web_session="));
  const expiry = cookies.find((cookie) => cookie.startsWith("bjt_web_session_expiry="));
  return session ? [session, expiry].filter(Boolean).join("; ") : undefined;
}

/**
 * BFF: GET /api/auth/me — proxies to Go API GET /api/auth/me.
 * Forwards the bjt_web_session cookie from the browser request to the Go API
 * so the Go session middleware can authenticate the learner.
 */
export async function GET(req: Request) {
  const apiBase = getServerApiBaseUrl();
  const sessionCookie = sessionCookies(req);

  if (!sessionCookie) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  let upstream: Response;
  try {
    upstream = await fetch(`${apiBase}/api/auth/me`, {
      cache: "no-store",
      headers: {
        Cookie: sessionCookie
      }
    });
  } catch {
    return NextResponse.json(
      {
        error: "api_unreachable",
        attemptedUrl: `${apiBase}/api/auth/me`
      },
      { status: 503 }
    );
  }

  const body = await upstream.text();
  const contentType = upstream.headers.get("content-type") ?? "application/json; charset=utf-8";
  const response = new NextResponse(body, {
    status: upstream.status,
    headers: { "content-type": contentType, "cache-control": "private, no-store" }
  });
  for (const cookie of upstream.headers.getSetCookie()) {
    response.headers.append("Set-Cookie", cookie);
  }
  return response;
}

/** BFF: PUT /api/auth/me — forwards the learner session and request Origin to Go. */
export async function PUT(req: Request) {
  const apiBase = getServerApiBaseUrl();
  const sessionCookie = sessionCookies(req);
  if (!sessionCookie) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  try {
    const upstream = await fetch(`${apiBase}/api/auth/me`, {
      method: "PUT",
      headers: {
        "Content-Type": req.headers.get("content-type") ?? "application/json",
        Cookie: sessionCookie,
        ...(req.headers.get("origin") ? { Origin: req.headers.get("origin")! } : {})
      },
      body: await req.text()
    });
    const response = new NextResponse(await upstream.text(), {
      status: upstream.status,
      headers: {
        "content-type": upstream.headers.get("content-type") ?? "application/json",
        "cache-control": "private, no-store"
      }
    });
    for (const cookie of upstream.headers.getSetCookie()) {
      response.headers.append("Set-Cookie", cookie);
    }
    return response;
  } catch {
    return NextResponse.json({ error: "api_unreachable" }, { status: 502 });
  }
}
