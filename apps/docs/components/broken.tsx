'use client';
import { Button } from '@jiumaru-ui/react';
import { STRINGS, type Lang } from '../lib/i18n';
import { Lost } from './lost';

/** For a page that crashed. A reload also fetches the files of a newer version of the site. */
export function Broken({ lang }: { lang: Lang }) {
  const t = STRINGS[lang];
  return (
    <Lost title={t.broken} text={t.brokenText}>
      <Button onClick={() => window.location.reload()}>{t.reload}</Button>
    </Lost>
  );
}
