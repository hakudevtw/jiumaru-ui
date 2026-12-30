'use client';
import { SearchIcon } from '@jiumaru-ui/icons';
import { Button, Input } from '@jiumaru-ui/react';
import { useState } from 'react';
import { COMPONENTS, GROUPS } from '../lib/components';
import { STRINGS, type Lang } from '../lib/i18n';
import { ButtonLink } from './button-link';
import { ComponentGrid } from './component-grid';
import { MascotSays } from './lost';

/** Every component by kind, and a box that leaves the ones typed: by name or by what is said of it. */
export function ComponentBrowser({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [query, setQuery] = useState('');
  // spaces and hyphens aside, so `alertdialog` finds Alert Dialog
  const plain = (words: string) => words.toLowerCase().replace(/[\s/-]+/g, '');
  const typed = plain(query);
  const found = COMPONENTS.filter((c) =>
    plain([c.name, c.slug, ...Object.values(c.text)].join('|')).includes(typed),
  );
  return (
    <>
      <div className="component-tools">
        <div className="site-search search component-search">
          <Input
            type="search"
            autoComplete="off"
            aria-label={t.componentSearchLabel}
            placeholder={t.componentSearch}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <SearchIcon className="site-search__icon" />
        </div>
        {/* the kinds, to jump to: the page is long */}
        {!typed && (
          <nav className="group-jump" aria-label={t.components}>
            {GROUPS.map((group) => (
              <ButtonLink
                key={group}
                variant="outline"
                size="sm"
                href={`#${group}`}
                onClick={(event) => {
                  event.preventDefault();
                  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
                  document
                    .getElementById(group)
                    ?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' });
                }}
              >
                {t.groups[group]}
              </ButtonLink>
            ))}
          </nav>
        )}
      </div>
      {found.length === 0 && (
        <div className="icons-none">
          <div role="status">
            <MascotSays title={t.noComponent} text={t.componentSuggest} />
          </div>
          <Button onClick={() => setQuery('')}>{t.allIcons}</Button>
        </div>
      )}
      {GROUPS.map((group) => {
        const items = found.filter((c) => c.group === group);
        return (
          items.length > 0 && (
            <section key={group} id={group}>
              <h2 className="group-title">{t.groups[group]}</h2>
              <ComponentGrid lang={lang} items={items} />
            </section>
          )
        );
      })}
    </>
  );
}
