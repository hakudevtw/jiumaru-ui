'use client';
import '@jiumaru-ui/core/back-to-top.css';
import { MailIcon } from '@jiumaru-ui/icons';
import { Button, Dialog, DialogContent, DialogTrigger } from '@jiumaru-ui/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FOOTER } from '../lib/footer';
import type { Lang } from '../lib/i18n';
import { WorkNote } from './work-note';

/** A phone only: the footer's note is a long way down, so it floats in the corner. */
export function WorkButton({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [path]);
  // the theme editor has its own bar down there
  if (path === `/${lang}/theme`) return null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button className="sk-to-top work-button" aria-label={FOOTER[lang].work} data-shown />
        }
      >
        <MailIcon aria-hidden="true" />
      </DialogTrigger>
      {/* the note is all there is to see: no frame and no ×, a tap round it puts it away */}
      <DialogContent className="work-pop" showClose={false} aria-label={FOOTER[lang].work}>
        <WorkNote lang={lang} />
      </DialogContent>
    </Dialog>
  );
}
