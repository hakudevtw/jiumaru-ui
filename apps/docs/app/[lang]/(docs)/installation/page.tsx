import { Card, CardTitle } from '@jiumaru-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FrameworkLogo } from '../../../../components/framework-logo';
import { FRAMEWORKS, GUIDE } from '../../../../lib/guide';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/installation'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/installation', t.seoStart, t.seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]/installation'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <div className="page">
      <h1>{STRINGS[lang].start}</h1>
      <p>{GUIDE[lang].frameworks}</p>
      <ul className="component-grid frameworks">
        {FRAMEWORKS.map(({ slug, name }) => (
          <li key={slug}>
            <Link href={`/${lang}/installation/${slug}`}>
              <Card>
                <FrameworkLogo slug={slug} />
                <CardTitle>{name}</CardTitle>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
