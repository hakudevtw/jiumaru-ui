import Link from 'next/link';
import type { ReactNode } from 'react';

/** A link that looks and hovers like a Button, but stays a link for screen readers. */
export function ButtonLink({
  href,
  variant,
  size,
  label,
  children,
}: {
  href: string;
  variant: 'primary' | 'outline';
  size?: 'sm' | 'lg';
  /** The name of a link that shows only an icon. */
  label?: string;
  children: ReactNode;
}) {
  return (
    <Link
      className={`sk-btn sk-btn--${variant}${size ? ` sk-btn--${size}` : ''}`}
      href={href}
      aria-label={label}
    >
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
