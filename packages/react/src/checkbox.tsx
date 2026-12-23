import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/checkbox.css';
import '@jiumaru-ui/core/choice.css';
import '@jiumaru-ui/core/focus.css';
import { Checkbox as Base } from '@base-ui/react/checkbox';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type CheckboxProps = Omit<ComponentProps<typeof Base.Root>, 'className' | 'children'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

/** Name it with a wrapping `<label>` or `aria-label`. */
export function Checkbox({ rough, className, ...props }: CheckboxProps) {
  return (
    <Base.Root {...props} data-rough={rough} className={cx('sk-checkbox', 'sk-framed', className)}>
      <span className="sk-checkbox__art" aria-hidden="true" />
    </Base.Root>
  );
}
