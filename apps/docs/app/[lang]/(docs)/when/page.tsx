import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Heading } from '../../../../components/heading';
import { Toc } from '../../../../components/toc';
import { isLang } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';
import { WHEN } from '../../../../lib/when';

export async function generateMetadata({ params }: PageProps<'/[lang]/when'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/when', WHEN[lang].title, WHEN[lang].intro);
}

export default async function Page({ params }: PageProps<'/[lang]/when'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = WHEN[lang];
  const sections = [
    { id: 'yes', label: t.yes, list: t.yesList },
    { id: 'no', label: t.no, list: t.noList },
  ];
  return (
    <div className="doc">
      <article className="page">
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        {sections.map(({ id, label, list }) => (
          <section key={id}>
            <Heading id={id}>{label}</Heading>
            <ul>
              {list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
        <Heading id="how">{t.how}</Heading>
        <p>{t.howText}</p>
      </article>
      <Toc lang={lang} items={[...sections, { id: 'how', label: t.how }]} />
    </div>
  );
}
