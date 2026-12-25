import { ArrowLeftIcon, ArrowRightIcon } from '@jiumaru-ui/icons';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { ButtonLink } from '../../../../../components/button-link';
import { Callout } from '../../../../../components/callout';
import { CodeBlock } from '../../../../../components/code-block';
import { CopyPage } from '../../../../../components/copy-page';
import { InlineCode } from '../../../../../components/inline-code';
import { Example } from '../../../../../components/example';
import { CHARTS, COMPONENTS } from '../../../../../lib/components';
import { TITLES } from '../../../../../lib/example-titles';
import { EXAMPLES, TRANSLATED } from '../../../../../lib/examples';
import { GUIDANCE } from '../../../../../lib/guidance';
import { PLAYGROUNDS } from '../../../../../lib/playgrounds';
import { isLang, STRINGS } from '../../../../../lib/i18n';
import { componentMarkdown } from '../../../../../lib/markdown';
import { Playground } from '../../../../../components/playground';
import { PropsTable } from '../../../../../components/props-table';
import { pageMetadata } from '../../../../../lib/seo';
import { exampleSource, importedNames } from '../../../../../lib/source';
import { Heading } from '../../../../../components/heading';

export const generateStaticParams = () => [...COMPONENTS, ...CHARTS].map(({ slug }) => ({ slug }));
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/components/[slug]'>): Promise<Metadata> {
  const { lang, slug } = await params;
  const component = [...COMPONENTS, ...CHARTS].find((c) => c.slug === slug);
  if (!isLang(lang) || !component) return {};
  return pageMetadata(
    lang,
    `/components/${slug}`,
    `${component.name} – ${STRINGS[lang].seoComponents}`,
    STRINGS[lang].seoComponent
      .replace('{name}', component.name)
      .replace('{text}', component.text[lang]),
  );
}

export default async function Page({ params }: PageProps<'/[lang]/components/[slug]'>) {
  const { lang, slug } = await params;
  const list = CHARTS.some((c) => c.slug === slug) ? CHARTS : COMPONENTS;
  const index = list.findIndex((c) => c.slug === slug);
  const component = list[index];
  if (!isLang(lang) || !component) notFound();
  const t = STRINGS[lang];
  const [main, ...rest] = EXAMPLES[slug];
  const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
  const imports = (['chart', 'react'] as const)
    .map((pkg) => [pkg, importedNames(sources, pkg).join(', ')])
    .filter(([, names]) => names)
    .map(([pkg, names]) => `import { ${names} } from '@jiumaru-ui/${pkg}';`)
    .join('\n');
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
  const step = (other: (typeof COMPONENTS)[number] | undefined, label: string, icon: ReactNode) =>
    other && (
      <ButtonLink
        href={`/${lang}/components/${other.slug}`}
        variant="outline"
        size="sm"
        label={`${label}: ${other.name}`}
      >
        {icon}
      </ButtonLink>
    );
  return (
    <div className="doc">
      <article>
        <div className="doc-head">
          <h1>{component.name}</h1>
          <div className="doc-head__actions">
            <CopyPage
              text={await componentMarkdown(slug)}
              label={t.copyPage}
              hint={t.copyPageHint}
              done={t.copied}
            />
            {step(list[index - 1], t.prev, <ArrowLeftIcon />)}
            {step(list[index + 1], t.next, <ArrowRightIcon />)}
          </div>
        </div>
        <p className="lead">{component.text[lang]}</p>
        {PLAYGROUNDS.includes(slug) ? (
          <Playground slug={slug} lang={lang} copy={t.copy} copied={t.copied} />
        ) : (
          <Example slug={slug} name={main} t={t} lang={lang} />
        )}

        <Heading id="when">{t.whenUse}</Heading>
        <div className="callouts">
          <Callout tone="use" title={t.goodFor}>
            <InlineCode text={GUIDANCE[slug].use[lang]} />
          </Callout>
          <Callout tone="avoid" title={t.badFor}>
            <InlineCode text={GUIDANCE[slug].avoid[lang]} />
          </Callout>
        </div>

        <Heading id="install">{t.install}</Heading>
        <p>{t.installNote}</p>
        <CodeBlock code={imports} copy={t.copy} copied={t.copied} />

        {rest.length > 0 && <Heading id="examples">{t.examples}</Heading>}
        {rest.map((key) => (
          <section key={key}>
            <Heading as="h3" id={key}>
              {TITLES[key].title[lang]}
            </Heading>
            {TITLES[key].note && (
              <p>
                <InlineCode text={TITLES[key].note[lang]} />
              </p>
            )}
            <Example
              slug={slug}
              name={key}
              t={t}
              lang={TRANSLATED.includes(slug) || key === 'banner' ? lang : undefined}
            />
          </section>
        ))}

        <Heading id="props">{t.api}</Heading>
        <PropsTable slug={slug} lang={lang} />

        <nav className="pager">
          {neighbour(list[index - 1], t.prev)}
          {neighbour(list[index + 1], t.next)}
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
