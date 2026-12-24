import type { MetadataRoute } from 'next';
import { COMPONENTS } from '../lib/components';
import { FRAMEWORKS } from '../lib/guide';
import { LANGS } from '../lib/i18n';
import { SITE_URL } from '../lib/site';

const PATHS = [
  '',
  '/installation',
  ...FRAMEWORKS.map(({ slug }) => `/installation/${slug}`),
  '/components',
  ...COMPONENTS.map(({ slug }) => `/components/${slug}`),
  '/icons',
  '/theme',
  '/performance',
  '/changelog',
];

export const dynamic = 'force-static';

/** Every page in every language, each naming its other languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) => {
    const languages = Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`]));
    return LANGS.map((lang) => ({ url: languages[lang], alternates: { languages } }));
  });
}
