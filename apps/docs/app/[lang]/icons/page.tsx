import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IconBrowser } from '../../../components/icon-browser';
import { isLang, STRINGS } from '../../../lib/i18n';
import { REPO_URL } from '../../../lib/repo';
import { pageMetadata } from '../../../lib/seo';

export async function generateMetadata({ params }: PageProps<'/[lang]/icons'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const t = STRINGS[lang];
  return pageMetadata(lang, '/icons', t.seoIcons, t.seoIconsText);
}

export default async function Page({ params }: PageProps<'/[lang]/icons'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <main className="icons-page">
      <IconBrowser lang={lang} />
      <footer className="icons-note">
        {STRINGS[lang].iconNote.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <p>
          {STRINGS[lang].iconWant}{' '}
          <a href={`${REPO_URL}/issues/new?template=request.yml`} target="_blank" rel="noreferrer">
            {STRINGS[lang].iconWantLink}
          </a>
        </p>
      </footer>
    </main>
  );
}
