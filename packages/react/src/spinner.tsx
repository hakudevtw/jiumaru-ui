import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/button.css';
import '@tegaki-ui/core/spinner.css';
import type { ComponentProps } from 'react';

export type SpinnerProps = ComponentProps<'span'> & { label?: string };

export function Spinner({ label = 'Loading', className, ...props }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      {...props}
      className={['sk-spinner', className].filter(Boolean).join(' ')}
    />
  );
}
