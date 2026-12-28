'use client';
import { GlobeIcon } from '@jiumaru-ui/icons';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
  Separator,
} from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useState } from 'react';
import { GUIDE } from '../lib/guide';
import { LANG_NAMES, LANGS, STRINGS, type Lang } from '../lib/i18n';
import { REPO_URL } from '../lib/repo';
import { readStored, store } from '../lib/storage';
import { ButtonLink } from './button-link';
import { GitHubMark } from './github-mark';
import { ModeSwitch } from './mode-switch';
import { chartPages, guidePages } from './sidebar';
import { SiteCommand } from './site-command';
import { SiteMenu } from './site-menu';
import { SiteSearch } from './site-search';

/** The search and the section being read, for the same place in another language. */
function currentPlace() {
  const past = [...document.querySelectorAll(':is(h2, h3)[id]')].filter(
    (heading) => heading.getBoundingClientRect().top < 120,
  );
  const section = past.at(-1);
  return window.location.search + (section ? `#${section.id}` : '');
}

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [dark, setDark] = useState(false);
  const [here, setHere] = useState('');
  // switching language renders a new <html>, so the choice has to be put back
  useEffect(() => {
    // nothing stored until the switch is used: the system's setting until then
    const stored = readStored('theme');
    const on = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(on);
    document.documentElement.classList.toggle('dark', on);
  }, [lang]);
  const change = (on: boolean) => {
    setDark(on);
    store('theme', on ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', on);
  };
  const isHere = (page: string) => path.startsWith(`/${lang}/${page}`);
  const sections = [
    ['components', t.components],
    ['icons', t.icons],
    ['theme', t.theme],
  ];
  return (
    <header className="site-header">
      <Link href={`/${lang}`} className="site-header__brand">
        <span className="site-header__mascot" aria-hidden="true" />
        JIUMARU UI
      </Link>
      <NavigationMenu aria-label="main" align="center">
        <NavigationMenuItem>
          <NavigationMenuTrigger active={guidePages(lang).some(([page]) => isHere(page))}>
            {GUIDE[lang].guides}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="site-header__guides">
            {guidePages(lang).map(([page, label]) => (
              <NavigationMenuLink
                key={page}
                active={isHere(page)}
                closeOnClick
                render={<Link href={`/${lang}/${page}`} />}
              >
                {label}
              </NavigationMenuLink>
            ))}
          </NavigationMenuContent>
        </NavigationMenuItem>
        {sections.map(([section, label]) => (
          <Fragment key={section}>
            <NavigationMenuItem>
              <NavigationMenuLink
                active={isHere(section)}
                render={<Link href={`/${lang}/${section}`} />}
              >
                {label}
              </NavigationMenuLink>
            </NavigationMenuItem>
            {section === 'components' && (
              <NavigationMenuItem>
                <NavigationMenuTrigger active={chartPages(lang).some(([page]) => isHere(page))}>
                  {t.charts}
                </NavigationMenuTrigger>
                <NavigationMenuContent className="site-header__guides">
                  {chartPages(lang).map(([page, name]) => (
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
            )}
          </Fragment>
        ))}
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
          label="GitHub"
          newTab
        >
          <GitHubMark />
        </ButtonLink>
        <Separator orientation="vertical" />
        <DropdownMenu onOpenChange={(open) => open && setHere(currentPlace())}>
          <DropdownMenuTrigger
            render={<Button variant="ghost" size="sm" aria-label={t.language} />}
          >
            <GlobeIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="center">
            {LANGS.map((other) => (
              // the same page in the other language
              <DropdownMenuLinkItem
                key={other}
                closeOnClick
                // public/index.html reads it: a choice made here beats the browser's language
                onClick={() => store('lang', other)}
                className="sk-menu__choice"
                aria-current={other === lang ? 'true' : undefined}
                render={
                  <Link href={path.replace(`/${lang}`, `/${other}`) + here} hrefLang={other} />
                }
              >
                <span lang={other}>{LANG_NAMES[other]}</span>
                {/* the tick of the menu's own choice items, on what stays a link */}
                {other === lang && <span className="sk-menu__tick" aria-hidden="true" />}
              </DropdownMenuLinkItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        {/* the theme editor has its own, for its preview: two in sight would leave people guessing */}
        {path !== `/${lang}/theme` && (
          <>
            <Separator orientation="vertical" />
            <ModeSwitch dark={dark} onChange={change} label={t.dark} />
          </>
        )}
        <SiteMenu
          lang={lang}
          sections={[...sections.slice(0, 1), ...chartPages(lang), ...sections.slice(1)]}
        />
      </div>
    </header>
  );
}
