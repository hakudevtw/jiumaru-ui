'use client';
import { Button } from '@tegaki-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { COMPONENTS } from '../lib/components';
import { LANG_NAMES, LANGS, STRINGS, type Lang } from '../lib/i18n';

const GROUPS = ['forms', 'display', 'navigation', 'overlays'] as const;

export function SiteNav({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);
  // switching language renders a new <html>, so the choice has to be put back
  useEffect(() => {
    const stored = localStorage.getItem('theme') === 'dark';
    setDark(stored);
    document.documentElement.classList.toggle('dark', stored);
  }, [lang]);
  const toggle = () => {
    setDark(!dark);
    localStorage.setItem('theme', dark ? 'light' : 'dark');
    document.documentElement.classList.toggle('dark', !dark);
  };
  const link = (href: string, label: string) => (
    <Link href={href} aria-current={path === href ? 'page' : undefined}>
      {label}
    </Link>
  );
  return (
    <nav className="site-nav" data-open={open || undefined}>
      <div className="site-nav__top">
        <Link href={`/${lang}`} className="site-nav__brand">
          tegaki-ui
        </Link>
        <button type="button" className="site-nav__menu" onClick={() => setOpen(!open)}>
          ☰<span className="visually-hidden">{t.components}</span>
        </button>
      </div>
      <div className="site-nav__body" onClick={() => setOpen(false)}>
        <div className="site-nav__langs">
          {LANGS.map((other) => (
            // the same page in the other language
            <Link
              key={other}
              href={path.replace(`/${lang}`, `/${other}`)}
              hrefLang={other}
              aria-current={other === lang ? 'true' : undefined}
            >
              {LANG_NAMES[other]}
            </Link>
          ))}
        </div>
        <Button size="sm" onClick={toggle}>
          {dark ? t.light : t.dark}
        </Button>
        {link(`/${lang}/icons`, t.icons)}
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
