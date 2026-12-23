'use client';
import { ExternalLinkIcon, MenuIcon } from '@jiumaru-ui/icons';
import {
  Button,
  DialogTitle,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTrigger,
} from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import { REPO_URL } from '../lib/repo';
import { ComponentLinks } from './sidebar';
import { SiteSearch } from './site-search';

/** Everything the header and sidebar hold, behind one button on narrow screens. */
export function SiteMenu({ lang, sections }: { lang: Lang; sections: string[][] }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [open, setOpen] = useState(false);
  // a picked link or search result changes the page, and the menu gets out of the way
  useEffect(() => setOpen(false), [path]);
  return (
    <div className="site-menu">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger render={<Button variant="ghost" size="sm" aria-label={t.menu} />}>
          <MenuIcon />
        </SheetTrigger>
        <SheetContent closeLabel={t.close}>
          <SheetHeader>
            <DialogTitle>{t.menu}</DialogTitle>
            <SiteSearch lang={lang} onPick={() => setOpen(false)} />
          </SheetHeader>
          <nav className="sidebar__body" onClick={() => setOpen(false)}>
            {sections
              .filter(([section]) => section !== 'installation')
              .map(([section, label]) => (
                <span key={section}>
                  <Link
                    href={`/${lang}/${section}`}
                    aria-current={path === `/${lang}/${section}` ? 'page' : undefined}
                  >
                    {label}
                  </Link>
                </span>
              ))}
            <span>
              <a href={REPO_URL} target="_blank" rel="noreferrer">
                GitHub
                <ExternalLinkIcon className="external" />
              </a>
            </span>
            <ComponentLinks lang={lang} />
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}
