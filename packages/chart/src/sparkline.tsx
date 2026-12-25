import type { ComponentProps } from 'react';
import { vars } from './chart';
import { Line, type LineLook } from './line';
import { amount } from './scale';

export type SparklineProps = Omit<ComponentProps<'span'>, 'children' | 'aria-label'> & {
  /** Says what the line shows, to someone who cannot see it. */
  'aria-label': string;
  /** The numbers in order. A missing one leaves a gap. */
  data: (number | null)[];
  /** In px. Default 120. */
  width?: number;
  /** In px. Default 32. */
  height?: number;
  look?: LineLook;
  /** Any CSS colour. The ink without one. */
  color?: string;
};

/** A line without axes, small enough to sit beside a number. Its point is the latest value. */
export function Sparkline({
  data,
  width = 120,
  height = 32,
  look,
  color,
  className,
  style,
  ...props
}: SparklineProps) {
  const values = data.map(amount);
  const known = values.filter((value) => value !== null);
  const [min, max] = [Math.min(...known), Math.max(...known)];
  const spots = values.map((value, i) =>
    value === null
      ? null
      : {
          x: values.length > 1 ? i / (values.length - 1) : 0.5,
          y: max > min ? ((max - value) / (max - min)) * 100 : 50,
        },
  );
  const last = spots.findLast((spot) => spot !== null);
  return (
    <span
      role="img"
      {...props}
      className={['sk-sparkline', className].filter(Boolean).join(' ')}
      style={{ ...vars({ '--sk-series': color }), width, height, ...style }}
    >
      <span className="sk-sparkline__plot">
        {/* the drawing keeps 8px free all round, for the point */}
        <Line spots={spots} height={height - 16} look={look} color={color} bare />
        {last && (
          <span
            className="sk-point"
            style={{ ...vars({ '--y': `${last.y}%` }), left: `${last.x * 100}%` }}
          />
        )}
      </span>
    </span>
  );
}
