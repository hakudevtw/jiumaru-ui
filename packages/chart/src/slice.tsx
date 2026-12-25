import type { ReactNode } from 'react';
import { vars } from './chart';

/** `inverse` is white dots on black. */
export type SliceLook = 'solid' | 'dots' | 'plain' | 'inverse' | 'grid';

/** A cake slice from the middle to well past the rim, as the corners of a polygon in %. */
function wedge(from: number, to: number) {
  const steps = Math.max(1, Math.ceil((to - from) * 12));
  const corners = Array.from({ length: steps + 1 }, (_, i) => {
    const angle = (from + ((to - from) * i) / steps) * 2 * Math.PI;
    return `${(50 + 75 * Math.sin(angle)).toFixed(2)}% ${(50 - 75 * Math.cos(angle)).toFixed(2)}%`;
  });
  return `polygon(50% 50%,${corners.join(',')})`;
}

/** What is written in a slice, and how far out it is, in % of half the box. */
export type SliceNumber = { text: string; out: number; bare: boolean };

/** Part of a circle, from one share of the way round to another, clockwise from the top. Each has
 * its own piece of the rim, so it can be pulled out. */
export function Slice({
  from,
  to,
  look,
  color,
  active,
  onPoint,
  number,
}: {
  from: number;
  to: number;
  /** `rough` leaves it to the roughness of what it is in. */
  look: SliceLook | 'rough';
  color?: string;
  active?: boolean;
  onPoint?: () => void;
  number?: SliceNumber;
}) {
  const whole = to - from > 0.9999;
  const clipPath = whole ? undefined : wedge(from, to);
  const middle = (from + to) * Math.PI;
  return (
    <span
      className="sk-pie__slice"
      data-active={(active && !whole) || undefined}
      style={vars({
        '--sk-series': color,
        '--out-x': Math.sin(middle).toFixed(3),
        '--out-y': (-Math.cos(middle)).toFixed(3),
      })}
    >
      <span className="sk-pie__inside">
        <i
          className="sk-chart__fill"
          data-look={look}
          style={{ clipPath }}
          onPointerEnter={onPoint}
        />
        {!whole &&
          // two slices that meet draw the same stroke on the same spot
          [from, to % 1].map((at) => (
            <span
              key={at}
              className="sk-pie__edge"
              style={vars({
                '--turn': `${(at * 360 - 90).toFixed(2)}deg`,
                '--from': `${-Math.round(at * 97)}px`,
              })}
            />
          ))}
      </span>
      <span className="sk-pie__rim" style={{ clipPath }} />
      {number && (
        <span
          className="sk-pie__number"
          data-look={look}
          data-bare={number.bare || undefined}
          // it is in the list of names too, for those who hear it
          aria-hidden
          style={{
            left: `${50 + (number.out / 2) * Math.sin(middle)}%`,
            top: `${50 - (number.out / 2) * Math.cos(middle)}%`,
          }}
        >
          {number.text}
        </span>
      )}
    </span>
  );
}

/** The circle that slices are drawn in, and what is written in its hole. */
export function Disc({
  kind,
  size,
  onLeave,
  middle,
  children,
}: {
  kind: 'pie' | 'donut' | 'radial';
  size?: number;
  onLeave?: () => void;
  middle?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div
      className="sk-pie__disc"
      data-kind={kind}
      style={{ width: size }}
      onPointerLeave={(event) => event.pointerType !== 'touch' && onLeave?.()}
    >
      {children}
      {kind !== 'pie' && (
        <div className="sk-pie__middle" onPointerEnter={onLeave}>
          {middle}
        </div>
      )}
    </div>
  );
}
