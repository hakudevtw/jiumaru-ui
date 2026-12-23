'use client';
import { ExternalLinkIcon, GlobeIcon } from '@tegaki-ui/icons';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '@tegaki-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LANG_NAMES, LANGS, STRINGS, type Lang } from '../lib/i18n';
import { REPO_URL } from '../lib/repo';
import { SiteMenu } from './site-menu';
import { SiteSearch } from './site-search';

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [dark, setDark] = useState(false);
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
  const sections = [
    ['getting-started', t.start],
    ['components', t.components],
    ['icons', t.icons],
    ['theme', t.theme],
  ];
  return (
    <header className="site-header">
      <Link href={`/${lang}`} className="site-header__brand">
        tegaki-ui
      </Link>
      <nav aria-label="main">
        {sections.map(([section, label]) => (
          <Link
            key={section}
            href={`/${lang}/${section}`}
            aria-current={path.startsWith(`/${lang}/${section}`) ? 'page' : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="site-header__tools">
        <SiteSearch lang={lang} />
        <a className="site-header__github" href={REPO_URL} target="_blank" rel="noreferrer">
          GitHub
          <ExternalLinkIcon className="external" />
        </a>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="sm" aria-label={t.language} />}
          >
            <GlobeIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {LANGS.map((other) => (
              // the same page in the other language
              <DropdownMenuLinkItem
                key={other}
                closeOnClick
                aria-current={other === lang ? 'true' : undefined}
                render={<Link href={path.replace(`/${lang}`, `/${other}`)} hrefLang={other} />}
              >
                <span lang={other}>{LANG_NAMES[other]}</span>
              </DropdownMenuLinkItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <Button size="sm" onClick={toggle} data-placeholder="theme-toggle">
          {dark ? t.light : t.dark}
        </Button>
        <SiteMenu lang={lang} sections={sections} />
      </div>
    </header>
  );
}
