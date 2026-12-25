import { LinkIcon } from '@jiumaru-ui/icons';
import type { ReactNode } from 'react';

/** A section title that links to itself, so the address can be copied from the address bar. */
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
      <a className="anchor" href={`#${id}`}>
        {children}
        <LinkIcon />
      </a>
    </Tag>
  );
}
