import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { localeFromPath, PATHNAME_HEADER } from "../lib/page-path";

/**
 * Inline blocking script to apply theme class BEFORE first paint.
 * Prevents Flash of Unstyled Content (FOUC) on dark mode.
 * Reads from localStorage (fast cache) and applies immediately.
 */
const THEME_INIT_SCRIPT = `
(function(){
  try {
    var s = localStorage.getItem('nihongo-appearance');
    var a = s ? JSON.parse(s) : {};
    var t = a.theme || 'system';
    var d = t === 'dark' || (t !== 'light' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (d) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    document.documentElement.setAttribute('data-theme', d ? 'dark' : 'light');
    document.documentElement.dataset.jpFontSize = a.fontSize || 'default';
    document.documentElement.dataset.density = a.density || 'comfortable';
  } catch(e) {}
})();
`;

export const metadata: Metadata = {
  description: "Học tiếng Nhật thương mại và luyện thi BJT cùng Kiokoto.",
  icons: [{ rel: "icon", type: "image/svg+xml", url: "/pwa-icon.svg" }],
  title: "Kiokoto"
};

export const viewport: Viewport = {
  initialScale: 1,
  themeColor: [
    { color: "#F8FAFC", media: "(prefers-color-scheme: light)" },
    { color: "#0f172a", media: "(prefers-color-scheme: dark)" }
  ],
  width: "device-width"
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const lang = localeFromPath((await headers()).get(PATHNAME_HEADER));
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
