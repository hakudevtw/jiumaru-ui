import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Callout } from '../../../../../components/callout';
import { CodeBlock } from '../../../../../components/code-block';
import { InlineCode } from '../../../../../components/inline-code';
import { Example } from '../../../../../components/example';
import { COMPONENTS } from '../../../../../lib/components';
import { TITLES } from '../../../../../lib/example-titles';
import { EXAMPLES } from '../../../../../lib/examples';
import { GUIDANCE } from '../../../../../lib/guidance';
import { PLAYGROUNDS } from '../../../../../lib/playgrounds';
import { isLang, STRINGS } from '../../../../../lib/i18n';
import { Playground } from '../../../../../components/playground';
import { PropsTable } from '../../../../../components/props-table';
import { pageMetadata } from '../../../../../lib/seo';
import { exampleSource, importedNames } from '../../../../../lib/source';

export const generateStaticParams = () => COMPONENTS.map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/components/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const component = COMPONENTS.find((c) => c.slug === slug);
  if (!isLang(lang) || !component) return {};
  return pageMetadata(
    lang,
    `/components/${slug}`,
    `${component.name} – ${STRINGS[lang].seoComponents}`,
    component.text[lang],
  );
}

export default async function Page({ params }: PageProps<'/[lang]/components/[slug]'>) {
  const { lang, slug } = await params;
  const index = COMPONENTS.findIndex((c) => c.slug === slug);
  const component = COMPONENTS[index];
  if (!isLang(lang) || !component) notFound();
  const t = STRINGS[lang];
  const [main, ...rest] = EXAMPLES[slug];
  const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
  const imports = [
    `import { ${importedNames(sources).join(', ')} } from '@tegaki-ui/react';`,
    ...['tokens', ...component.css].map((name) => `import '@tegaki-ui/core/${name}.css';`),
  ].join('\n');
  const toc = [
    ['when', t.whenUse],
    ['install', t.install],
    ...(rest.length ? [['examples', t.examples]] : []),
    ...rest.map((key) => [key, TITLES[key].title[lang]]),
    ['props', t.api],
  ];
  const neighbour = (other: (typeof COMPONENTS)[number] | undefined, label: string) =>
    other ? (
      <Link href={`/${lang}/components/${other.slug}`}>
        <small>{label}</small>
        {other.name}
      </Link>
    ) : (
      <span />
    );
  return (
    <div className="doc">
      <article>
        <h1>{component.name}</h1>
        <p className="lead">{component.text[lang]}</p>
        {PLAYGROUNDS.includes(slug) ? (
          <Playground slug={slug} lang={lang} copy={t.copy} copied={t.copied} />
        ) : (
          <Example slug={slug} name={main} t={t} />
        )}

        <h2 id="when">{t.whenUse}</h2>
        <Callout tone="use" title={t.goodFor}>
          <InlineCode text={GUIDANCE[slug].use[lang]} />
        </Callout>
        <Callout tone="avoid" title={t.badFor}>
          <InlineCode text={GUIDANCE[slug].avoid[lang]} />
        </Callout>

        <h2 id="install">{t.install}</h2>
        <ol className="steps">
          <li>
            <strong>{t.stepImport}</strong>
            <CodeBlock code={imports.split('\n')[0]} copy={t.copy} copied={t.copied} />
          </li>
          <li>
            <strong>{t.stepStyles}</strong>
            <CodeBlock
              code={imports.split('\n').slice(1).join('\n')}
              copy={t.copy}
              copied={t.copied}
            />
          </li>
        </ol>

        {rest.length > 0 && <h2 id="examples">{t.examples}</h2>}
        {rest.map((key) => (
          <section key={key}>
            <h3 id={key}>{TITLES[key].title[lang]}</h3>
            {TITLES[key].note && (
              <p>
                <InlineCode text={TITLES[key].note[lang]} />
              </p>
            )}
            <Example slug={slug} name={key} t={t} />
          </section>
        ))}

        <h2 id="props">{t.api}</h2>
        <PropsTable slug={slug} lang={lang} />

        <nav className="pager">
          {neighbour(COMPONENTS[index - 1], t.prev)}
          {neighbour(COMPONENTS[index + 1], t.next)}
        </nav>
      </article>
      <aside className="toc">
        <p>{t.onThisPage}</p>
        {toc.map(([id, label]) => (
          <a key={id} href={`#${id}`} data-sub={rest.includes(id) || undefined}>
            {label}
          </a>
        ))}
      </aside>
    </div>
  );
}
