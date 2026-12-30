import { isSupportedLocale, type SupportedLocale } from "@nihongo-bjt/config";
import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { localeAlternates, PATHNAME_HEADER } from "../../lib/page-path";
import { getSiteBaseUrl } from "../../lib/site-url";
import en from "../../messages/en.json";
import ja from "../../messages/ja.json";
import vi from "../../messages/vi.json";
import { AuthShell } from "./_components/auth-shell";
import { PwaRegister } from "../_components/pwa-register";
import { AmbientProvider } from "../_hooks/use-ambient-mode";
import { AmbientOverlay } from "../_components/ambient-overlay";
import { AmbientMiniPlayer } from "../_components/ambient-mini-player";

const messages = { ja, vi, en };
const skipLabels: Record<SupportedLocale, string> = {
  ja: ja.a11y.skipToContent,
  vi: vi.a11y.skipToContent,
  en: en.a11y.skipToContent
};

/** Session cookies must be evaluated per request; avoid static shell mismatches with auth. */
export const dynamic = "force-dynamic";

/**
 * Site-wide metadata in the page's own language: description, canonical, hreflang and
 * Open Graph (report #7). Pages set their own title on top of it.
 */
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = messages[locale as SupportedLocale] ?? messages.vi;
  const path = (await headers()).get(PATHNAME_HEADER) ?? `/${locale}`;
  const alternates = localeAlternates(path);
  return {
    alternates,
    description: t.seo.description,
    metadataBase: new URL(getSiteBaseUrl()),
    openGraph: {
      description: t.seo.description,
      locale: t.seo.ogLocale,
      siteName: "Kiokoto",
      type: "website",
      url: alternates.canonical
    }
  };
}

export function generateStaticParams() {
  return [{ locale: "vi" }, { locale: "ja" }, { locale: "en" }];
}

export default async function LearnerLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const loc = locale as SupportedLocale;
  const skipLabel = skipLabels[loc] ?? vi.a11y.skipToContent;
  const t = messages[loc] ?? messages.vi;

  return (
    <div lang={locale as SupportedLocale}>
      <a className="skip-to-content" href="#main">
        {skipLabel}
      </a>
      <PwaRegister />
      <AmbientProvider>
        <AmbientOverlay />
        <AmbientMiniPlayer labels={t.ambient} />
        <AuthShell
          companionLabels={t.nav.companion}
          focusTimerLabels={t.focusTimer}
          locale={locale}
          nav={t.nav}
          presenceLabels={t.presence}
          searchLabels={t.search}
        >
          <div className="site-root" id="main" tabIndex={-1}>
            {children}
          </div>
        </AuthShell>
      </AmbientProvider>
    </div>
  );
}