import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/slider.css';
import '@jiumaru-ui/core/focus.css';
import { Slider as Base } from '@base-ui/react/slider';
import type { ComponentProps } from 'react';
import { cx } from './cx';

export type SliderProps<Value extends number | readonly number[] = number> = Omit<
  ComponentProps<typeof Base.Root<Value>>,
  'className' | 'children' | 'orientation'
> & {
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
  /** Names each thumb of a range; `aria-label` then names the pair. */
  thumbLabels?: readonly string[];
};

/** Horizontal; an array value makes it a range. Name it with `aria-label`. */
export function Slider<Value extends number | readonly number[] = number>({
  rough,
  className,
  thumbLabels,
  'aria-label': label,
  ...props
}: SliderProps<Value>) {
  const initial: unknown = props.value ?? props.defaultValue;
  const count = Array.isArray(initial) ? initial.length : 1;
  return (
    <Base.Root
      {...(props as ComponentProps<typeof Base.Root>)}
      aria-label={count > 1 ? label : undefined}
      data-rough={rough}
      className={cx('sk-slider', count > 1 && 'sk-slider--range', className)}
    >
      <Base.Control className="sk-slider__control">
        <Base.Track className="sk-slider__track">
          <Base.Indicator className="sk-slider__selected" />
          {Array.from({ length: count }, (_, index) => (
            <Base.Thumb
              key={index}
              index={index}
              className="sk-slider__thumb"
              aria-label={thumbLabels?.[index] ?? label}
            >
              <span className="sk-slider__rough" aria-hidden="true" />
              <span className="sk-slider__ring" aria-hidden="true" />
            </Base.Thumb>
          ))}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}
