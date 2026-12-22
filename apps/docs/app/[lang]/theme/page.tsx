import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ThemePanel } from '../../../components/theme-panel';
import { isLang, STRINGS } from '../../../lib/i18n';
import { pageMetadata } from '../../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/theme'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/theme', t.theme, t.themeText.replaceAll('`', ''));
}

export default async function Page({ params }: PageProps<'/[lang]/theme'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <main className="theme-page" data-placeholder="theme-panel">
      <ThemePanel
        lang={lang}
        title={t.theme}
        text={t.themeText}
        light={t.light}
        dark={t.dark}
        copy={t.copy}
        copied={t.copied}
      />
    </main>
  );
}
