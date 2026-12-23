import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/number-field.css';
import '@jiumaru-ui/core/spark.css';
import { NumberField as Base } from '@base-ui/react/number-field';
import { MinusIcon, PlusIcon } from '@jiumaru-ui/icons';
import type { ComponentProps } from 'react';
import { Spark } from './spark';
import { cx } from './cx';
type Styled<T> = Omit<T, 'className'> & { className?: string };

export type NumberFieldProps = Styled<ComponentProps<typeof Base.Root>> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** Names the buttons for screen readers. */
  decrementLabel?: string;
  incrementLabel?: string;
  'aria-label'?: string;
};

export function NumberField({
  rough,
  className,
  decrementLabel = 'Decrease',
  incrementLabel = 'Increase',
  'aria-label': ariaLabel,
  ...props
}: NumberFieldProps) {
  return (
    <Base.Root {...props} className={cx('sk-number', className)}>
      <Base.Group className="sk-number__group">
        <Base.Decrement className="sk-number__step" aria-label={decrementLabel}>
          <Spark />
          <MinusIcon />
        </Base.Decrement>
        <span className="sk-input" data-rough={rough}>
          <Base.Input className="sk-input__control" aria-label={ariaLabel} />
        </span>
        <Base.Increment className="sk-number__step" aria-label={incrementLabel}>
          <Spark />
          <PlusIcon />
        </Base.Increment>
      </Base.Group>
    </Base.Root>
  );
}
