import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/kbd.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type KbdProps = ComponentProps<'kbd'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** A key on the keyboard. */
export function Kbd({ rough, className, children, ...props }: KbdProps) {
  return (
    <kbd
      {...props}
      data-rough={rough}
      // drawn with the small button, which already looks like a key
      className={cx('sk-btn', 'sk-btn--outline', 'sk-btn--sm', 'sk-kbd', className)}
    >
      {children}
    </kbd>
  );
}
