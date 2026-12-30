/**
 * The first five lessons of every BJT level used topic names from an older
 * curriculum (report #6). They were renamed to {level}-w01-lNN; this maps an
 * old slug to its new one so old links keep working.
 */
const LEGACY_TOPICS = ["greetings-intro", "office-daily", "email-writing", "meeting-discussion", "numbers-data"];
const LEGACY_SLUG = /^(j[1-5]|j1plus)-0([1-5])-([a-z-]+)$/;

export function currentLessonSlug(slug: string): string | null {
  const match = LEGACY_SLUG.exec(slug);
  if (!match) return null;
  const [, level, position, topic] = match;
  if (LEGACY_TOPICS[Number(position) - 1] !== topic) return null;
  return `${level}-w01-l0${position}`;
}
