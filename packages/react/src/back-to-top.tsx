'use client';
import '@jiumaru-ui/core/avatar.css';
import '@jiumaru-ui/core/back-to-top.css';
import { ArrowUpIcon } from '@jiumaru-ui/icons';
import { useEffect, useState, type RefObject } from 'react';
import { Button, type ButtonProps } from './button';
import { cx } from './cx';

export type BackToTopProps = Omit<ButtonProps, 'variant' | 'size' | 'loading'> & {
  /** Its name, for screen readers. */
  label?: string;
  /** How far down it appears, in pixels. One screen by default. */
  after?: number;
  /** What scrolls, when that is not the page. Put the button beside it, in a positioned box. */
  target?: RefObject<HTMLElement | null>;
};

/** Back to the top of a long page. It shows once the first screen is gone. */
export function BackToTop({
  label = 'Back to top',
  after,
  target,
  className,
  onClick,
  children,
  ...props
}: BackToTopProps) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const box = target?.current;
    const scroller = box ?? window;
    const look = () =>
      setShown((box?.scrollTop ?? scrollY) > (after ?? box?.clientHeight ?? innerHeight));
    look();
    scroller.addEventListener('scroll', look, { passive: true });
    return () => scroller.removeEventListener('scroll', look);
  }, [after, target]);
  return (
    <Button
      aria-label={label}
      {...props}
      data-shown={shown || undefined}
      data-inside={target ? '' : undefined}
      className={cx('sk-to-top', className)}
      onClick={(event) => {
        onClick?.(event);
        const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const start = target?.current ?? document.body;
        (target?.current ?? window).scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
        // the button is about to go: the next Tab starts from the top too
        const own = start.getAttribute('tabindex');
        if (own === null) start.setAttribute('tabindex', '-1');
        start.focus({ preventScroll: true });
        if (own === null) start.removeAttribute('tabindex');
      }}
    >
      {children ?? <ArrowUpIcon aria-hidden="true" />}
    </Button>
  );
}
