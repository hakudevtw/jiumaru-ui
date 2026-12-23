import Link from 'next/link';
import type { ReactNode } from 'react';

/** A link that looks and hovers like a Button, but stays a link for screen readers. */
export function ButtonLink({
  href,
  variant,
  size,
  children,
}: {
  href: string;
  variant: 'primary' | 'outline';
  size?: 'lg';
  children: ReactNode;
}) {
  return (
    <Link className={`sk-btn sk-btn--${variant}${size ? ` sk-btn--${size}` : ''}`} href={href}>
      <span className="sk-btn__ring" aria-hidden="true" />
      <span className="sk-spark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {children}
    </Link>
  );
}
