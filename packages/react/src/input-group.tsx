import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/input-group.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type InputGroupProps = ComponentProps<'div'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** An `Input` or `Textarea` with an icon, a unit or a button on the same line. */
export function InputGroup({ rough, className, ...props }: InputGroupProps) {
  return <div {...props} data-rough={rough} className={cx('sk-input sk-input-group', className)} />;
}

export function InputAddon({ className, ...props }: ComponentProps<'span'>) {
  return <span {...props} className={cx('sk-input-group__addon', className)} />;
}
