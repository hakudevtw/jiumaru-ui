import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import { Separator as BaseSeparator } from '@base-ui/react/separator';
import type { ComponentProps } from 'react';

export type SeparatorProps = Omit<ComponentProps<typeof BaseSeparator>, 'className'> & {
  variant?: 'solid' | 'dashed' | 'dotted';
  className?: string;
};

export function Separator({ variant = 'solid', className, ...props }: SeparatorProps) {
  return (
    <BaseSeparator
      {...props}
      className={['sk-sep', `sk-sep--${variant}`, className].filter(Boolean).join(' ')}
    />
  );
}
