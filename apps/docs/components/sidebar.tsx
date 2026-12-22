'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { COMPONENTS, GROUPS } from '../lib/components';
import { STRINGS, type Lang } from '../lib/i18n';

export function Sidebar({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  );
  return (
    <nav className="sidebar" data-open={open || undefined}>
      <button type="button" className="sidebar__menu" onClick={() => setOpen(!open)}>
        ☰ {t.menu}
      </button>
      <div className="sidebar__body" onClick={() => setOpen(false)}>
        {link(`/${lang}/getting-started`, t.start)}
        {link(`/${lang}/components`, t.components)}
        {GROUPS.map((group) => (
          <div key={group}>
            <p>{t.groups[group]}</p>
            {COMPONENTS.filter((c) => c.group === group).map((c) => (
              <span key={c.slug}>{link(`/${lang}/components/${c.slug}`, c.name)}</span>
            ))}
          </div>
        ))}
      </div>
    </nav>
  );
}
