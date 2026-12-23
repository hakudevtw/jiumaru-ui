import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input-group.css';
import type { ComponentProps } from 'react';

const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');

/** An `Input` with something beside it: an icon, a unit or a button. */
export function InputGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cx('sk-input-group', className)} />;
}

export function InputAddon({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} className={cx('sk-input-group__addon', className)} />;
}
