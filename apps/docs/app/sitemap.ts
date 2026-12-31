import type { MetadataRoute } from 'next';
import { RELEASES } from '../lib/changelog';
import { CHARTS, COMPONENTS } from '../lib/components';
import { FRAMEWORKS } from '../lib/guide';
import { LANGS } from '../lib/i18n';
import { SITE_URL } from '../lib/site';

const PATHS = [
  '',
  '/installation',
  ...FRAMEWORKS.map(({ slug }) => `/installation/${slug}`),
  '/components',
  ...COMPONENTS.map(({ slug }) => `/components/${slug}`),
  '/charts',
  ...CHARTS.map(({ slug }) => `/charts/${slug}`),
  '/icons',
  '/theme',
  '/performance',
  '/when',
  '/examples',
  '/showcase',
  // an empty page until something is released
  ...(RELEASES.length ? ['/changelog'] : []),
  '/license',
  '/mermaid',
];

export const dynamic = 'force-static';

/** Every page in every language, each naming its other languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) => {
    const urls = Object.fromEntries(LANGS.map((l) => [l, `${SITE_URL}/${l}${path}`]));
    const languages = { ...urls, 'x-default': urls.en };
    return LANGS.map((lang) => ({ url: urls[lang], alternates: { languages } }));
  });
}
