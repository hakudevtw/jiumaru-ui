'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/selected.css';
import '@jiumaru-ui/core/chart.css';
import type { ComponentProps } from 'react';
import { vars } from './chart';
import { amount } from './scale';

export type HeatmapProps<Row> = Omit<ComponentProps<'table'>, 'children' | 'aria-label'> & {
  /** Says what the chart shows, to someone who cannot see it. */
  'aria-label': string;
  data: Row[];
  /** Which value of a row names its column. */
  x: keyof Row & string;
  /** Which value of a row names its row. */
  y: keyof Row & string;
  /** The number that fills the square. */
  value: keyof Row & string;
  /** Any CSS colour. */
  color?: string;
  /** How numbers are written, as in `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions;
  locale?: Intl.LocalesArgument;
};

/** Draft. Squares that are darker the larger their number, such as a risk matrix. Columns and rows
 * are in the order they first appear in. */
export function Heatmap<Row>({
  data,
  x,
  y,
  value,
  color,
  format,
  locale = 'en-US',
  className,
  ...props
}: HeatmapProps<Row>) {
  const number = new Intl.NumberFormat(locale, format);
  const names = (key: keyof Row) => [...new Set(data.map((row) => String(row[key])))];
  const across = names(x);
  const largest = data.reduce((a, row) => Math.max(a, amount(row[value]) ?? 0), 0);
  return (
    <table {...props} className={['sk-heatmap', className].filter(Boolean).join(' ')}>
      <thead>
        <tr>
          <td />
          {across.map((name) => (
            <th key={name} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {names(y).map((down) => (
          <tr key={down}>
            <th scope="row">{down}</th>
            {across.map((name) => {
              const row = data.find((r) => String(r[x]) === name && String(r[y]) === down);
              const n = row ? amount(row[value]) : null;
              const share = n === null || !largest ? 0 : Math.max(0, n) / largest;
              return (
                <td
                  key={name}
                  // past the middle the square is dark enough to need the paper's colour on it
                  data-dark={share > 0.55 || undefined}
                  style={vars({
                    '--sk-series': color ?? 'var(--sk-chart-1, var(--sk-ink))',
                    '--share': `${Math.round(share * 100)}%`,
                  })}
                >
                  {n === null ? '–' : number.format(n)}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
