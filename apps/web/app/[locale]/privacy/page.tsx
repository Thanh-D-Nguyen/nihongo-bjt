import { isSupportedLocale } from "@nihongo-bjt/config";
import type { Metadata } from "next";
import Link from "next/link";
import en from "../../../messages/en.json";
import ja from "../../../messages/ja.json";
import vi from "../../../messages/vi.json";

const messages: Record<string, typeof vi> = { ja, vi, en };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isSupportedLocale(locale) ? locale : "vi";
  return { title: messages[loc].privacyPolicyPage.metaTitle };
}

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const loc = isSupportedLocale(locale) ? locale : "vi";
  const t = messages[loc].privacyPolicyPage;

  const sections = [
    { title: t.section1Title, body: t.section1Body },
    { title: t.section2Title, body: t.section2Body },
    { title: t.section3Title, body: t.section3Body },
    { title: t.section4Title, body: t.section4Body },
    {
      title: t.section5Title,
      body: t.section5Body,
      link: { href: `/${loc}/settings/privacy`, label: t.settingsPrivacyLink }
    },
    { title: t.section6Title, body: t.section6Body },
    { title: t.section7Title, body: t.section7Body },
    { title: t.section8Title, body: t.section8Body },
    {
      title: t.section9Title,
      body: t.section9Body,
      link: { href: `/${loc}/feedback`, label: t.feedbackLink }
    },
  ];

  return (
    <main className="mx-auto w-full max-w-2xl space-y-8 px-4 py-10">
      <div>
        <h1 className="text-2xl font-bold text-ink">{t.title}</h1>
        <p className="mt-1 text-sm text-muted">{t.subtitle}</p>
      </div>

      <div className="space-y-6">
        {sections.map((s, i) => (
          <section key={i}>
            <h2 className="text-base font-semibold text-ink">{s.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-muted">
              {s.body}
            </p>
            {s.link ? (
              <Link className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-accent underline-offset-4 hover:underline" href={s.link.href}>
                {s.link.label}
              </Link>
            ) : null}
          </section>
        ))}
      </div>
    </main>
  );
}
