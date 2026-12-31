'use client';
import '@jiumaru-ui/core/back-to-top.css';
// her pill, drawn for a diagram's start and end
import '@jiumaru-ui/core/mermaid.css';
import { MailIcon, SparklesIcon } from '@jiumaru-ui/icons';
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
 * Asking for work, always in the corner: a round envelope on a phone, with the note in the middle of
 * the screen, and elsewhere a pill with words, with the note beside it.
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
        {/* the diagram's drawings are only given inside one */}
        <span className="sk-flow work-pill-art">
          <PopoverTrigger render={<Button className="work-pill" />}>
            <SparklesIcon aria-hidden="true" />
            {FOOTER[lang].pillShort}
            <span className="work-pill__shade" aria-hidden="true" />
          </PopoverTrigger>
        </span>
        <PopoverContent className="work-pop" side="top" align="end">
          <WorkNote lang={lang} />
        </PopoverContent>
      </Popover>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button className="sk-to-top work-button" aria-label={FOOTER[lang].pill} data-shown />
          }
        >
          <MailIcon aria-hidden="true" />
        </DialogTrigger>
        {/* the note is all there is to see: no frame and no ×, a tap round it puts it away */}
        <DialogContent className="work-pop" showClose={false} aria-label={FOOTER[lang].pill}>
          <WorkNote lang={lang} />
        </DialogContent>
      </Dialog>
    </>
  );
}
