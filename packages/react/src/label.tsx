import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label {...props} className={cx('sk-label', className)} />;
}
