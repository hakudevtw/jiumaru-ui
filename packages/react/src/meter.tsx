import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/progress.css';
import '@jiumaru-ui/core/meter.css';
import { Meter as Base } from '@base-ui/react/meter';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from './cx';

export type MeterProps = Omit<ComponentProps<typeof Base.Root>, 'className' | 'children'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Shown above the bar, and names it. Without one, pass `aria-label`. */
  label?: ReactNode;
  /** Shows the amount above the bar; `format` changes how it is written. */
  showValue?: boolean;
  className?: string;
};

/** A measured amount, such as storage used. For a task under way use `Progress`. */
export function Meter({ rough, label, showValue, className, ...props }: MeterProps) {
  return (
    <Base.Root {...props} data-rough={rough} className={cx('sk-meter', className)}>
      {(label || showValue) && (
        <div className="sk-meter__text">
          {label && <Base.Label>{label}</Base.Label>}
          {showValue && <Base.Value className="sk-meter__value" />}
        </div>
      )}
      <div className="sk-progress">
        <Base.Track className="sk-progress__track">
          <Base.Indicator className="sk-progress__indicator" />
        </Base.Track>
      </div>
    </Base.Root>
  );
}
