import { Card, CardDescription, CardTitle } from '@tegaki-ui/react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ThemePanel } from '../../components/theme-panel';
import { COMPONENTS } from '../../lib/components';
import { isLang, STRINGS } from '../../lib/i18n';

export default async function Page({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <>
      <h1>tegaki-ui</h1>
      <p>{t.tagline}</p>
      <p>{t.status}</p>
      <h2>{t.theme}</h2>
      <p>{t.themeText}</p>
      <ThemePanel light={t.light} dark={t.dark} copy={t.copyCss} />
      <h2>{t.fonts}</h2>
      <p>{t.fontsText}</p>
      <h2>{t.components}</h2>
      <ul className="component-grid">
        {COMPONENTS.map((c) => (
          <li key={c.slug}>
            <Link href={`/${lang}/components/${c.slug}`}>
              <Card>
                <CardTitle>{c.name}</CardTitle>
                <CardDescription>{c.text[lang]}</CardDescription>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
      <h2>{t.limits}</h2>
      <ul>
        {t.limitList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
