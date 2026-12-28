import { notFound } from 'next/navigation';
import { SiteFooter, type FooterLayout } from '../../../components/site-footer';
import { isLang } from '../../../lib/i18n';

export const metadata = { robots: { index: false } };

const LAYOUTS: FooterLayout[] = ['peek', 'says', 'note'];

/** Three footers to choose from. Goes once one is chosen. */
export default async function Page({ params }: PageProps<'/[lang]/footer-draft'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <main className="footer-draft">
      {LAYOUTS.map((layout, i) => (
        <section key={layout}>
          <h2>{'ABC'[i]}</h2>
          <SiteFooter lang={lang} layout={layout} />
        </section>
      ))}
    </main>
  );
}
