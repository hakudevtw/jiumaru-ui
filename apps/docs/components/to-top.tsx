'use client';
import '@jiumaru-ui/core/avatar.css';
import { ArrowUpIcon } from '@jiumaru-ui/icons';
import { Button } from '@jiumaru-ui/react';
import { useEffect, useRef, useState } from 'react';

/** Back to the top of a long page, once the first screen of it is gone. */
export function ToTop({ label }: { label: string }) {
  const firstScreen = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting));
    observer.observe(firstScreen.current!);
    return () => observer.disconnect();
  }, []);
  return (
    <>
      <span ref={firstScreen} className="to-top__screen" aria-hidden="true" />
      <Button
        className="to-top"
        aria-label={label}
        data-shown={shown || undefined}
        onClick={() => {
          const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
          scrollTo({ top: 0, behavior: still ? 'instant' : 'smooth' });
          // the button is about to go, and must not take the focus with it
          document.querySelector<HTMLElement>('.site-header a')?.focus({ preventScroll: true });
        }}
      >
        <ArrowUpIcon />
      </Button>
    </>
  );
}
