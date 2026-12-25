'use client';
import '@jiumaru-ui/core/sidebar.css';
import { Badge, Separator } from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CHANGELOG } from '../lib/changelog';
import { CHARTS, COMPONENTS, GROUPS, isNew, sectionOf, type Component } from '../lib/components';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';

export function ComponentLinks({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const guides = [
    ['installation', t.start],
    ['performance', GUIDE[lang].performance],
    ['changelog', CHANGELOG[lang].title],
  ];
  // each section lists its own pages; the header goes between them
  const lists: [string, Component[]][] = path.startsWith(`/${lang}/charts`)
    ? [[t.charts, CHARTS]]
    : GROUPS.map((group) => [t.groups[group], COMPONENTS.filter((c) => c.group === group)]);
  const components = lists.map(([title, items]) => (
    <div key={title}>
      <h2>{title}</h2>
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
    </div>
  ));
  return (
    <>
      <div>
        <h2>{GUIDE[lang].guides}</h2>
        {guides.map(([section, label]) => {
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
      {components}
    </>
  );
}

export function Sidebar({ lang }: { lang: Lang }) {
  return (
    <nav className="sidebar">
      <div className="sidebar__scroll">
        <div className="sidebar__body">
          <ComponentLinks lang={lang} />
        </div>
      </div>
      <Separator orientation="vertical" className="sidebar__edge" aria-hidden="true" />
    </nav>
  );
}
