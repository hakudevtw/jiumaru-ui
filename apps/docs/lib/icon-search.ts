import WORDS from './icon-words.json';

/**
 * Whether an icon is found by what was typed, in any of the site's languages whatever the page is in.
 * icon-words.json holds what each one shows and what it is used for; give a new icon a line there.
 */
export function iconMatches(slug: string, query: string) {
  const words = ` ${(WORDS as Record<string, string>)[slug] ?? ''}`.toLowerCase();
  return query
    .normalize('NFKC') // typed in full width: ｈｅａｒｔ
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean)
    .every(
      (typed) =>
        slug.includes(typed) ||
        // from the start of an English word, or `ai` would find every mail; other scripts anywhere
        words.includes(/^[\x20-\x7e]+$/.test(typed) ? ` ${typed}` : typed),
    );
}

/** The matching ones, those with it in their own name first. */
export function findIcons<T>(all: T[], slugOf: (icon: T) => string, query: string) {
  const typed = query.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, '-');
  const found = all.filter((icon) => iconMatches(slugOf(icon), query));
  const named = (icon: T) => slugOf(icon).includes(typed);
  return [...found.filter(named), ...found.filter((icon) => !named(icon))];
}
