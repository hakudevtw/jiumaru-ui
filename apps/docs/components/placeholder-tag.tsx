import { Badge } from '@tegaki-ui/react';
import { STRINGS, type Lang } from '../lib/i18n';

/** Marks a block that still waits for the artist. Search for `PlaceholderTag` to find them all. */
export function PlaceholderTag({ lang }: { lang: Lang }) {
  return (
    <Badge variant="outline" className="placeholder-tag">
      {STRINGS[lang].placeholderTag}
    </Badge>
  );
}
