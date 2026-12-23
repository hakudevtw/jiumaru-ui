import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/tape.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type TapeProps = ComponentProps<'span'> & {
  /** Which piece of tape. */
  variant?: 1 | 2 | 3;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top';
};

/** Decoration only. The parent needs `position: relative`. */
export function Tape({ variant = 1, position = 'top-left', className, ...props }: TapeProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={cx('sk-tape', `sk-tape--${variant}`, `sk-tape--${position}`, className)}
    />
  );
}
