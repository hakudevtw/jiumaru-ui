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

/** How many letters to add, drop, change or swap with the next to get from one word to the other. */
function distance(a: string, b: string) {
  const rows = [Array.from({ length: b.length + 1 }, (_, i) => i)];
  for (let i = 1; i <= a.length; i++) {
    const [row, last] = [[i], rows[i - 1]];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
        row[j] = Math.min(row[j], rows[i - 2][j - 2] + 1);
    }
    rows.push(row);
  }
  return rows[a.length][b.length];
}

const isLatin = (word: string) => /^[\x20-\x7e]+$/.test(word);

/** How much one word looks like another, from 0: by its letters, or by the characters they share. */
function likeness(typed: string, word: string) {
  if (isLatin(typed) !== isLatin(word)) return 0;
  if (!isLatin(typed)) {
    const letters = Array.from(typed);
    const shared = letters.filter((c) => word.includes(c)).length / letters.length;
    // one in common out of many is chance
    return shared < 0.5 ? 0 : shared;
  }
  let same = 0;
  while (same < typed.length && typed[same] === word[same]) same++;
  const spelled = 1 - distance(typed, word) / Math.max(typed.length, word.length);
  return Math.max(spelled, word.includes(typed) ? 0.8 : 0) + (0.5 * same) / typed.length;
}

const wordsOf = (slug: string) =>
  `${slug.replaceAll('-', ' ')} ${(WORDS as Record<string, string>)[slug] ?? ''}`
    .toLowerCase()
    .split(' ');

/**
 * For a search that found nothing: the icons with a word spelled almost like it, closest first, then
 * those that share the most words with the closest, then whatever looks most like it. Empty only when
 * no icon has a letter or character of it.
 */
export function guessIcons<T>(all: T[], slugOf: (icon: T) => string, query: string) {
  const typed = query
    .normalize('NFKC')
    .toLowerCase()
    .split(/[\s-]+/)
    .filter(Boolean);
  const wrong = (icon: T) => {
    const words = wordsOf(slugOf(icon));
    let least = Infinity;
    for (const one of typed) {
      // a letter says less than a character: `dog` is not a slip for `log`, 爱心 is one for 愛心
      const latin = isLatin(one);
      const allowed = latin
        ? one.length > 6
          ? 2
          : one.length > 3
            ? 1
            : 0
        : one.length > 1
          ? 1
          : 0;
      for (const word of words)
        if (Math.abs(word.length - one.length) <= allowed) {
          const off = distance(one, word);
          if (off <= allowed) least = Math.min(least, off);
        }
    }
    return least;
  };
  const near = all
    .map((icon) => ({ icon, off: wrong(icon) }))
    .filter(({ off }) => off < Infinity)
    .sort((a, b) => a.off - b.off)
    .map(({ icon }) => icon);
  const closest = new Set(near.length ? wordsOf(slugOf(near[0])) : []);
  const related = all
    .filter((icon) => !near.includes(icon))
    .map((icon) => ({ icon, shared: wordsOf(slugOf(icon)).filter((w) => closest.has(w)).length }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .map(({ icon }) => icon);
  const alike = all
    .filter((icon) => !near.includes(icon) && !related.includes(icon))
    .map((icon) => {
      const words = wordsOf(slugOf(icon));
      return {
        icon,
        like: Math.max(0, ...typed.flatMap((one) => words.map((word) => likeness(one, word)))),
      };
    })
    .filter(({ like }) => like > 0)
    .sort((a, b) => b.like - a.like)
    .map(({ icon }) => icon);
  return [...near, ...related, ...alike];
}
