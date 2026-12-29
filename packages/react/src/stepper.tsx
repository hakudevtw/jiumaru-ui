import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/stepper.css';
import { CheckIcon } from '@jiumaru-ui/icons';
import type { ComponentProps, ReactNode } from 'react';
import { cx } from './cx';

export type StepperProps = Omit<ComponentProps<'ol'>, 'children' | 'onChange'> & {
  steps: { title: ReactNode; description?: ReactNode }[];
  /** The step someone is on, counted from 0. As many as there are steps: all done. */
  value: number;
  /** Makes the steps already done buttons, to go back to one. */
  onValueChange?: (value: number) => void;
  orientation?: 'horizontal' | 'vertical';
  /** Said after a step's number once it is done, for screen readers. */
  doneLabel?: string;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** Where someone is in a few steps that go in order. Name it with `aria-label`. */
export function Stepper({
  steps,
  value,
  onValueChange,
  orientation = 'horizontal',
  doneLabel = 'done',
  rough,
  className,
  ...props
}: StepperProps) {
  return (
    <ol
      {...props}
      data-orientation={orientation}
      data-rough={rough}
      className={cx('sk-stepper', className)}
    >
      {steps.map(({ title, description }, i) => {
        const done = i < value;
        const mark = done ? <CheckIcon title={`${i + 1} ${doneLabel}`} /> : i + 1;
        return (
          <li
            key={i}
            className="sk-stepper__step"
            data-state={done ? 'done' : i === value ? 'current' : 'todo'}
            aria-current={i === value ? 'step' : undefined}
          >
            {done && onValueChange ? (
              <button
                type="button"
                className="sk-stepper__mark sk-framed"
                onClick={() => onValueChange(i)}
              >
                {mark}
              </button>
            ) : (
              <span className="sk-stepper__mark">{mark}</span>
            )}
            <span className="sk-stepper__text">
              <span className="sk-stepper__title">{title}</span>
              {description && <span className="sk-stepper__description">{description}</span>}
            </span>
            {i < steps.length - 1 && (
              <span
                aria-hidden="true"
                className={cx('sk-sep sk-stepper__line', !done && 'sk-sep--dashed')}
                data-orientation={orientation}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
