'use client';
import { ChevronDownIcon, GlobeIcon } from '@jiumaru-ui/icons';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLinkItem,
  DropdownMenuTrigger,
} from '@jiumaru-ui/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { LANG_NAMES, LANGS, STRINGS, type Lang } from '../lib/i18n';
import { store } from '../lib/storage';

/** The search and the section being read, for the same place in another language. */
function currentPlace() {
  const past = [...document.querySelectorAll(':is(h2, h3)[id]')].filter(
    (heading) => heading.getBoundingClientRect().top < 120,
  );
  const section = past.at(-1);
  return window.location.search + (section ? `#${section.id}` : '');
}

/** The same page in another language. `named`: framed, with the current language written on it. */
export function LanguageMenu({ lang, named }: { lang: Lang; named?: boolean }) {
  const t = STRINGS[lang];
  const path = usePathname();
  const [here, setHere] = useState('');
  return (
    // from the footer it opens the page at its top: the place being read is the end of it
    <DropdownMenu onOpenChange={(open) => open && !named && setHere(currentPlace())}>
      <DropdownMenuTrigger
        render={
          <Button
            variant={named ? 'outline' : 'ghost'}
            size="sm"
            aria-label={named ? `${t.language} ${LANG_NAMES[lang]}` : t.language}
          />
        }
      >
        <GlobeIcon />
        {named && (
          <>
            {LANG_NAMES[lang]}
            <ChevronDownIcon />
          </>
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align={named ? 'start' : 'center'}>
        {LANGS.map((other) => (
          <DropdownMenuLinkItem
            key={other}
            closeOnClick
            // public/index.html reads it: a choice made here beats the browser's language
            onClick={() => store('lang', other)}
            className="sk-menu__choice"
            aria-current={other === lang ? 'true' : undefined}
            render={<Link href={path.replace(`/${lang}`, `/${other}`) + here} hrefLang={other} />}
          >
            <span lang={other}>{LANG_NAMES[other]}</span>
            {/* the tick of the menu's own choice items, on what stays a link */}
            {other === lang && <span className="sk-menu__tick" aria-hidden="true" />}
          </DropdownMenuLinkItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
