import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/badge.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type BadgeProps = ComponentProps<'span'> & {
  /** The look. */
  variant?: 'primary' | 'secondary' | 'outline' | 'destructive';
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

export function Badge({ variant = 'primary', rough, className, children, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      data-rough={rough}
      className={cx('sk-badge', `sk-badge--${variant}`, className)}
    >
      <span className="sk-badge__label">{children}</span>
    </span>
  );
}
