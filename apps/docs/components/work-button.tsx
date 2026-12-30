'use client';
import '@jiumaru-ui/core/back-to-top.css';
import { MailIcon } from '@jiumaru-ui/icons';
import { Button, Popover, PopoverContent, PopoverTrigger } from '@jiumaru-ui/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FOOTER } from '../lib/footer';
import type { Lang } from '../lib/i18n';
import { WorkNote } from './work-note';

/** A phone only: the footer's note is a long way down, so it floats above the button to the top. */
export function WorkButton({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // the theme editor has its own bar down there
  if (path === `/${lang}/theme`) return null;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button className="sk-to-top work-button" aria-label={FOOTER[lang].work} data-shown />
        }
      >
        <MailIcon aria-hidden="true" />
      </PopoverTrigger>
      <PopoverContent className="work-pop" side="top" align="end">
        <WorkNote lang={lang} />
      </PopoverContent>
    </Popover>
  );
}
