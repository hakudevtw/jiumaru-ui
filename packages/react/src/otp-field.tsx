import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/otp-field.css';
import { OTPField as Base } from '@base-ui/react/otp-field';
import type { ComponentProps } from 'react';
const cx = (...names: (string | undefined)[]) => names.filter(Boolean).join(' ');
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type OTPFieldProps = Omit<Styled<ComponentProps<typeof Base.Root>>, 'children'> & {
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
