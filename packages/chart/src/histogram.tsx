'use client';
import { BarChart, type BarChartProps } from './bar-chart';

type Bin = { range: string; count: number };

export type HistogramProps = Omit<
  BarChartProps<Bin>,
  'data' | 'x' | 'series' | 'stacked' | 'horizontal' | 'highlight'
> & {
  /** The measurements, in any order. */
  data: number[];
  /** How many equal ranges they are counted in. Default: the square root of how many there are. */
  bins?: number;
  /** What the count is called, in the tooltip. */
  label: string;
};

/** Draft. Shows how measurements are spread: how many fall in each range. */
export function Histogram({ data, bins, label, locale = 'en-US', ...props }: HistogramProps) {
  const known = data.filter(Number.isFinite);
  const [min, max] = known.length ? [Math.min(...known), Math.max(...known)] : [0, 0];
  const count = Math.max(1, Math.round(bins ?? Math.sqrt(known.length)));
  const width = (max - min) / count || 1;
  const edge = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });
  const rows = Array.from({ length: count }, (_, i) => ({
    range: `${edge.format(min + i * width)}–${edge.format(min + (i + 1) * width)}`,
    count: 0,
  }));
  // the largest belongs to the last range, not to one after it
  for (const value of known) rows[Math.min(count - 1, Math.floor((value - min) / width))].count++;
  return (
    <BarChart
      barWidth={400}
      {...props}
      className={['sk-chart--histogram', props.className].filter(Boolean).join(' ')}
      locale={locale}
      data={rows}
      x="range"
      series={[{ key: 'count', label }]}
    />
  );
}
