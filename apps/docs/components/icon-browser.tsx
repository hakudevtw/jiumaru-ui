'use client';
import * as regular from '@jiumaru-ui/icons';
import * as thick from '@jiumaru-ui/icons/thick';
import * as thin from '@jiumaru-ui/icons/thin';
import { Button, Input } from '@jiumaru-ui/react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef, useState } from 'react';
import { copyText } from '../lib/copy';
import { STRINGS, type Lang } from '../lib/i18n';
import { findIcons, guessIcons } from '../lib/icon-search';
import { iconSlug as slug } from '../lib/icon-slug';
import { IconDialog } from './icon-dialog';
import { MascotSays } from './lost';

const WEIGHTS = { thin, regular, thick };
type Weight = keyof typeof WEIGHTS;

const NAMES = Object.keys(regular) as (keyof typeof regular)[];
/** Shown when there is no guessing what was meant. */
const FAVOURITES = NAMES.filter((name) => ['heart', 'pig', 'rabbit'].includes(slug(name)));

/** Opens the icon named in `?icon=`, which is how the site search links to one; an unknown name is searched for. */
function IconFromUrl({
  onIcon,
  onSearch,
}: {
  onIcon: (name: (typeof NAMES)[number]) => void;
  onSearch: (typed: string) => void;
}) {
  const params = useSearchParams();
  const wanted = params.get('icon');
  const typed = params.get('q');
  useEffect(() => {
    const name = NAMES.find((n) => slug(n) === wanted);
    if (name) onIcon(name);
    else if (wanted) onSearch(wanted);
    // only a new address opens an icon, not a new callback
  }, [wanted]);
  useEffect(() => {
    if (typed) onSearch(typed);
    // once: from then on the address follows the box
  }, []);
  return null;
}

export function IconBrowser({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [query, setQuery] = useState('');
  const [weight, setWeight] = useState<Weight>('regular');
  const [copied, setCopied] = useState('');
  const icons = WEIGHTS[weight];
  const shown = query.trim() ? findIcons(NAMES, slug, query) : NAMES;
  const guesses = shown.length ? [] : guessIcons(NAMES, slug, query);

  const [selected, setSelected] = useState<(typeof NAMES)[number] | null>(null);

  const copy = async (text: string, what: string, source: Element) => {
    if (!(await copyText(text, source))) return;
    setCopied(`${t.copied}: ${what}`);
  };
  const select = (name: (typeof NAMES)[number] | null) => {
    setCopied('');
    setSelected(name);
  };
  // the search stays in the address, for coming back to it; without `?icon=`, so that picking the
  // same icon again is a new address
  const keep = (typed: string) => {
    const search = typed.trim() ? `?q=${encodeURIComponent(typed.trim())}` : '';
    if (window.location.search !== search)
      window.history.replaceState(null, '', window.location.pathname + search);
  };
  const waiting = useRef<number>(undefined);
  const search = (typed: string) => {
    setQuery(typed);
    window.clearTimeout(waiting.current);
    // not at every letter: Safari refuses an address changed too often
    waiting.current = window.setTimeout(() => keep(typed), 300);
  };
  useEffect(() => () => window.clearTimeout(waiting.current), []);
  const tile = (name: (typeof NAMES)[number]) => {
    const Icon = icons[name];
    return (
      <li key={name}>
        <button type="button" onClick={() => select(name)}>
          <span className="sk-card tile">
            <Icon />
          </span>
          {slug(name)}
        </button>
      </li>
    );
  };
  const tabs = (
    <div className="tabs">
      {(Object.keys(WEIGHTS) as Weight[]).map((key) => (
        <Button
          key={key}
          variant={key === weight ? 'secondary' : 'ghost'}
          aria-pressed={key === weight}
          onClick={() => setWeight(key)}
        >
          {t.weights[key]}
        </Button>
      ))}
    </div>
  );

  return (
    <>
      <Suspense>
        <IconFromUrl onIcon={select} onSearch={search} />
      </Suspense>
      <h1>{t.iconCount(NAMES.length)}</h1>
      <p>{t.iconText}</p>
      <div className="row">
        <Input
          className="search"
          type="search"
          aria-label={t.searchLabel}
          placeholder={t.search}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        {tabs}
      </div>
      {shown.length === 0 && (
        <div className="icons-none">
          <div role="status">
            <MascotSays title={t.noIcon} text={guesses.length ? t.iconGuess : t.iconSuggest} />
          </div>
          <ul className="icons">
            {[...new Set([...guesses, ...FAVOURITES])].slice(0, 3).map(tile)}
          </ul>
          <Button onClick={() => search('')}>{t.allIcons}</Button>
        </div>
      )}
      <ul className="icons">{shown.map(tile)}</ul>
      <IconDialog
        t={t}
        icon={
          selected && {
            name: slug(selected),
            component: selected,
            path: weight === 'regular' ? '@jiumaru-ui/icons' : `@jiumaru-ui/icons/${weight}`,
            Icon: icons[selected],
          }
        }
        onClose={() => {
          select(null);
          keep(query);
        }}
        onCopy={copy}
        status={copied}
        weights={tabs}
      />
    </>
  );
}
