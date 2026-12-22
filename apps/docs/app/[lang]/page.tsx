import { Card, CardDescription, CardTitle, StickyNote, Tape } from '@tegaki-ui/react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PlaceholderTag } from '../../components/placeholder-tag';
import { isLang, STRINGS } from '../../lib/i18n';
import { pageMetadata } from '../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '', 'tegaki-ui', STRINGS[lang].seoHome);
}

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  const entries = [
    ['getting-started', t.start, t.seoStart],
    ['components', t.components, t.seoComponents],
    ['icons', t.icons, t.seoIcons],
  ];
  return (
    <main className="home">
      <section className="hero">
        <div>
          <h1>tegaki-ui</h1>
          <p className="lead">{t.tagline}</p>
          <p>{t.status}</p>
          <div className="row">
            <Link className="sk-btn sk-btn--primary" href={`/${lang}/getting-started`}>
              {t.start}
            </Link>
            <Link className="sk-btn sk-btn--outline" href={`/${lang}/components`}>
              {t.components}
            </Link>
          </div>
        </div>
        <StickyNote>
          <Tape position="top" />
          <h3>tegaki</h3>
          <p lang="ja">手書き</p>
        </StickyNote>
      </section>
      <ul className="component-grid">
        {entries.map(([path, title, text]) => (
          <li key={path}>
            <Link href={`/${lang}/${path}`}>
              <Card>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{text}</CardDescription>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      <h2>
        {t.principles} <PlaceholderTag lang={lang} />
      </h2>
      <p>{t.principlesTodo}</p>
    </main>
  );
}
