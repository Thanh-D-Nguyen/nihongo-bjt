import { defaultLocale, isSupportedLocale, supportedLocales, type SupportedLocale } from "@nihongo-bjt/config";

/** Request header the proxy uses to pass the page path to server components. */
export const PATHNAME_HEADER = "x-kiokoto-pathname";

/** The locale that a page path starts with, or the default locale. */
export function localeFromPath(pathname: string | null | undefined): SupportedLocale {
  const first = (pathname ?? "").split("/")[1] ?? "";
  return isSupportedLocale(first) ? first : defaultLocale;
}

/**
 * Canonical and hreflang addresses for a page path, relative to `metadataBase`.
 * `/vi/levels/J5` → canonical `/vi/levels/J5`, languages vi/ja/en plus x-default.
 */
export function localeAlternates(pathname: string | null | undefined) {
  const path = pathname && pathname.startsWith("/") ? pathname : `/${defaultLocale}`;
  const locale = localeFromPath(path);
  const parts = path.split("/");
  const rest = isSupportedLocale(parts[1] ?? "") ? parts.slice(2).join("/") : parts.slice(1).join("/");
  const suffix = rest ? `/${rest}` : "";
  const languages: Record<string, string> = {};
  for (const code of supportedLocales) languages[code] = `/${code}${suffix}`;
  languages["x-default"] = `/${defaultLocale}${suffix}`;
  return { canonical: `/${locale}${suffix}`, languages };
}
