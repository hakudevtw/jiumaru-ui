import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Example } from '../../../../components/example';
import { Heading } from '../../../../components/heading';
import { Toc } from '../../../../components/toc';
import { BLOCKS } from '../../../../lib/blocks';
import { isLang, STRINGS } from '../../../../lib/i18n';
import { pageMetadata } from '../../../../lib/seo';

const NAMES = ['login', 'settings', 'order'] as const;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/examples'>): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return pageMetadata(lang, '/examples', BLOCKS[lang].title, BLOCKS[lang].intro);
}

export default async function Page({ params }: PageProps<'/[lang]/examples'>) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = BLOCKS[lang];
  return (
    <div className="doc">
      <article className="page">
        <h1>{t.title}</h1>
        <p className="lead">{t.intro}</p>
        {NAMES.map((name) => (
          <section key={name}>
            <Heading id={name}>{t[name]}</Heading>
            <Example slug={`block-${name}`} name="basic" t={STRINGS[lang]} lang={lang} />
          </section>
        ))}
      </article>
      <Toc lang={lang} items={NAMES.map((id) => ({ id, label: t[id] }))} />
    </div>
  );
}
