'use client';
import '@jiumaru-ui/core/sidebar.css';
import { Badge, Separator } from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useRef } from 'react';
import { WHEN } from '../lib/when';
import { BLOCKS } from '../lib/blocks';
import { SHOWCASE } from '../lib/showcase';
import { CHANGELOG } from '../lib/changelog';
import { CHARTS, COMPONENTS, GROUPS, isNew, sectionOf, type Component } from '../lib/components';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { LICENSE_PAGE } from '../lib/license';
import { showCurrent } from '../lib/show-current';

/** The two kinds under Charts in the header. */
export const chartPages = (lang: Lang) => [
  ['charts', STRINGS[lang].dataCharts],
  ['mermaid', 'Mermaid'],
];

/** The pages that are read, not looked up. */
export const guidePages = (lang: Lang) => [
  ['installation', STRINGS[lang].start],
  ['when', WHEN[lang].title],
  ['performance', GUIDE[lang].performance],
  ['changelog', CHANGELOG[lang].title],
  ['license', LICENSE_PAGE[lang].title],
];

/** The pages to look around in, under Examples in the header. */
export const examplePages = (lang: Lang) => [
  ['examples', BLOCKS[lang].title],
  ['showcase', SHOWCASE[lang].title],
];

/** The pages of the section being read: the components, or the charts. */
export function PageList({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  // each section lists its own pages; the header goes between them
  const charts = chartPages(lang).some(([page]) => path.startsWith(`/${lang}/${page}`));
  const lists: [string, Component[]][] = charts
    ? [['', CHARTS]]
    : GROUPS.map((group) => [t.groups[group], COMPONENTS.filter((c) => c.group === group)]);
  const components = lists.map(([title, items]) => (
    <Fragment key={title}>
      {title && <h3>{title}</h3>}
      {items.map((c) => {
        const href = `/${lang}/${sectionOf(c.slug)}/${c.slug}`;
        return (
          <span key={c.slug}>
            <Link href={href} aria-current={path === href ? 'page' : undefined}>
              {c.name}
            </Link>
            {isNew(c) && <Badge variant="secondary">New</Badge>}
          </span>
        );
      })}
    </Fragment>
  ));
  return (
    <div>
      <h2>{charts ? t.charts : t.components}</h2>
      {components}
      {charts && (
        <span>
          <Link
            href={`/${lang}/mermaid`}
            aria-current={path === `/${lang}/mermaid` ? 'page' : undefined}
          >
            Mermaid
          </Link>
        </span>
      )}
    </div>
  );
}

function ComponentLinks({ lang }: { lang: Lang }) {
  const path = usePathname();
  return (
    <>
      {[
        { title: GUIDE[lang].guides, pages: guidePages(lang) },
        { title: STRINGS[lang].examples, pages: examplePages(lang) },
      ].map(({ title, pages }) => (
        <div key={title}>
          <h2>{title}</h2>
          {pages.map(([section, label]) => {
            const href = `/${lang}/${section}`;
            return (
              <span key={section}>
                <Link href={href} aria-current={path.startsWith(href) ? 'page' : undefined}>
                  {label}
                </Link>
              </span>
            );
          })}
        </div>
      ))}
      <PageList lang={lang} />
    </>
  );
}

export function Sidebar({ lang }: { lang: Lang }) {
  const path = usePathname();
  const body = useRef<HTMLDivElement>(null);
  useEffect(() => showCurrent(body.current), [path]);
  return (
    <nav className="sidebar">
      <div className="sidebar__scroll">
        <div ref={body} className="sidebar__body">
          <ComponentLinks lang={lang} />
        </div>
      </div>
      <Separator orientation="vertical" className="sidebar__edge" aria-hidden="true" />
    </nav>
  );
}
