import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type InputProps = Omit<ComponentProps<typeof BaseInput>, 'className'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Applied to the wrapper that draws the underline. */
  className?: string;
};

export function Input({ rough, className, ...props }: InputProps) {
  return (
    <span className={cx('sk-input', className)} data-rough={rough}>
      <BaseInput {...props} className="sk-input__control" />
    </span>
  );
}
