import '@tegaki-ui/core/tokens.css';
import '@tegaki-ui/core/progress.css';
import { Meter as Base } from '@base-ui/react/meter';
import type { ComponentProps } from 'react';

export type MeterProps = Omit<ComponentProps<typeof Base.Root>, 'className' | 'children'> & {
  rough?: 1 | 2 | 3;
  className?: string;
};

/** A measured amount, such as storage used. For a task under way use `Progress`. */
export function Meter({ rough, className, ...props }: MeterProps) {
  return (
    <Base.Root
      {...props}
      data-rough={rough}
      className={['sk-progress', className].filter(Boolean).join(' ')}
    >
      <Base.Track className="sk-progress__track">
        <Base.Indicator className="sk-progress__indicator" />
      </Base.Track>
    </Base.Root>
  );
}
