import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/skeleton.css';
import type { ComponentProps } from 'react';

export type SkeletonProps = ComponentProps<'div'> & { shape?: 'line' | 'circle' };

/** Decorative: put role="status" and a label on the container that is loading. */
export function Skeleton({ shape = 'line', className, ...props }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      {...props}
      className={['sk-skeleton', shape === 'circle' && 'sk-skeleton--circle', className]
        .filter(Boolean)
        .join(' ')}
    />
  );
}
