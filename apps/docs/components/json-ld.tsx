import type { Lang } from '../lib/i18n';
import { SITE_URL } from '../lib/site';

/** What the page is, in schema.org's words, for search engines and assistants. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // `<` is escaped so that no text can close the script
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(
          /</g,
          '\\u003c',
        ),
      }}
    />
  );
}

/** The way to a page: each step is its name and its path after the language. */
export function Breadcrumbs({ lang, trail }: { lang: Lang; trail: [string, string][] }) {
  return (
    <JsonLd
      data={{
        '@type': 'BreadcrumbList',
        itemListElement: trail.map(([name, path], i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name,
          item: `${SITE_URL}/${lang}${path}`,
        })),
      }}
    />
  );
}
