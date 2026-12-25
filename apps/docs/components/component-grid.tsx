import { Card, CardDescription, CardTitle } from '@jiumaru-ui/react';
import Link from 'next/link';
import { sectionOf, type Component } from '../lib/components';
import type { Lang } from '../lib/i18n';

export function ComponentGrid({ lang, items }: { lang: Lang; items: Component[] }) {
  return (
    <ul className="component-grid">
      {items.map((c) => (
        <li key={c.slug}>
          <Link href={`/${lang}/${sectionOf(c.slug)}/${c.slug}`}>
            <Card>
              <CardTitle>{c.name}</CardTitle>
              <CardDescription>{c.text[lang]}</CardDescription>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
