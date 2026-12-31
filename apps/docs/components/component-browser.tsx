'use client';
import { SearchIcon } from '@jiumaru-ui/icons';
import { Button, Input, Tabs, TabsList, TabsTrigger } from '@jiumaru-ui/react';
import { useState } from 'react';
import { COMPONENTS, GROUPS, type Group } from '../lib/components';
import { STRINGS, type Lang } from '../lib/i18n';
import { ComponentGrid } from './component-grid';
import { MascotSays } from './lost';

/** Not the order on the page: the first kind there looks the same as all of them, so its tab is not
 * the one next to that. */
const TABS = ['all', 'display', 'forms', 'navigation', 'overlays'] as const satisfies (
  | Group
  | 'all'
)[];

/** Every component by kind, tabs that leave one kind, and a box that leaves the ones typed: by name
 * or by what is said of it. */
export function ComponentBrowser({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState<Group | 'all'>('all');
  // spaces and hyphens aside, so `alertdialog` finds Alert Dialog
  const plain = (words: string) => words.toLowerCase().replace(/[\s/-]+/g, '');
  const typed = plain(query);
  const found = COMPONENTS.filter(
    (c) =>
      (kind === 'all' || c.group === kind) &&
      plain([c.name, c.slug, ...Object.values(c.text)].join('|')).includes(typed),
  );
  // what is typed is looked for in every kind
  const search = (words: string) => {
    setQuery(words);
    setKind('all');
  };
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
            onChange={(e) => search(e.target.value)}
          />
          <SearchIcon className="site-search__icon" />
        </div>
        <Tabs
          value={kind}
          onValueChange={(next) => setKind(next as Group | 'all')}
          className="switcher kinds-tabs"
        >
          <TabsList aria-label={t.components}>
            {TABS.map((key) => (
              <TabsTrigger key={key} value={key}>
                {key === 'all' ? t.allKinds : t.groups[key]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      {found.length === 0 && (
        <div className="icons-none">
          <div role="status">
            <MascotSays title={t.noComponent} text={t.componentSuggest} />
          </div>
          <Button onClick={() => search('')}>{t.allIcons}</Button>
        </div>
      )}
      {GROUPS.map((group) => {
        const items = found.filter((c) => c.group === group);
        return (
          items.length > 0 && (
            <section key={group}>
              <h2 className="group-title">{t.groups[group]}</h2>
              <ComponentGrid lang={lang} items={items} />
            </section>
          )
        );
      })}
    </>
  );
}
