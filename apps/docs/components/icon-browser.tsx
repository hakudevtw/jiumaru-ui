'use client';
import * as regular from '@jiumaru-ui/icons';
import * as thick from '@jiumaru-ui/icons/thick';
import * as thin from '@jiumaru-ui/icons/thin';
import { Button, Input } from '@jiumaru-ui/react';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import { iconSlug as slug } from '../lib/icon-slug';
import { IconDialog } from './icon-dialog';

const WEIGHTS = { thin, regular, thick };
type Weight = keyof typeof WEIGHTS;

const NAMES = Object.keys(regular) as (keyof typeof regular)[];

/** Opens the icon named in `?icon=`, which is how the site search links to one. */
function IconFromUrl({ onIcon }: { onIcon: (name: (typeof NAMES)[number]) => void }) {
  const wanted = useSearchParams().get('icon');
  useEffect(() => {
    const name = NAMES.find((n) => slug(n) === wanted);
    if (name) onIcon(name);
    // only a new address opens an icon, not a new callback
  }, [wanted]);
  return null;
}

export function IconBrowser({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const [query, setQuery] = useState('');
  const [weight, setWeight] = useState<Weight>('regular');
  const [copied, setCopied] = useState('');
  const icons = WEIGHTS[weight];
  const needle = query.trim().toLowerCase().replace(/\s+/g, '-');
  const shown = NAMES.filter((name) => slug(name).includes(needle));

  const [selected, setSelected] = useState<(typeof NAMES)[number] | null>(null);

  const copy = async (text: string, what: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(`${t.copied}: ${what}`);
  };
  const select = (name: (typeof NAMES)[number] | null) => {
    setCopied('');
    setSelected(name);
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
        <IconFromUrl onIcon={select} />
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
          onChange={(e) => setQuery(e.target.value)}
        />
        {tabs}
      </div>
      <p role="status" className="status">
        {shown.length ? '' : t.noIcon}
      </p>
      <ul className="icons">
        {shown.map((name) => {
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
        })}
      </ul>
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
          // so that picking the same icon again is a new address
          if (window.location.search)
            window.history.replaceState(null, '', window.location.pathname);
        }}
        onCopy={copy}
        status={copied}
        weights={tabs}
      />
    </>
  );
}
