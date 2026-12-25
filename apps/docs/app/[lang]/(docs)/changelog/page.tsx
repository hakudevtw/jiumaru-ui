import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Heading } from '../../../../components/heading';
import { InlineCode } from '../../../../components/inline-code';
import { MascotSays } from '../../../../components/lost';
import { CHANGELOG, RELEASES } from '../../../../lib/changelog';
import { COMPONENTS } from '../../../../lib/components';
import { isLang } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/changelog'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/changelog', CHANGELOG[lang].title, CHANGELOG[lang].intro);
}

export default async function Page({ params }: PageProps<'/[lang]/changelog'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = CHANGELOG[lang];
  return (
    <div className="page">
      <h1>{t.title}</h1>
      <p className="lead">{t.intro}</p>
      {RELEASES.length === 0 && (
        <div className="changelog-none">
          <MascotSays title={t.empty} text={t.emptyText} />
        </div>
      )}
      {RELEASES.map(({ version, date, notes }) => {
        const added = COMPONENTS.filter((c) => c.since === version);
        return (
          <section key={version}>
            <Heading id={`v${version}`}>{version}</Heading>
            <p>
              <time dateTime={date}>{date}</time>
            </p>
            {added.length > 0 && (
              <p>
                {t.added}
                {added.map((c) => (
                  <span key={c.slug}>
                    {' '}
                    <Link href={`/${lang}/components/${c.slug}`}>{c.name}</Link>
                  </span>
                ))}
              </p>
            )}
            {notes && (
              <ul>
                {notes[lang].map((note) => (
                  <li key={note}>
                    <InlineCode text={note} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
}
