import type { Lang } from './i18n';
import words from './demo-words.json';

const COLUMN = { 'zh-Hant': 0, ja: 1, ko: 2 } as const;

/** The wording of the top previews, keyed by the English. `badge:New` reads "New" in English. */
export const say = (lang: Lang) => (key: string) =>
  lang === 'en' ? key.replace(/^\w+:/, '') : (words as Record<string, string[]>)[key][COLUMN[lang]];
export type Say = ReturnType<typeof say>;
