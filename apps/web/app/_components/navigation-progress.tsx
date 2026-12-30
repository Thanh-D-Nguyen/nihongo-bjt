"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A thin bar at the top of the page from the moment a learner clicks a link to another
 * page until that page shows, so a slow page change never looks like a dead click (report #9).
 */
export function NavigationProgress({ label }: { label: string }) {
  const pathname = usePathname();
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(false);
  }, [pathname]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      const next = new URL(anchor.href, window.location.href);
      if (next.origin !== window.location.origin) return;
      if (next.pathname === window.location.pathname && next.search === window.location.search) return;
      setActive(true);
    };
    // Capture phase: Next's <Link> cancels the click's default before it bubbles up.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!active) return;
    // Never leave the bar up if a page change is cancelled.
    const timer = window.setTimeout(() => setActive(false), 10000);
    return () => window.clearTimeout(timer);
  }, [active]);

  if (!active) return null;
  return (
    <div
      aria-label={label}
      className="pointer-events-none fixed inset-x-0 top-0 z-[100] h-0.5 overflow-hidden bg-accent/20"
      data-testid="navigation-progress"
      role="progressbar"
    >
      <div className="h-full w-1/3 animate-pulse bg-accent motion-reduce:animate-none" />
    </div>
  );
}
