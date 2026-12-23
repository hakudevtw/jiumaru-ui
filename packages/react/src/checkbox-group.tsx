import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/field.css';
import '@jiumaru-ui/core/checkbox.css';
import { CheckboxGroup as Base } from '@base-ui/react/checkbox-group';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

/** Holds the ticked values of the `Checkbox`es inside; name each box with `name`. */
export function CheckboxGroup({ className, ...props }: Styled<ComponentProps<typeof Base>>) {
  return <Base {...props} className={cx('sk-field-group', 'sk-checkbox-group', className)} />;
}
