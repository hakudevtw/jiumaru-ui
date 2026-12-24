'use client';
import { CommandDialog } from '@jiumaru-ui/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { STRINGS, type Lang } from '../lib/i18n';
import { siteGroups } from './site-search';

/** Go anywhere from the keyboard: `⌘K` or `Ctrl K`. */
export function SiteCommand({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const router = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const press = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === 'k' && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((now) => !now);
      }
    };
    addEventListener('keydown', press);
    return () => removeEventListener('keydown', press);
  }, []);
  return (
    <CommandDialog
      open={open}
      onOpenChange={setOpen}
      label={t.siteSearch}
      placeholder={t.siteSearch}
      emptyText={t.noResult}
      groups={siteGroups(lang).map((group) => ({
        label: group.label,
        items: group.items.map((entry) => ({
          value: entry.path,
          label: entry.name,
          keywords: entry.words ? [entry.words] : undefined,
          onSelect: () => router.push(`/${lang}${entry.path}`),
        })),
      }))}
    />
  );
}
