'use client';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  Separator,
} from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { REPO_URL } from '../lib/repo';
import { readStored, store } from '../lib/storage';
import { ButtonLink } from './button-link';
import { GitHubMark } from './github-mark';
import { LanguageMenu } from './language-menu';
import { ModeSwitch } from './mode-switch';
import { chartPages, examplePages, guidePages } from './sidebar';
import { SiteCommand } from './site-command';
import { SiteMenu } from './site-menu';
import { SiteSearch } from './site-search';
import { spreadFrom } from './spread';
import { useStars } from './use-stars';

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const stars = useStars();
  // switching language renders a new <html>, so the choice has to be put back
  useEffect(() => {
    // light until the switch is used
    const stored = readStored('theme');
    const on = stored === 'dark';
    setDark(on);
    document.documentElement.classList.toggle('dark', on);
  }, [lang]);
  const change = (on: boolean) => {
    store('theme', on ? 'dark' : 'light');
    spreadFrom(document.activeElement, () => {
      // the switch has moved by the time the new page is pictured
      flushSync(() => setDark(on));
      document.documentElement.classList.toggle('dark', on);
    });
  };
  const isHere = (page: string) => path.startsWith(`/${lang}/${page}`);
  const link = (page: string, label: string) => (
    <NavigationMenuItem>
      <NavigationMenuLink active={isHere(page)} render={<Link href={`/${lang}/${page}`} />}>
        {label}
      </NavigationMenuLink>
    </NavigationMenuItem>
  );
  const menu = (label: string, pages: string[][]) => (
    <NavigationMenuItem>
      <NavigationMenuTrigger active={pages.some(([page]) => isHere(page))}>
        {label}
      </NavigationMenuTrigger>
      <NavigationMenuContent className="site-header__guides">
        {pages.map(([page, name]) => (
          <NavigationMenuLink
            key={page}
            active={isHere(page)}
            closeOnClick
            render={<Link href={`/${lang}/${page}`} />}
          >
            {name}
          </NavigationMenuLink>
        ))}
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
  return (
    <header className="site-header">
      <Link href={`/${lang}`} className="site-header__brand">
        <span className="site-header__mascot" aria-hidden="true" />
        JIUMARU UI
      </Link>
      <NavigationMenu aria-label="main" align="center">
        {menu(GUIDE[lang].guides, guidePages(lang))}
        {link('components', t.components)}
        {menu(t.charts, chartPages(lang))}
        {menu(t.examples, examplePages(lang))}
        {link('icons', t.icons)}
        {link('theme', t.theme)}
      </NavigationMenu>
      <div className="site-header__tools">
        <SiteSearch lang={lang} showKey />
        <SiteCommand lang={lang} />
        <Separator orientation="vertical" />
        <ButtonLink
          className="site-header__github"
          variant="ghost"
          size="sm"
          href={REPO_URL}
          label={stars ? `GitHub ★ ${stars}` : 'GitHub'}
          newTab
        >
          <GitHubMark />
          {stars > 0 && (
            <span className="site-header__stars">
              {new Intl.NumberFormat('en', { notation: 'compact' }).format(stars)}
            </span>
          )}
        </ButtonLink>
        <Separator orientation="vertical" />
        <LanguageMenu lang={lang} />
        {/* the theme editor has its own, for its preview: two in sight would leave people guessing */}
        {path !== `/${lang}/theme` && (
          <>
            <Separator orientation="vertical" />
            <ModeSwitch dark={dark} onChange={change} label={t.dark} />
          </>
        )}
        <SiteMenu lang={lang} dark={dark} onDarkChange={change} />
      </div>
    </header>
  );
}
