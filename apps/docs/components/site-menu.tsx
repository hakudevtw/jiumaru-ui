'use client';
import { ChevronDownIcon, MenuIcon } from '@jiumaru-ui/icons';
import {
  Button,
  DialogTitle,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTrigger,
} from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { REPO_URL } from '../lib/repo';
import { showCurrent } from '../lib/show-current';
import { ButtonLink } from './button-link';
import { GitHubMark } from './github-mark';
import { LanguageMenu } from './language-menu';
import { ModeSwitch } from './mode-switch';
import { chartPages, examplePages, guidePages, PageList } from './sidebar';
import { SiteSearch } from './site-search';

/** Everything the header and sidebar hold, behind one button on narrow screens. */
export function SiteMenu({
  lang,
  dark,
  onDarkChange,
}: {
  lang: Lang;
  dark: boolean;
  onDarkChange: (dark: boolean) => void;
}) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isHere = (page: string) => path.startsWith(`/${lang}/${page}`);
  // the ones the header keeps in a menu, with what is under each
  const groups = [
    { id: 'guides', label: GUIDE[lang].guides, pages: guidePages(lang) },
    { id: 'charts', label: t.charts, pages: chartPages(lang) },
    { id: 'examples', label: t.examples, pages: examplePages(lang) },
  ];
  const hereGroup = groups.find(({ pages }) => pages.some(([page]) => isHere(page)))?.id;
  // one at a time: opening one closes the other
  const [shown, setShown] = useState<string>();
  // a picked link or search result changes the page, and the menu gets out of the way
  useEffect(() => setOpen(false), [path]);
  // and at once, not under the wait for a slow one: a language is picked outside the list
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener('route-start', close);
    return () => window.removeEventListener('route-start', close);
  }, []);
  // it opens scrolled to where you are, once the sheet has been laid out
  const list = useCallback((node: HTMLElement | null) => {
    if (node) requestAnimationFrame(() => showCurrent(node));
  }, []);

  const link = (page: string, label: string) => (
    <span key={page}>
      <Link
        href={`/${lang}/${page}`}
        aria-current={path === `/${lang}/${page}` ? 'page' : undefined}
      >
        {label}
      </Link>
    </span>
  );
  const group = ({ id, label, pages }: (typeof groups)[number]) => (
    <>
      <span>
        <button
          type="button"
          className="site-menu__group"
          aria-expanded={shown === id}
          data-here={hereGroup === id || undefined}
          onClick={() => setShown(shown === id ? undefined : id)}
        >
          {label}
          <ChevronDownIcon />
        </button>
      </span>
      {shown === id && (
        <div className="site-menu__pages">{pages.map(([page, name]) => link(page, name))}</div>
      )}
    </>
  );

  return (
    <div className="site-menu">
      <Sheet
        open={open}
        onOpenChange={(next) => {
          // it opens on where you are
          if (next) setShown(hereGroup);
          setOpen(next);
        }}
      >
        <SheetTrigger render={<Button variant="ghost" size="sm" aria-label={t.menu} />}>
          <MenuIcon />
        </SheetTrigger>
        <SheetContent closeLabel={t.close}>
          <SheetHeader>
            <DialogTitle>{t.menu}</DialogTitle>
            <SiteSearch lang={lang} onPick={() => setOpen(false)} />
          </SheetHeader>
          {/* a link to the page already open changes no path, so a press on any link closes it */}
          <nav
            ref={list}
            className="sidebar__body"
            onClick={(event) => (event.target as Element).closest('a') && setOpen(false)}
          >
            {group(groups[0])}
            {link('components', t.components)}
            {group(groups[1])}
            {group(groups[2])}
            {link('icons', t.icons)}
            {link('theme', t.theme)}
            {(isHere('components') || chartPages(lang).some(([page]) => isHere(page))) && (
              <PageList lang={lang} />
            )}
          </nav>
          <SheetFooter className="site-menu__tools">
            <LanguageMenu lang={lang} named />
            {/* the theme editor has its own, for its preview */}
            {path !== `/${lang}/theme` && (
              <ModeSwitch dark={dark} onChange={onDarkChange} label={t.dark} />
            )}
            <ButtonLink
              className="site-menu__github"
              variant="ghost"
              size="sm"
              href={REPO_URL}
              label="GitHub"
              newTab
            >
              <GitHubMark />
            </ButtonLink>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
