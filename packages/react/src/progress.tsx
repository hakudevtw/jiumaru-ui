import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/progress.css';
import { Progress as Base } from '@base-ui/react/progress';
import type { CSSProperties, ComponentProps } from 'react';
import { cx } from './cx';

export type ProgressProps = Omit<
  ComponentProps<typeof Base.Root>,
  'className' | 'children' | 'style' | 'value'
> & {
  value: number;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
  style?: CSSProperties;
};

/** Name it with `aria-label`. */
export function Progress({
  value,
  min = 0,
  max = 100,
  rough,
  className,
  style,
  ...props
}: ProgressProps) {
  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return (
    <Base.Root
      {...props}
      value={value}
      min={min}
      max={max}
      data-rough={rough}
      className={cx('sk-progress', className)}
      style={{ '--v': ratio, ...style } as CSSProperties}
    >
      <Base.Track className="sk-progress__track">
        <Base.Indicator
          className="sk-progress__indicator"
          style={{ width: 'calc(10.5px + (100% - 23.25px) * var(--v))' }}
        />
      </Base.Track>
      <span className="sk-progress__spinner" aria-hidden="true" />
    </Base.Root>
  );
}
