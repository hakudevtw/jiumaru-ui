'use client';
import { Tooltip, TooltipContent, TooltipTrigger } from '@jiumaru-ui/react';
import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Mascot } from './mascot';

/** As in globals.css: below this there is no room beside the mascot. */
const NARROW = '(max-width: 999px)';

/** Any of them the first time, then never the same one twice in a row. */
function pick(count: number, last: number) {
  if (last < 0) return Math.floor(Math.random() * count);
  return (last + 1 + Math.floor(Math.random() * (count - 1))) % count;
}

/**
 * The mascot with the words on its belly. With the pointer on the words it introduces itself in a
 * thought bubble. On touch, which has no hover, a tap anywhere on it does.
 */
export function MascotHello({ intros, children }: { intros: string[]; children: ReactNode }) {
  const head = useRef<HTMLSpanElement>(null);
  // taken from the press: Safari's click does not say what made it
  const press = useRef({ touch: false, wasOpen: false });
  const [open, setOpen] = useState(false);
  const [line, setLine] = useState(-1);
  const [side, setSide] = useState<'left' | 'top'>('left');

  const change = (next: boolean) => {
    if (next && !open) {
      setSide(matchMedia(NARROW).matches ? 'top' : 'left');
      setLine(pick(intros.length, line));
    }
    setOpen(next);
  };
  const tap = (event: MouseEvent) => {
    const { touch, wasOpen } = press.current;
    if (touch && !(event.target as Element).closest('a')) change(!wasOpen);
  };

  return (
    <div
      className="hero__stage"
      // the press itself may close it, so remember how it was
      onPointerDownCapture={(e) =>
        (press.current = { touch: e.pointerType === 'touch', wasOpen: open })
      }
      onClick={tap}
    >
      <Mascot />
      <span ref={head} className="hero__head" aria-hidden="true" />
      <Tooltip open={open} onOpenChange={change} disableHoverablePopup>
        <TooltipTrigger delay={0} closeOnClick={false} render={<div className="hero__words" />}>
          {children}
        </TooltipTrigger>
        <TooltipContent
          className="hero__hello"
          rough={2}
          side={side}
          sideOffset={40}
          anchor={head}
          collisionAvoidance={{ side: 'none' }}
        >
          {intros[line]}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
