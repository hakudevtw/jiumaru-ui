'use client';
import { CoffeeIcon } from '@jiumaru-ui/icons';
import type { MouseEvent } from 'react';
import { SPONSOR_URL } from '../lib/repo';
import { ButtonLink } from './button-link';

/** A link to Ko-fi that on a wide screen opens only its form, in a small window over the site.
 * Ko-fi refuses to be framed, so it cannot be a dialog of ours. */
export function SponsorButton({ label }: { label: string }) {
  const open = (event: MouseEvent) => {
    // a phone has no small windows, and a modified click asks for something else
    if (
      matchMedia('(max-width: 760px)').matches ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey
    )
      return;
    const [width, height] = [420, 720];
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;
    const small = window.open(
      `${SPONSOR_URL}/?hidefeed=true&widget=true&embed=true&preview=true`,
      'kofi',
      `popup,width=${width},height=${height},left=${left},top=${top}`,
    );
    // blocked: the link does its usual work
    if (!small) return;
    small.opener = null;
    event.preventDefault();
  };
  return (
    <ButtonLink
      variant="outline"
      size="sm"
      className="site-footer__sponsor"
      href={SPONSOR_URL}
      newTab
      onClick={open}
    >
      <CoffeeIcon />
      {label}
    </ButtonLink>
  );
}
