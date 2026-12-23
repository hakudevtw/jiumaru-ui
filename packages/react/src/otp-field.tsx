import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/otp-field.css';
import { OTPField as Base } from '@base-ui/react/otp-field';
import type { ComponentProps } from 'react';
type Styled<T> = Omit<T, 'className'> & { className?: string };
import { cx } from './cx';

export type OTPFieldProps = Omit<Styled<ComponentProps<typeof Base.Root>>, 'children'> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** One box per character. Name it with a `FieldLabel`: the first box ignores `aria-label`. */
export function OTPField({ length, rough, className, ...props }: OTPFieldProps) {
  return (
    <Base.Root {...props} length={length} className={cx('sk-otp', className)}>
      {Array.from({ length }, (_, i) => (
        <span key={i} className="sk-input" data-rough={rough}>
          <Base.Input
            className="sk-input__control"
            // the first box takes its name from the field's label
            aria-label={i === 0 ? undefined : `${i + 1} / ${length}`}
          />
        </span>
      ))}
    </Base.Root>
  );
}
