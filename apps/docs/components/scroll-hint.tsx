'use client';
import drawing from '../lib/scroll-hint.json';

// traced with the y axis pointing up
const FLIP = 'translate(0 1552) scale(1 -1)';

/**
 * "Scroll down", a mouse and a looped arrow in the icons' stroke; the arrow keeps drawing itself.
 * A link to the next section with `href`, otherwise a button that calls `onPress`.
 */
export function ScrollHint({ href, onPress }: { href?: string; onPress?: () => void }) {
  const drawn = (
    <>
      <span className="sk-spark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <svg viewBox="0 0 1056 1552" fill="currentColor" aria-hidden="true">
        {/* the middle of the line: a wide pen along it uncovers the drawing from start to end */}
        <mask
          id="scroll-hint-pen"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1056"
          height="1552"
        >
          <path
            className="scroll-hint__pen"
            d="M39 4C52 4 61 13 54 22C49 28 40 25 43 18.5C46 12.5 55 19 53.5 31C52.6 38 50 45 48.4 52.5"
            transform="translate(-24.96 928) scale(11.52)"
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </mask>
        <path transform={FLIP} d={drawing.words} />
        <g className="scroll-hint__mouse" transform={FLIP}>
          <path d={drawing.mouse} />
          <path className="scroll-hint__wheel" d={drawing.wheel} />
        </g>
        <g className="scroll-hint__arrow">
          <g mask="url(#scroll-hint-pen)">
            <path className="scroll-hint__line" transform={FLIP} d={drawing.line} />
          </g>
          <path className="scroll-hint__head" transform={FLIP} d={drawing.head} />
        </g>
      </svg>
    </>
  );
  if (!href)
    return (
      <button
        type="button"
        className="scroll-hint"
        aria-label="Scroll down"
        lang="en"
        onClick={onPress}
      >
        {drawn}
      </button>
    );
  return (
    <a
      className="scroll-hint"
      href={href}
      aria-label="Scroll down"
      lang="en"
      onClick={(e) => {
        // scroll without changing the address: iOS Safari ran the jump to the hash twice
        e.preventDefault();
        document.querySelector(href)?.scrollIntoView();
      }}
    >
      {drawn}
    </a>
  );
}
