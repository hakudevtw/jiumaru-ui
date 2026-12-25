'use client';
import { LinkIcon } from '@jiumaru-ui/icons';
import type { MouseEvent, ReactNode } from 'react';
import { copyText, pageStrings } from '../lib/copy';

const copyAddress = ({ currentTarget: link, ...event }: MouseEvent<HTMLAnchorElement>) => {
  // these open it in another tab or window
  if (event.metaKey || event.ctrlKey || event.shiftKey) return;
  void copyText(link.href, link, pageStrings().linkCopied(link.textContent));
};

/** A section title that links to itself. Pressing it copies the address, and says so. */
export function Heading({
  as: Tag = 'h2',
  id,
  children,
}: {
  as?: 'h2' | 'h3';
  id: string;
  children: ReactNode;
}) {
  return (
    <Tag id={id}>
      <a className="anchor" href={`#${id}`} onClick={copyAddress}>
        {children}
        <LinkIcon />
      </a>
    </Tag>
  );
}
