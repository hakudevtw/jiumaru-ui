import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/badge.css';
import type { ComponentProps } from 'react';

export type BadgeProps = ComponentProps<'span'> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive';
  rough?: 1 | 2 | 3;
};

export function Badge({ variant = 'primary', rough, className, children, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      data-rough={rough}
      className={['sk-badge', `sk-badge--${variant}`, className].filter(Boolean).join(' ')}
    >
      <span className="sk-badge__label">{children}</span>
    </span>
  );
}
