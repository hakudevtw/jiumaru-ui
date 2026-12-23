'use client';
import '@jiumaru-ui/core/selected.css';
import { Separator } from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COMPONENTS, GROUPS } from '../lib/components';
import { STRINGS, type Lang } from '../lib/i18n';

export function ComponentLinks({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  return GROUPS.map((group) => (
    <div key={group}>
      <p>{t.groups[group]}</p>
      {COMPONENTS.filter((c) => c.group === group).map((c) => {
        const href = `/${lang}/components/${c.slug}`;
        return (
          <span key={c.slug}>
            <Link href={href} aria-current={path === href ? 'page' : undefined}>
              {c.name}
            </Link>
          </span>
        );
      })}
    </div>
  ));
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
