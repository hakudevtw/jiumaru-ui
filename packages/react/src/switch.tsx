import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/switch.css';
import '@jiumaru-ui/core/choice.css';
import '@jiumaru-ui/core/focus.css';
import { Switch as Base } from '@base-ui/react/switch';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type SwitchProps = Omit<ComponentProps<typeof Base.Root>, 'className' | 'children'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

/** Name it with a wrapping `<label>` or `aria-label`. */
export function Switch({ rough, className, ...props }: SwitchProps) {
  return (
    <Base.Root {...props} data-rough={rough} className={cx('sk-switch', 'sk-framed', className)}>
      <span className="sk-switch__track" aria-hidden="true" />
      <Base.Thumb className="sk-switch__thumb" />
    </Base.Root>
  );
}
