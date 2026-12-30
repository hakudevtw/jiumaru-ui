import { ComponentBrowser } from '../../../../components/component-browser';
import { Heading } from '../../../../components/heading';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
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
      <ComponentBrowser lang={lang} />
      <Heading id="limits">{t.limits}</Heading>
      <ul>
        {t.limitList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
