import Link from 'next/link';
import type { ReactNode } from 'react';

/** A link that looks and hovers like a Button, but stays a link for screen readers. */
export function ButtonLink({
  href,
  variant,
  size,
  label,
  newTab,
  sparkLeft,
  className,
  children,
}: {
  href: string;
  variant: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'lg';
  /** The name of a link that shows only an icon. */
  label?: string;
  /** For another site. */
  newTab?: boolean;
  /** For a link that points left. */
  sparkLeft?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      className={`sk-btn sk-btn--${variant}${size ? ` sk-btn--${size}` : ''}${className ? ` ${className}` : ''}`}
      href={href}
      aria-label={label}
      data-spark={sparkLeft ? 'left' : undefined}
      {...(newTab && { target: '_blank', rel: 'noreferrer' })}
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
