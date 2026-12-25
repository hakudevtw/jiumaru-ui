import { scaleLinear } from 'd3-scale';

/** Round numbers from below `min` to above `max`, about four steps apart, and where a value sits
 * between them, in % from the top. */
export function scale(min: number, max: number) {
  // with nothing to spread between, d3 would put every value in the middle
  const to = max > min ? max : min + (Math.abs(min) || 1);
  const y = scaleLinear().domain([min, to]).range([100, 0]).nice(4).clamp(true);
  return { steps: y.ticks(4), at: (value: number) => y(value) };
}

/** A missing value is a gap, not a zero. */
export const amount = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;
