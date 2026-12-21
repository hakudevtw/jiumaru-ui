import { Slider as Base } from '@base-ui/react/slider';
import type { ComponentProps } from 'react';

export type SliderProps = Omit<
  ComponentProps<typeof Base.Root<number>>,
  'className' | 'children' | 'orientation'
> & {
  rough?: 1 | 2 | 3;
  className?: string;
};

/** Single thumb, horizontal. Name it with `aria-label`. */
export function Slider({ rough, className, 'aria-label': label, ...props }: SliderProps) {
  return (
    <Base.Root
      {...props}
      data-rough={rough}
      className={['sk-slider', className].filter(Boolean).join(' ')}
    >
      <Base.Control className="sk-slider__control">
        <Base.Track className="sk-slider__track">
          <Base.Thumb className="sk-slider__thumb" aria-label={label}>
            <span className="sk-slider__rough" aria-hidden="true" />
            <span className="sk-slider__ring" aria-hidden="true" />
          </Base.Thumb>
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}
