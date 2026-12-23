import drawing from '../lib/scroll-hint.json';

/** A mouse, three arrows and "Scroll down", drawn in the icons' stroke. Goes to the next section. */
export function ScrollHint({ href }: { href: string }) {
  return (
    <a className="scroll-hint" href={href} aria-label="Scroll down" lang="en">
      <svg viewBox="0 0 1536 1536" fill="currentColor" aria-hidden="true">
        {/* traced with the y axis pointing up */}
        <g transform="translate(0 1536) scale(1 -1)">
          {Object.entries(drawing).map(([part, d]) => (
            <path key={part} className={`scroll-hint__${part}`} d={d} />
          ))}
        </g>
      </svg>
    </a>
  );
}
