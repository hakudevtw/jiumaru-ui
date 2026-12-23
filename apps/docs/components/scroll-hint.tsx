import drawing from '../lib/scroll-hint.json';

// traced with the y axis pointing up
const FLIP = 'translate(0 1488) scale(1 -1)';

/** "Scroll down", a mouse and a looped arrow in the icons' stroke; the arrow keeps drawing itself. Goes to the next section. */
export function ScrollHint({ href }: { href: string }) {
  return (
    <a className="scroll-hint" href={href} aria-label="Scroll down" lang="en">
      <svg viewBox="0 0 1152 1488" fill="currentColor" aria-hidden="true">
        {/* the middle of the line: a wide pen along it uncovers the drawing from start to end */}
        <mask id="scroll-hint-pen" maskUnits="userSpaceOnUse" width="1152" height="1488">
          <path
            className="scroll-hint__pen"
            d="M39 4C52 4 61 13 54 22C49 28 40 25 43 18.5C46 12.5 55 19 53.5 31C52.6 38 50 45 48.4 52.5"
            transform="translate(23.04 864) scale(11.52)"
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
    </a>
  );
}
