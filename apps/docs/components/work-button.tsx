'use client';
import '@jiumaru-ui/core/back-to-top.css';
import { MailIcon } from '@jiumaru-ui/icons';
import {
  Button,
  Dialog,
  DialogContent,
  DialogTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@jiumaru-ui/react';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FOOTER } from '../lib/footer';
import type { Lang } from '../lib/i18n';
import { WorkNote } from './work-note';

/**
 * The footer's note is a long way down, so it also floats in the corner: a round envelope on a
 * phone, with the note in the middle of the screen, and elsewhere a button with words, with the
 * note beside it.
 */
export function WorkButton({ lang }: { lang: Lang }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [beside, setBeside] = useState(false);
  useEffect(() => {
    setOpen(false);
    setBeside(false);
  }, [path]);
  // the theme editor has its own bar down there
  if (path === `/${lang}/theme`) return null;
  return (
    <>
      <Popover open={beside} onOpenChange={setBeside}>
        <PopoverTrigger render={<Button className="work-pill" />}>
          <MailIcon aria-hidden="true" />
          {FOOTER[lang].pill}
        </PopoverTrigger>
        <PopoverContent className="work-pop" side="top" align="end">
          <WorkNote lang={lang} />
        </PopoverContent>
      </Popover>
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
    </>
  );
}
