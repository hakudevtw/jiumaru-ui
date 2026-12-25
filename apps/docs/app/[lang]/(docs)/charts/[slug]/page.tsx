import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '../../../../../components/doc-page';
import { CHARTS } from '../../../../../lib/components';
import { isLang, STRINGS } from '../../../../../lib/i18n';
import { pageMetadata } from '../../../../../lib/seo';

export const generateStaticParams = () => CHARTS.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/charts/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const component = CHARTS.find((c) => c.slug === slug);
  if (!isLang(lang) || !component) return {};
  return pageMetadata(
    lang,
    `/charts/${slug}`,
    `${component.name} – ${STRINGS[lang].seoComponents}`,
    STRINGS[lang].seoComponent
      .replace('{name}', component.name)
      .replace('{text}', component.text[lang]),
  );
}

export default async function Page({ params }: PageProps<'/[lang]/charts/[slug]'>) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  return <DocPage lang={lang} slug={slug} />;
}
