"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";

import { useGoAuth } from "../../lib/go-auth-provider";
import en from "../../messages/en.json";
import ja from "../../messages/ja.json";
import vi from "../../messages/vi.json";

const messages = { en, ja, vi };

/**
 * Route guard for pages that need an account.
 * Guests see what the page needs and can create a free account or log in;
 * both come back to this page afterwards (report #5). They are no longer sent
 * to the login page unannounced.
 * Name retained for backward compatibility; will be renamed in follow-up cleanup.
 */
export function RequireAuth({
  locale,
  title,
  children
}: {
  locale: string;
  /** The page's own heading, shown while the session is checked so the page is never headless (report #7). */
  title?: string;
  children: ReactNode;
}) {
  const { isLoading, loading, isAuthenticated } = useGoAuth();
  const checking = isLoading ?? loading;
  const t = messages[locale as keyof typeof messages] ?? vi;
  const [returnTo, setReturnTo] = useState(`/${locale}`);

  useEffect(() => {
    setReturnTo(`${window.location.pathname}${window.location.search}`);
  }, []);

  if (!checking && !isAuthenticated) {
    const query = `?returnTo=${encodeURIComponent(returnTo)}`;
    return (
      <div className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-col items-center justify-center gap-4 px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-ink">{t.nav.authGateTitle}</h1>
        <p className="text-base leading-7 text-muted">{t.nav.authGateBody}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link
            className="min-h-12 rounded-xl bg-action px-5 py-3 text-sm font-bold text-white"
            href={`/${locale}/register${query}`}
          >
            {t.nav.authGateRegister}
          </Link>
          <Link
            className="min-h-12 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-bold text-ink"
            href={`/${locale}/login${query}`}
          >
            {t.nav.authGateLogin}
          </Link>
        </div>
      </div>
    );
  }

  if (checking) {
    return (
      <div
        aria-busy="true"
        aria-live="polite"
        className="mx-auto flex min-h-[50vh] w-full max-w-5xl flex-col gap-6 px-4 py-12"
        role="status"
      >
        <div className="flex items-center justify-center gap-2 text-sm font-medium text-muted">
          <span
            aria-hidden
            className="h-2 w-2 rounded-full bg-accent/60 animate-pulse motion-reduce:animate-none"
          />
          <span>{t.nav.sessionChecking}</span>
        </div>
        {title ? <h1 className="text-2xl font-bold text-ink">{title}</h1> : null}
        <div
          aria-hidden
          className="space-y-4 animate-pulse motion-reduce:animate-none"
        >
          {title ? null : <div className="h-8 w-48 rounded-xl bg-ink/10" />}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="h-32 rounded-2xl bg-ink/5" />
            <div className="h-32 rounded-2xl bg-ink/5" />
            <div className="h-32 rounded-2xl bg-ink/5" />
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
