import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/kbd.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type KbdProps = ComponentProps<'kbd'> & {
  /** Line roughness: the frame, then strokes on its side, then a filled top. Default 3. */
  rough?: 1 | 2 | 3;
};

/** A key on the keyboard. */
export function Kbd({ rough, className, children, ...props }: KbdProps) {
  return (
    <kbd {...props} data-rough={rough} className={cx('sk-kbd', className)}>
      {children}
    </kbd>
  );
}
