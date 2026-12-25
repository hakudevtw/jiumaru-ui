/** Round numbers from below `min` to above `max`, about four steps apart. */
export function ticks(min: number, max: number) {
  const span = max > min ? max - min : Math.abs(max) || 1;
  const raw = span / 4;
  const power = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].find((n) => n * power >= raw * 0.999)! * power;
  const from = Math.floor(min / step);
  const to = Math.max(from + 1, Math.ceil(max / step));
  // 3 * 0.1 is 0.30000000000000004
  return Array.from({ length: to - from + 1 }, (_, i) => +((from + i) * step).toPrecision(12));
}

/** A missing value is a gap, not a zero. */
export const amount = (value: unknown) =>
  typeof value === 'number' && Number.isFinite(value) ? value : null;
