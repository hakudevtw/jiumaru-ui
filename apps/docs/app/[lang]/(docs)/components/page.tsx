import { Heading } from '../../../../components/heading';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../../components/button-link';
import { ComponentGrid } from '../../../../components/component-grid';
import { COMPONENTS, GROUPS } from '../../../../lib/components';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/components'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/components', t.seoComponents, t.seoComponentsText);
}

export default async function Page({ params }: PageProps<'/[lang]/components'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <div className="page">
      <h1>{t.components}</h1>
      {/* a phone only: the kinds in a row to jump to, as the page is long there */}
      <nav className="group-jump" aria-label={t.components}>
        {GROUPS.map((group) => (
          <ButtonLink key={group} variant="outline" size="sm" href={`#${group}`}>
            {t.groups[group]}
          </ButtonLink>
        ))}
      </nav>
      {GROUPS.map((group) => (
        <section key={group} id={group}>
          <h2 className="group-title">{t.groups[group]}</h2>
          <ComponentGrid lang={lang} items={COMPONENTS.filter((c) => c.group === group)} />
        </section>
      ))}
      <Heading id="limits">{t.limits}</Heading>
      <ul>
        {t.limitList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
