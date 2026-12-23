import drawing from '../lib/scroll-hint.json';

/** A mouse, a looped arrow and "Scroll down" in the icons' stroke; the arrow keeps drawing itself. Goes to the next section. */
export function ScrollHint({ href }: { href: string }) {
  return (
    <a className="scroll-hint" href={href} aria-label="Scroll down" lang="en">
      <svg viewBox="0 0 1536 1600" fill="currentColor" aria-hidden="true">
        {/* the middle of the line: a wide pen along it uncovers the drawing from start to end */}
        <mask id="scroll-hint-pen" maskUnits="userSpaceOnUse" width="1536" height="1600">
          <path
            className="scroll-hint__pen"
            d="M39 4C52 4 61 13 54 22C49 28 40 25 43 18.5C46 12.5 55 19 53.5 31C52.6 38 50 45 48.4 52.5"
            transform="translate(215.04 560) scale(11.52)"
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth={5}
            strokeLinecap="round"
          />
        </mask>
        {/* traced with the y axis pointing up */}
        <g transform="translate(0 1600) scale(1 -1)">
          <path className="scroll-hint__mouse" d={drawing.mouse} />
          <path className="scroll-hint__wheel" d={drawing.wheel} />
          <path className="scroll-hint__head" d={drawing.head} />
          <path d={drawing.words} />
        </g>
        <g mask="url(#scroll-hint-pen)">
          <path
            className="scroll-hint__line"
            transform="translate(0 1600) scale(1 -1)"
            d={drawing.line}
          />
        </g>
      </svg>
    </a>
  );
}
