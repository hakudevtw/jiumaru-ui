'use client';
import { Chart, seriesColor, vars, type ChartProps } from './chart';
import { Line } from './line';
import { amount } from './scale';

export type ParetoChartProps<Row> = Omit<ChartProps<Row>, 'target'> & {
  /** Which value of a row to count. */
  value: keyof Row & string;
  /** What the bars and the running total are called. */
  labels: [count: string, total: string];
};

/** Draft. The largest causes first, with a line for the total so far, to see which few matter most.
 * Both are on the same scale. */
export function ParetoChart<Row>({ data, value, labels, ...props }: ParetoChartProps<Row>) {
  let sum = 0;
  const rows = data
    .toSorted((a, b) => (amount(b[value]) ?? 0) - (amount(a[value]) ?? 0))
    .map((row) => ({ ...row, total: (sum += amount(row[value]) ?? 0) }) as Row & { total: number });
  const color = seriesColor(undefined, 1);
  return (
    <Chart
      {...props}
      data={rows}
      thinLabels
      series={[
        { key: value, label: labels[0] },
        { key: 'total', label: labels[1] },
      ]}
      swatch={(_, index) =>
        index ? (
          <span className="sk-chart__swatch" data-look="solid">
            <span className="sk-point" data-shape="circle" />
          </span>
        ) : (
          <span className="sk-chart__swatch sk-chart__swatch--bar">
            <span className="sk-bar" data-look="plain">
              <i />
            </span>
          </span>
        )
      }
      behind={({ at, height }) => (
        <Line
          spots={rows.map((row, i) => ({ x: (i + 0.5) / rows.length, y: at(row.total) }))}
          height={height}
          color={color}
        />
      )}
      mark={(n, _, index, { at }) => {
        if (n === null) return null;
        if (index)
          return (
            <div
              className="sk-point"
              data-shape="circle"
              style={vars({ '--sk-series': color, '--y': `${at(n)}%` })}
            />
          );
        return (
          <div
            className="sk-chart__slot"
            style={vars({ '--sk-series': seriesColor(undefined, 0) })}
          >
            <div
              className="sk-bar"
              data-look="plain"
              style={vars({ '--y': `${at(n)}%`, '--h': `${at(0) - at(n)}%` })}
            >
              <i />
            </div>
          </div>
        );
      }}
    />
  );
}
