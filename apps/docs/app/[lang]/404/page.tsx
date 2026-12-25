import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ButtonLink } from '../../../components/button-link';
import { Lost } from '../../../components/lost';
import { isLang, STRINGS } from '../../../lib/i18n';

export async function generateMetadata({ params }: PageProps<'/[lang]/404'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return { title: STRINGS[lang].lost, robots: { index: false } };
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
    <Lost title={t.lost} text={t.lostText}>
      <ButtonLink variant="outline" href={`/${lang}`}>
        {t.backHome}
      </ButtonLink>
    </Lost>
  );
}
