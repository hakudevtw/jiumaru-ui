import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/radio.css';
import '@jiumaru-ui/core/choice.css';
import '@jiumaru-ui/core/focus.css';
import { Radio as Base } from '@base-ui/react/radio';
import { RadioGroup as BaseGroup } from '@base-ui/react/radio-group';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type RadioGroupProps = Omit<ComponentProps<typeof BaseGroup>, 'className'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

export function RadioGroup({ rough, className, ...props }: RadioGroupProps) {
  return <BaseGroup {...props} data-rough={rough} className={cx('sk-radio-group', className)} />;
}

export type RadioProps = Omit<ComponentProps<typeof Base.Root>, 'className' | 'children'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

/** Name it with a wrapping `<label>` or `aria-label`. */
export function Radio({ rough, className, ...props }: RadioProps) {
  return (
    <Base.Root {...props} data-rough={rough} className={cx('sk-radio', 'sk-framed', className)}>
      <span className="sk-radio__art" aria-hidden="true" />
    </Base.Root>
  );
}
