import type { Metadata } from 'next';
import { LANGS, type Lang } from './i18n';

/** Title, description and links to the same page in the other languages. */
export const pageMetadata = (
  lang: Lang,
  path: string,
  title: string,
  description: string,
): Metadata => ({
  title,
  description,
  alternates: {
    canonical: `/${lang}${path}`,
    languages: {
      ...Object.fromEntries(LANGS.map((l) => [l, `/${l}${path}`])),
      // where a reader of none of these goes, as public/index.html does
      'x-default': `/en${path}`,
    },
  },
});
