import { Card, CardDescription, CardTitle } from '@jiumaru-ui/react';
import Link from 'next/link';
import { COMPONENTS, type Group } from '../lib/components';
import type { Lang } from '../lib/i18n';

export function ComponentGrid({ lang, group }: { lang: Lang; group: Group }) {
  return (
    <ul className="component-grid">
      {COMPONENTS.filter((c) => c.group === group).map((c) => (
        <li key={c.slug}>
          <Link href={`/${lang}/components/${c.slug}`}>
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
