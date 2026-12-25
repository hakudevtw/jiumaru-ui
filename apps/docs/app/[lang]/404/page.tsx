import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/tooltip.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../components/button-link';
import { isLang, STRINGS } from '../../../lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/404'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: STRINGS[lang].lostTitle, robots: { index: false } };
}

/**
 * Built as <lang>/404.html, which Cloudflare serves for any address under /<lang> that is not there.
 * Other addresses, and `next dev`, come here through global-not-found.tsx.
 */
export default async function Page({ params }: PageProps<'/[lang]/404'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = STRINGS[lang];
  return (
    <main className="lost">
      <div className="sk-tooltip hero__hello lost__says" data-rough="2">
        <h1>{t.lost}</h1>
        <span className="sk-tooltip__arrow" data-side="top" aria-hidden="true" />
      </div>
      <span className="lost__mascot" aria-hidden="true" />
      <ButtonLink variant="outline" href={`/${lang}`}>
        {t.backHome}
      </ButtonLink>
    </main>
  );
}
