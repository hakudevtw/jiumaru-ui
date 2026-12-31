'use client';
import * as icons from '@jiumaru-ui/icons';
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
} from '@jiumaru-ui/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState, type FunctionComponent } from 'react';
import { CHARTS, COMPONENTS, sectionOf, type Component } from '../lib/components';
import { CHANGELOG } from '../lib/changelog';
import { FRAMEWORKS, GUIDE } from '../lib/guide';
import { STRINGS, type Lang } from '../lib/i18n';
import { findIcons } from '../lib/icon-search';
import { iconSlug } from '../lib/icon-slug';
import { LICENSE_PAGE } from '../lib/license';
import { BLOCKS } from '../lib/blocks';
import { SHOWCASE } from '../lib/showcase';
import { GROUPS, KIND_NAMES } from '../lib/mermaid-kinds';

type Entry = {
  name: string;
  /** After `/<lang>`. */
  path: string;
  /** What it is found by, besides its name. */
  words?: string;
  Icon?: FunctionComponent;
};
type Group = { label: string; items: Entry[] };

const ICONS: Entry[] = Object.entries(icons).map(([key, Icon]) => {
  const name = iconSlug(key);
  return { name, path: `/icons?icon=${name}`, Icon };
});

/** The icons for what was typed; none before that, there are too many. */
export const iconEntries = (query: string) =>
  query.trim() ? findIcons(ICONS, (icon) => icon.name, query) : [];

/** `⌘K` on a Mac, `Ctrl K` elsewhere; known only in the browser. */
function useShortcutLabel() {
  const [label, setLabel] = useState('⌘K');
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setLabel('Ctrl K');
  }, []);
  return label;
}

/** The pages and components there are to go to. */
export function siteGroups(lang: Lang): Group[] {
  const t = STRINGS[lang];
  const entry = (c: Component): Entry => ({
    name: c.name,
    path: `/${sectionOf(c.slug)}/${c.slug}`,
    // the slug covers the English name; the summary lets people search in their language
    words: `${c.slug} ${c.text[lang]}`,
  });
  return [
    {
      label: t.pages,
      items: [
        { name: t.start, path: '/installation', words: `${t.install} install` },
        ...FRAMEWORKS.map(({ slug, name }) => ({
          name,
          path: `/installation/${slug}`,
          words: `${t.install} install framework`,
        })),
        {
          name: 'Mermaid',
          path: '/mermaid',
          // every kind of diagram, so that "sequence" or "gantt" finds the page too
          words: `${STRINGS[lang].seoMermaid} ${STRINGS[lang].seoMermaidText} ${GROUPS.flat().join(' ')} ${KIND_NAMES}`,
        },
        { name: LICENSE_PAGE[lang].title, path: '/license', words: 'license credit commercial' },
        {
          name: GUIDE[lang].performance,
          path: '/installation#performance',
          words: 'performance cdn size',
        },
        { name: CHANGELOG[lang].title, path: '/changelog', words: 'changelog release new' },
        { name: BLOCKS[lang].title, path: '/examples', words: 'examples templates blocks' },
        { name: SHOWCASE[lang].title, path: '/showcase', words: 'showcase made with' },
        { name: t.components, path: '/components', words: 'components' },
        { name: t.dataCharts, path: '/charts', words: 'charts' },
        { name: t.icons, path: '/icons', words: 'icons' },
        { name: t.fonts, path: '/installation/next#fonts', words: `${t.fontsText} fonts` },
        { name: t.theme, path: '/theme', words: `${t.themeText} theme` },
        { name: t.ai, path: '/installation#ai', words: `${t.aiText} llms.txt` },
        { name: t.limits, path: '/components#limits', words: t.limitList.join(' ') },
      ],
    },
    { label: t.components, items: COMPONENTS.map(entry) },
    {
      label: t.dataCharts,
      // so that the word for "chart" lists them all, in the reader's language
      items: CHARTS.map((c) => ({ ...entry(c), words: `${entry(c).words} ${t.charts}` })),
    },
  ];
}

/** Finds pages, components and icons. Icons only show up once something is typed. */
export function SiteSearch({
  lang,
  onPick,
  showKey,
}: {
  lang: Lang;
  onPick?: () => void;
  /** Names the shortcut in the box; leave it out where there is no keyboard. */
  showKey?: boolean;
}) {
  const t = STRINGS[lang];
  const router = useRouter();
  const [query, setQuery] = useState('');
  const key = useShortcutLabel();

  const groups: Group[] = [
    ...siteGroups(lang),
    ...(query.trim() ? [{ label: t.icons, items: iconEntries(query) }] : []),
  ];

  return (
    <div className="site-search">
      <Combobox
        items={groups}
        value={null}
        inputValue={query}
        onInputValueChange={setQuery}
        autoHighlight
        itemToStringLabel={(entry: Entry) => entry.name}
        filter={(entry: Entry, typed) =>
          // the icons listed are the ones found already
          Boolean(entry.Icon) ||
          `${entry.name} ${entry.words ?? ''}`
            .toLowerCase()
            .includes(typed.normalize('NFKC').trim().toLowerCase())
        }
        onValueChange={(entry: Entry | null) => {
          if (!entry) return;
          setQuery('');
          router.push(`/${lang}${entry.path}`);
          onPick?.();
        }}
      >
        <ComboboxInput
          aria-label={t.siteSearch}
          placeholder={showKey ? t.siteSearchKey(key) : t.siteSearch}
          showTrigger={false}
        />
        <icons.SearchIcon className="site-search__icon" />
        <ComboboxContent emptyText={t.noResult(query.trim())}>
          {(group: Group) => (
            <ComboboxGroup key={group.label} items={group.items}>
              <ComboboxLabel>{group.label}</ComboboxLabel>
              <ComboboxCollection>
                {(entry: Entry) => (
                  <ComboboxItem key={entry.path} value={entry}>
                    {entry.Icon && <entry.Icon />}
                    {entry.name}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
