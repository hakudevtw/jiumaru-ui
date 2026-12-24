import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/input.css';
import '@jiumaru-ui/core/button.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/number-field.css';
import '@jiumaru-ui/core/spark.css';
import { NumberField as Base } from '@base-ui/react/number-field';
import { MinusIcon, PlusIcon } from '@jiumaru-ui/icons';
import { useState, type ComponentProps } from 'react';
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
  // Pressing − or + moves the focus to the field, which a browser then frames as if the keyboard
  // had got there. The frame waits until a key is pressed or the field itself is.
  const [stepped, setStepped] = useState(false);
  const step = { onPointerDown: () => setStepped(true) };
  const typed = () => setStepped(false);
  return (
    <Base.Root
      {...props}
      className={cx('sk-number', className)}
      data-stepped={stepped || undefined}
    >
      <Base.Group className="sk-number__group">
        <Base.Decrement className="sk-number__step" aria-label={decrementLabel} {...step}>
          <Spark />
          <MinusIcon />
        </Base.Decrement>
        <span className="sk-input" data-rough={rough}>
          <Base.Input
            className="sk-input__control"
            aria-label={ariaLabel}
            onPointerDown={typed}
            onKeyDown={typed}
            onBlur={typed}
          />
        </span>
        <Base.Increment className="sk-number__step" aria-label={incrementLabel} {...step}>
          <Spark />
          <PlusIcon />
        </Base.Increment>
      </Base.Group>
    </Base.Root>
  );
}
