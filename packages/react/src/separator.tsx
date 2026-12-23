import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import { Separator as BaseSeparator } from '@base-ui/react/separator';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type SeparatorProps = Omit<ComponentProps<typeof BaseSeparator>, 'className'> & {
  /** Solid, dashed or dotted. */
  variant?: 'solid' | 'dashed' | 'dotted';
  className?: string;
};

export function Separator({ variant = 'solid', className, ...props }: SeparatorProps) {
  return <BaseSeparator {...props} className={cx('sk-sep', `sk-sep--${variant}`, className)} />;
}
