import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/button-group.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

/** Buttons that belong together. Name it with `aria-label`. */
export function ButtonGroup({ className, ...props }: ComponentProps<'div'>) {
  return <div role="group" {...props} className={cx('sk-button-group', className)} />;
}
