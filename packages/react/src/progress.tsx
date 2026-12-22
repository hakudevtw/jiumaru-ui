import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/progress.css';
import { Progress as Base } from '@base-ui/react/progress';
import type { CSSProperties, ComponentProps } from 'react';

export type ProgressProps = Omit<
  ComponentProps<typeof Base.Root>,
  'className' | 'children' | 'style'
> & {
  rough?: 1 | 2 | 3;
  className?: string;
  style?: CSSProperties;
};

/** `value={null}` is indeterminate. Name it with `aria-label`. */
export function Progress({
  value,
  min = 0,
  max = 100,
  rough,
  className,
  style,
  ...props
}: ProgressProps) {
  const known = value !== null;
  const ratio = known ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0;
  return (
    <Base.Root
      {...props}
      value={value}
      min={min}
      max={max}
      data-rough={rough}
      className={['sk-progress', className].filter(Boolean).join(' ')}
      style={{ '--v': ratio, ...style } as CSSProperties}
    >
      <Base.Track className="sk-progress__track">
        <Base.Indicator
          className="sk-progress__indicator"
          style={known ? { width: 'calc(10.5px + (100% - 23.25px) * var(--v))' } : undefined}
        />
      </Base.Track>
      <span className="sk-progress__spinner" aria-hidden="true" />
    </Base.Root>
  );
}
