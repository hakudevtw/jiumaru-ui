import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/spinner.css';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type SpinnerProps = ComponentProps<'span'> & { label?: string };

export function Spinner({ label = 'Loading', className, ...props }: SpinnerProps) {
  return (
    <span role="status" aria-label={label} {...props} className={cx('sk-spinner', className)} />
  );
}
