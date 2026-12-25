import { vars } from './chart';

/** How many of the drawings there are to cut a line from. */
export type LineLook = 'solid' | 'dashed' | 'dotted';
/** Where a point is: `x` from 0 to 1 across, `y` in % from the top. */
export type Spot = { x: number; y: number };

/** The stretches that join points up. Nothing is drawn to or from a missing one. */
export function Line({
  spots,
  height,
  look = 'solid',
  color,
  bare,
}: {
  spots: (Spot | null)[];
  height: number;
  look?: LineLook;
  color?: string;
  /** No points are drawn over its corners. */
  bare?: boolean;
}) {
  return spots.slice(1).map((to, i) => {
    const from = spots[i];
    if (!from || !to) return null;
    return (
      <span
        key={i}
        className="sk-chart__line"
        data-look={look}
        data-bare={bare || undefined}
        style={vars({
          '--sk-series': color,
          '--x': `${from.x * 100}%`,
          '--y': `${from.y}%`,
          '--dx': to.x - from.x,
          '--dy': `${((to.y - from.y) / 100) * height}px`,
          // starts somewhere else in the drawing each time, or every stretch would look the same
          '--from': `${-i * 53}px`,
        })}
      />
    );
  });
}
