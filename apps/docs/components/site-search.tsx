'use client';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@tegaki-ui/react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { COMPONENTS, type Component } from '../lib/components';
import { STRINGS, type Lang } from '../lib/i18n';

export function SiteSearch({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  const router = useRouter();
  const [query, setQuery] = useState('');
  return (
    <div className="site-search">
      <Combobox
        items={COMPONENTS}
        value={null}
        inputValue={query}
        onInputValueChange={setQuery}
        autoHighlight
        itemToStringLabel={(c: Component) => c.name}
        // the slug covers the English name; the summary lets people search in their language
        filter={(c: Component, typed) =>
          `${c.name} ${c.slug} ${c.text[lang]}`.toLowerCase().includes(typed.trim().toLowerCase())
        }
        onValueChange={(c: Component | null) => {
          if (!c) return;
          setQuery('');
          router.push(`/${lang}/components/${c.slug}`);
        }}
      >
        <ComboboxInput
          aria-label={t.siteSearch}
          placeholder={t.siteSearch}
          triggerLabel={t.components}
        />
        <ComboboxContent emptyText={t.noResult}>
          {(c: Component) => (
            <ComboboxItem key={c.slug} value={c}>
              {c.name}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
