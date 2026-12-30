'use client';
import { CheckIcon, CopyIcon, MailIcon } from '@jiumaru-ui/icons';
import {
  Button,
  StickyNote,
  Tape,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@jiumaru-ui/react';
import { useEffect, useRef, useState } from 'react';
import { FOOTER } from '../lib/footer';
import type { Lang } from '../lib/i18n';
import { CONTACT, LICENSE_PAGE } from '../lib/license';
import { ButtonLink } from './button-link';

/** The note that asks for work, behind the button in the corner. */
export function WorkNote({ lang }: { lang: Lang }) {
  const f = FOOTER[lang];
  const [copied, setCopied] = useState(false);
  const [refused, setRefused] = useState(false);
  const address = useRef<HTMLParagraphElement>(null);
  // not allowed to copy: the address comes out, selected and ready for the keyboard
  useEffect(() => {
    if (address.current) getSelection()?.selectAllChildren(address.current);
  }, [refused]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT);
      setCopied(true);
    } catch {
      setRefused(true);
    }
  };
  // the few lines the mail starts with: enough to answer them by
  const mail = `mailto:${CONTACT}?subject=${encodeURIComponent(f.mailSubject)}&body=${encodeURIComponent(f.mailBody)}`;
  return (
    <StickyNote className="work-note" rough={1}>
      <Tape position="top" />
      <strong>{f.pill}</strong>
      <p>{f.workText}</p>
      {refused && (
        <p ref={address} className="work-note__address" lang="en">
          {CONTACT}
        </p>
      )}
      <div className="work-note__buttons">
        <Tooltip>
          {/* stays up through the click: the address is what was just copied */}
          <TooltipTrigger render={<Button rough={3} onClick={copy} />} closeOnClick={false}>
            {copied ? <CheckIcon /> : <CopyIcon />}
            {copied ? f.copied : f.copy}
          </TooltipTrigger>
          <TooltipContent>
            <span lang="en">{CONTACT}</span>
          </TooltipContent>
        </Tooltip>
        <ButtonLink variant="outline" rough={3} className="work-note__mail" href={mail}>
          <MailIcon />
          {LICENSE_PAGE[lang].write}
        </ButtonLink>
      </div>
    </StickyNote>
  );
}
