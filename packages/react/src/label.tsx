import type { ComponentProps } from 'react';

export function Label({ className, ...props }: ComponentProps<'label'>) {
  return <label {...props} className={['sk-label', className].filter(Boolean).join(' ')} />;
}
