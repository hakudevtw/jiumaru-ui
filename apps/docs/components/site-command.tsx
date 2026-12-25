'use client';
import { CommandDialog } from '@jiumaru-ui/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import { iconEntries, siteGroups } from './site-search';

/** Go anywhere from the keyboard: `/`, or `⌘K` and `Ctrl K`. */
export function SiteCommand({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const icons = iconEntries(query);
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      // the one combination shown, so the rest of the system's shortcuts are left alone
      const mac = /Mac|iPhone|iPad/.test(navigator.platform);
      const held = mac ? event.metaKey && !event.ctrlKey : event.ctrlKey && !event.metaKey;
      // `/` is for where a launcher already owns the other one
      const slash = event.key === '/' && !event.metaKey && !event.ctrlKey;
      const combo = held && !event.shiftKey && event.key.toLowerCase() === 'k';
      if (event.altKey || !(slash || combo)) return;
      // someone typing may mean something else by it, and so may whoever handled it already
      const at = event.target as HTMLElement;
      const typing = at.isContentEditable || at.matches('input, textarea, select');
      const inside = Boolean(at.closest('.sk-command-dialog'));
      // typed into the window's own box, `/` is just a character
      if (event.defaultPrevented || (typing && !(combo && inside))) return;
      event.preventDefault();
      setOpen((now) => !now);
      // the box starts empty every time
      setQuery('');
    };
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, []);
  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      onQueryChange={setQuery}
      label={t.siteSearch}
      placeholder={t.siteSearch}
      emptyText={t.noResult(query.trim())}
      groups={[
        ...siteGroups(lang),
        ...(icons.length ? [{ label: t.icons, items: icons }] : []),
      ].map((group) => ({
        label: group.label,
        items: group.items.map((entry) => ({
          value: entry.path,
          label: entry.name,
          icon: entry.Icon && <entry.Icon />,
          // an icon is listed because it was found, in whatever words were typed
          keywords: entry.Icon ? [query] : entry.words ? [entry.words] : undefined,
          onSelect: () => router.push(`/${lang}${entry.path}`),
        })),
      }))}
    />
  );
}
