import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/button-group.css';
import type { ComponentProps } from 'react';

/** Buttons that belong together. Name it with `aria-label`. */
export function ButtonGroup({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="group"
      {...props}
      className={['sk-button-group', className].filter(Boolean).join(' ')}
    />
  );
}
