'use client';
import * as regular from '@tegaki-ui/icons';
import * as thick from '@tegaki-ui/icons/thick';
import * as thin from '@tegaki-ui/icons/thin';
import { Button, Input } from '@tegaki-ui/react';
import Link from 'next/link';
import { useState } from 'react';
import { IconDialog } from './icon-dialog';

const WEIGHTS = [
  ['thin', '細', thin],
  ['regular', '一般', regular],
  ['thick', '粗', thick],
] as const;

const NAMES = Object.keys(regular) as (keyof typeof regular)[];
const slug = (name: string) =>
  name
    .replace(/Icon$/, '')
    .replace(/([a-z])([A-Z0-9])/g, '$1-$2')
    .toLowerCase();

export function IconBrowser() {
  const [query, setQuery] = useState('');
  const [weight, setWeight] = useState<(typeof WEIGHTS)[number][0]>('regular');
  const [copied, setCopied] = useState('');
  const icons = WEIGHTS.find(([key]) => key === weight)![2];
  const needle = query.trim().toLowerCase().replace(/\s+/g, '-');
  const shown = NAMES.filter((name) => slug(name).includes(needle));

  const [selected, setSelected] = useState<(typeof NAMES)[number] | null>(null);

  const copy = async (text: string, what: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(`已複製 ${what.trim()}`);
  };
  const select = (name: (typeof NAMES)[number] | null) => {
    setCopied('');
    setSelected(name);
  };
  const tabs = (
    <div className="tabs">
      {WEIGHTS.map(([key, label]) => (
        <Button
          key={key}
          variant={key === weight ? 'secondary' : 'ghost'}
          aria-pressed={key === weight}
          onClick={() => setWeight(key)}
        >
          {label}
        </Button>
      ))}
    </div>
  );

  return (
    <>
      <p>
        <Link href="/">← tegaki-ui</Link>
      </p>
      <h1>{NAMES.length} 個手繪 icon</h1>
      <p>大小跟著 font-size，顏色跟著 color。</p>
      <div className="row">
        <Input
          className="search"
          type="search"
          aria-label="搜尋 icon"
          placeholder="搜尋（英文名稱）"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {tabs}
      </div>
      <p role="status" className="status">
        {shown.length ? '' : '沒有符合的 icon'}
      </p>
      <ul className="icons">
        {shown.map((name) => {
          const Icon = icons[name];
          return (
            <li key={name}>
              <button type="button" onClick={() => select(name)}>
                <span className="tile">
                  <Icon />
                </span>
                {slug(name)}
              </button>
            </li>
          );
        })}
      </ul>
      <IconDialog
        icon={
          selected && {
            name: slug(selected),
            component: selected,
            path: weight === 'regular' ? '@tegaki-ui/icons' : `@tegaki-ui/icons/${weight}`,
            Icon: icons[selected],
          }
        }
        onClose={() => select(null)}
        onCopy={copy}
        status={copied}
        weights={tabs}
      />
    </>
  );
}
