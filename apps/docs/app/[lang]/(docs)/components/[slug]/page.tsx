import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DocPage } from '../../../../../components/doc-page';
import { Breadcrumbs } from '../../../../../components/json-ld';
import { COMPONENTS } from '../../../../../lib/components';
import { isLang, STRINGS } from '../../../../../lib/i18n';
import { pageMetadata } from '../../../../../lib/seo';

export const generateStaticParams = () => COMPONENTS.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/components/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const component = COMPONENTS.find((c) => c.slug === slug);
  if (!isLang(lang) || !component) return {};
  return pageMetadata(
    lang,
    `/components/${slug}`,
    `${component.name} – ${STRINGS[lang].seoComponents}`,
    STRINGS[lang].seoComponent
      .replace('{name}', component.name)
      .replace('{text}', component.text[lang]),
  );
}

export default async function Page({ params }: PageProps<'/[lang]/components/[slug]'>) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const name = COMPONENTS.find((c) => c.slug === slug)?.name ?? slug;
  return (
    <>
      <Breadcrumbs
        lang={lang}
        trail={[
          [STRINGS[lang].components, '/components'],
          [name, `/components/${slug}`],
        ]}
      />
      <DocPage lang={lang} slug={slug} />
    </>
  );
}
