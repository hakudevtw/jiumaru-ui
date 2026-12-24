'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/radio.css';
import '@jiumaru-ui/core/carousel.css';
import '@jiumaru-ui/core/focus.css';
import { ChevronLeftIcon, ChevronRightIcon } from '@jiumaru-ui/icons';
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type RefObject,
} from 'react';
import { Button, type ButtonProps } from './button';
import { cx } from './cx';

type State = { index: number; stops: number; start: boolean; end: boolean };
type Context = State & {
  view: RefObject<HTMLDivElement | null>;
  go: (index: number) => void;
  step: (by: number) => void;
};
const CarouselContext = createContext<Context | null>(null);

/** The position of the carousel around it, and `go(index)` to move it. */
export function useCarousel() {
  const context = useContext(CarouselContext);
  if (!context) throw new Error('useCarousel needs a <Carousel> around it');
  return context;
}

const slides = (view: HTMLElement) => [...view.children] as HTMLElement[];
/** How far each slide is from the first, whichever way the text runs. */
const offsets = (view: HTMLElement) => {
  const items = slides(view);
  return items.map((item) => item.offsetLeft - items[0].offsetLeft);
};

export type CarouselProps = ComponentProps<'section'> & {
  onIndexChange?: (index: number) => void;
};

/** A row that is swiped or scrolled, one slide at a time. Name it with `aria-label`. */
export function Carousel({ onIndexChange, className, ...props }: CarouselProps) {
  const view = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<State>({ index: 0, stops: 0, start: true, end: true });
  // where a press is still taking it, so quick presses add up
  const target = useRef<number | null>(null);
  const notify = useRef(onIndexChange);
  useEffect(() => {
    notify.current = onIndexChange;
  });

  useEffect(() => {
    const el = view.current;
    if (!el) return;
    let index = 0;
    let settled: ReturnType<typeof setTimeout>;
    const scrolled = () => {
      measure();
      clearTimeout(settled);
      settled = setTimeout(() => {
        target.current = null;
      }, 150);
    };
    const measure = () => {
      const at = el.scrollLeft;
      const room = Math.abs(el.scrollWidth - el.clientWidth);
      const all = offsets(el);
      // slides that fit beside the last one have no place of their own to stop at
      const stops = room > 1 ? all.filter((x) => Math.abs(x) < room - 1).length + 1 : 1;
      const end = Math.abs(at) >= room - 1;
      const nearest = all.reduce(
        (best, x, i) => (Math.abs(x - at) < Math.abs(all[best] - at) ? i : best),
        0,
      );
      const next = end ? stops - 1 : Math.min(nearest, stops - 1);
      if (next !== index) notify.current?.(next);
      index = next;
      setState((old) =>
        old.index === next &&
        old.stops === stops &&
        old.end === end &&
        old.start === Math.abs(at) <= 1
          ? old
          : { index: next, stops, start: Math.abs(at) <= 1, end },
      );
    };
    measure();
    el.addEventListener('scroll', scrolled, { passive: true });
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    const changed = new MutationObserver(measure);
    changed.observe(el, { childList: true });
    return () => {
      el.removeEventListener('scroll', scrolled);
      clearTimeout(settled);
      resized.disconnect();
      changed.disconnect();
    };
  }, []);

  const go = (index: number) => {
    const el = view.current;
    if (!el) return;
    const to = Math.max(0, Math.min(index, state.stops - 1));
    const left = offsets(el)[to];
    // nothing will scroll, so nothing would clear it
    target.current = to === state.index ? null : to;
    // smooth or not is up to the CSS, which knows about reduced motion
    el.scrollTo({ left });
  };
  const step = (by: number) => go((target.current ?? state.index) + by);

  return (
    <CarouselContext value={{ ...state, view, go, step }}>
      <section
        aria-roledescription="carousel"
        {...props}
        className={cx('sk-carousel', className)}
      />
    </CarouselContext>
  );
}

export function CarouselContent({ className, ...props }: ComponentProps<'div'>) {
  const { view } = useCarousel();
  return (
    <div
      role="group"
      {...props}
      ref={view}
      // so the arrow keys scroll it
      tabIndex={0}
      className={cx('sk-carousel__view', className)}
    />
  );
}

/** One slide. Set `style={{ flexBasis: '50%' }}` to show two at once. */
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
