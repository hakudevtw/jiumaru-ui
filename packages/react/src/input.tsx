import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import { Input as BaseInput } from '@base-ui/react/input';
import type { ComponentProps } from 'react';

export type InputProps = Omit<ComponentProps<typeof BaseInput>, 'className'> & {
  rough?: 1 | 2 | 3;
  /** Applied to the wrapper that draws the underline. */
  className?: string;
};

export function Input({ rough, className, ...props }: InputProps) {
  return (
    <span className={['sk-input', className].filter(Boolean).join(' ')} data-rough={rough}>
      <BaseInput {...props} className="sk-input__control" />
    </span>
  );
}
