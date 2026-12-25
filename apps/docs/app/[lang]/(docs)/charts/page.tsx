import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ComponentGrid } from '../../../../components/component-grid';
import { CHARTS } from '../../../../lib/components';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/charts'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/charts', t.seoCharts, t.seoChartsText);
}

export default async function Page({ params }: PageProps<'/[lang]/charts'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="page">
      <h1>{STRINGS[lang].charts}</h1>
      <ComponentGrid lang={lang} items={CHARTS} />
    </div>
  );
}
