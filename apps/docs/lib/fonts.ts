import type { Lang } from './i18n';

/** What each language's pages read; `lang="en"` bits are on every page. */
const FAMILIES: Record<Lang, string[]> = {
  'zh-Hant': ['LXGW+WenKai+Mono+TC:wght@400;700', 'LXGW+WenKai+TC:wght@400;700'],
  en: [],
  ja: ['Klee+One:wght@400;600', 'Yusei+Magic'],
  ko: ['Gowun+Dodum', 'Gamja+Flower'],
};

const sheet = (families: string[]) =>
  `https://fonts.googleapis.com/css2?${['Shantell+Sans:wght@400;500;700', ...families]
    .map((family) => `family=${family}`)
    .join('&')}&display=swap`;

export const fontSheet = (lang: Lang) => sheet(FAMILIES[lang]);

/** The theme page shows every language and every face it offers. */
export const allFontsSheet = sheet([...Object.values(FAMILIES).flat(), 'Gaegu:wght@400;700']);
