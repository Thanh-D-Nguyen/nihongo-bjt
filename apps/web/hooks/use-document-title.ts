"use client";

import { useEffect } from "react";

/**
 * Names the browser tab after what the page shows, once a client-loaded page knows it
 * (report #8, #149). Pages behind sign-in can't name it on the server.
 */
export function useDocumentTitle(title: string | null | undefined) {
  useEffect(() => {
    const clean = title?.trim();
    if (clean) document.title = `${clean} — Kiokoto`;
  }, [title]);
}
