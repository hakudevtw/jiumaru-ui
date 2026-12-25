'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/carousel.css';
import '@jiumaru-ui/core/focus.css';
import { ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
import { createContext, useContext, useEffect, useRef, useState, type ComponentProps } from 'react';
import { Button, type ButtonProps } from './button';
import { cx } from './cx';

type Api = NonNullable<UseEmblaCarouselType[1]>;
/** What Embla takes: https://www.embla-carousel.com/ */
export type CarouselOptions = NonNullable<Parameters<typeof useEmblaCarousel>[0]>;
export type CarouselPlugins = NonNullable<Parameters<typeof useEmblaCarousel>[1]>;

type State = { index: number; stops: number; start: boolean; end: boolean };
type Context = State & {
  /** Embla itself, once it is there. */
  api: Api | undefined;
  view: UseEmblaCarouselType[0];
  go: (index: number) => void;
  step: (by: -1 | 1) => void;
};
const CarouselContext = createContext<Context | null>(null);

/** The position of the carousel around it, and `go(index)` to move it. */
export function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) throw new Error('useCarousel needs a <Carousel> around it');
  return context;
}

// asked at each press, so a change of the setting counts at once
const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export type CarouselProps = ComponentProps<'section'> & {
  onIndexChange?: (index: number) => void;
  /** Embla options, such as `{ loop: true }`. */
  opts?: CarouselOptions;
  /** Embla plugins, such as autoplay. */
  plugins?: CarouselPlugins;
};

/** A row that is swiped, dragged or scrolled, one slide at a time. Name it with `aria-label`. */
export function Carousel({
  onIndexChange,
  opts,
  plugins = [],
  className,
  ...props
}: CarouselProps) {
  const [view, api] = useEmblaCarousel({ align: 'start', ...opts }, [
    // two fingers on a trackpad
    WheelGesturesPlugin(),
    ...plugins,
  ]);
  const [state, setState] = useState<State>({ index: 0, stops: 0, start: true, end: true });
  const notify = useRef(onIndexChange);
  useEffect(() => {
    notify.current = onIndexChange;
  });

  useEffect(() => {
    if (!api) return;
    let index = api.selectedScrollSnap();
    const measure = () => {
      const next = api.selectedScrollSnap();
      if (next !== index) notify.current?.(next);
      index = next;
      setState({
        index: next,
        stops: api.scrollSnapList().length,
        start: !api.canScrollPrev(),
        end: !api.canScrollNext(),
      });
    };
    measure();
    api.on('select', measure).on('reInit', measure);
    return () => {
      api.off('select', measure).off('reInit', measure);
    };
  }, [api]);

  const go = (to: number) => api?.scrollTo(to, still());
  const step = (by: -1 | 1) => (by < 0 ? api?.scrollPrev(still()) : api?.scrollNext(still()));

  return (
    <CarouselContext value={{ ...state, api, view, go, step }}>
      <section
        aria-roledescription="carousel"
        {...props}
        className={cx('sk-carousel', className)}
      />
    </CarouselContext>
  );
}

export function CarouselContent({
  className,
  children,
  onKeyDown,
  ...props
}: ComponentProps<'div'>) {
  const { view, step } = useCarousel();
  return (
    <div
      role="group"
      // so the arrow keys move it
      tabIndex={0}
      {...props}
      ref={view}
      className={cx('sk-carousel__view', className)}
      onKeyDown={(event) => {
        onKeyDown?.(event);
        // keys pressed in something on a slide are its own
        if (event.defaultPrevented || event.target !== event.currentTarget) return;
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const rtl = getComputedStyle(event.currentTarget).direction === 'rtl';
        step((event.key === 'ArrowRight') !== rtl ? 1 : -1);
      }}
    >
      <div className="sk-carousel__container">{children}</div>
    </div>
  );
}

/**
 * One slide. `--sk-carousel-size: 50%` on the content shows two at once, and one on a phone;
 * `flexBasis` here holds at every width.
 */
export function CarouselItem({ className, ...props }: ComponentProps<'div'>) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      {...props}
      className={cx('sk-carousel__item', className)}
    />
  );
}

export function CarouselPrevious({ className, ...props }: ButtonProps) {
  const { start, step } = useCarousel();
  return (
    <Button
      size="sm"
      aria-label="Previous slide"
      data-spark="left"
      disabled={start}
      focusableWhenDisabled
      onClick={() => step(-1)}
      {...props}
      className={cx('sk-carousel__previous', className)}
    >
      <ChevronLeftIcon aria-hidden="true" />
    </Button>
  );
}

export function CarouselNext({ className, ...props }: ButtonProps) {
  const { end, step } = useCarousel();
  return (
    <Button
      size="sm"
      aria-label="Next slide"
      disabled={end}
      focusableWhenDisabled
      onClick={() => step(1)}
      {...props}
      className={cx('sk-carousel__next', className)}
    >
      <ChevronRightIcon aria-hidden="true" />
    </Button>
  );
}

/** One dot for each place it stops; press one to go there. */
export function CarouselDots({
  label = 'Slide',
  className,
  ...props
}: ComponentProps<'div'> & {
  /** Goes before the number in each dot's name, for screen readers. */
  label?: string;
}) {
  const { index, stops, go } = useCarousel();
  return (
    <div {...props} className={cx('sk-carousel__dots', className)}>
      {Array.from({ length: stops }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={`${label} ${i + 1}`}
          aria-current={i === index || undefined}
          className="sk-carousel__dot sk-framed"
          onClick={() => go(i)}
        />
      ))}
    </div>
  );
}
