import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/chart.css';
import type { ComponentProps, ReactNode } from 'react';
import { Disc, Slice, type SliceLook } from './slice';

/** How it is filled, from roughness 1 to 3. */
const ROUGH = ['solid', 'inverse', 'grid'] as const;

export type RadialChartProps = Omit<ComponentProps<'div'>, 'children'> & {
  /** How far along it is. */
  value: number;
  /** What `value` is when it is done. Default 100. */
  max?: number;
  /** What it is about, written under the ring. */
  label: string;
  /** Written in the ring instead of the percentage. */
  children?: ReactNode;
  /** How it is filled: black, white dots on black, or a grid. Default 3. */
  rough?: 1 | 2 | 3;
  /** A filling of your own choice, instead of the one that goes with `rough`. */
  look?: SliceLook;
  /** Any CSS colour. The ink without one. */
  color?: string;
  /** Width of the ring in px. Default 136. */
  size?: number;
  /** The language the percentage is written in. Default `en-US`. */
  locale?: Intl.LocalesArgument;
};

/** Shows how much of one goal is done. */
export function RadialChart({
  value,
  max = 100,
  label,
  children,
  rough,
  look = rough && ROUGH[rough - 1],
  color,
  size,
  locale = 'en-US',
  className,
  ...props
}: RadialChartProps) {
  const share = max > 0 ? Math.min(1, Math.max(0, value / max)) : 0;
  // "100%" is only for what is done, however close it gets
  const percent = new Intl.NumberFormat(locale, { style: 'percent' }).format(
    Math.floor(share * 100 + 1e-9) / 100,
  );
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.min(max, Math.max(0, value))}
      aria-valuetext={percent}
      {...props}
      className={['sk-radial', className].filter(Boolean).join(' ')}
    >
      <Disc kind="radial" size={size} middle={children ?? <b>{percent}</b>}>
        {/* the empty ring, and what is done over it */}
        <Slice from={0} to={1} look="plain" />
        {share > 0 && <Slice from={0} to={share} look={look ?? 'rough'} color={color} />}
      </Disc>
      <span className="sk-radial__label">{label}</span>
    </div>
  );
}
