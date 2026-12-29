import { Fragment } from 'react';
import { ArrowLeftIcon, ArrowRightIcon, ExternalLinkIcon } from '@jiumaru-ui/icons';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ButtonLink } from './button-link';
import { Callout } from './callout';
import { CodeBlock } from './code-block';
import { CHART_GUIDES } from '../lib/chart-guides';
import { OVERLAY_GUIDES } from '../lib/overlay-guides';
import { CopyPage } from './copy-page';
import { InlineCode } from './inline-code';
import { Example } from './example';
import { CHARTS, COMPONENTS, sectionOf, type Component } from '../lib/components';
import { TITLES } from '../lib/example-titles';
import { EXAMPLES, TRANSLATED } from '../lib/examples';
import { GUIDANCE } from '../lib/guidance';
import { PLAYGROUNDS } from '../lib/playgrounds';
import { STRINGS, type Lang } from '../lib/i18n';
import { componentMarkdown } from '../lib/markdown';
import { Playground } from './playground';
import { Toc } from './toc';
import { PropsTable } from './props-table';
import { exampleSource, importedNames } from '../lib/source';
import { Heading } from './heading';

/** The page of one component or chart. */
export async function DocPage({ lang, slug }: { lang: Lang; slug: string }) {
  const section = sectionOf(slug);
  const list = section === 'charts' ? CHARTS : COMPONENTS;
  const index = list.findIndex((c) => c.slug === slug);
  const component = list[index];
  if (!component) notFound();
  const t = STRINGS[lang];
  const [main, ...rest] = EXAMPLES[slug];
  const sources = await Promise.all(EXAMPLES[slug].map((key) => exampleSource(slug, key)));
  const imports = (['chart', 'react'] as const)
    .map((pkg) => [pkg, importedNames(sources, pkg).join(', ')])
    .filter(([, names]) => names)
    .map(([pkg, names]) => `import { ${names} } from '@jiumaru-ui/${pkg}';`)
    .join('\n');
  const guide = CHART_GUIDES[slug] ?? OVERLAY_GUIDES[slug] ?? [];
  const toc = [
    { id: 'when', label: t.whenUse },
    ...guide.map(({ id, title }) => ({ id, label: title[lang] })),
    { id: 'install', label: t.install },
    ...(rest.length ? [{ id: 'examples', label: t.examples }] : []),
    ...rest.map((key) => ({ id: key, label: TITLES[key].title[lang], sub: true })),
    { id: 'props', label: t.api },
  ];
  const neighbour = (other: Component | undefined, label: string) =>
    other ? (
      <Link href={`/${lang}/${section}/${other.slug}`}>
        <small>{label}</small>
        {other.name}
      </Link>
    ) : (
      <span />
    );
  const step = (other: Component | undefined, label: string, back = false) =>
    other && (
      <ButtonLink
        href={`/${lang}/${section}/${other.slug}`}
        variant="outline"
        size="sm"
        label={`${label}: ${other.name}`}
        sparkLeft={back}
      >
        {back ? <ArrowLeftIcon /> : <ArrowRightIcon />}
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
            {step(list[index - 1], t.prev, true)}
            {step(list[index + 1], t.next)}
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

        {guide.map(({ id, title, items, links }) => (
          <section key={id}>
            <Heading id={id}>{title[lang]}</Heading>
            <ul>
              {items[lang].map((item) => (
                <li key={item}>
                  <InlineCode text={item} />
                </li>
              ))}
            </ul>
            {links && (
              <p className="credit-text">
                {links.map(([name, url]) => (
                  <Fragment key={url}>
                    <a href={url} target="_blank" rel="noreferrer">
                      {name}
                      <ExternalLinkIcon className="external" />
                    </a>{' '}
                  </Fragment>
                ))}
              </p>
            )}
          </section>
        ))}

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
      <Toc lang={lang} items={toc} />
    </div>
  );
}
