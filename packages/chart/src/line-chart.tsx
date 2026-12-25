'use client';
import { Chart, seriesColor, vars, type ChartProps, type ChartSeries, type Place } from './chart';
import { amount } from './scale';

const LOOKS = ['solid', 'dashed', 'dotted'] as const;
const SHAPES = ['circle', 'square', 'triangle'] as const;

export type LineSeries<Row> = ChartSeries<Row> & {
  /** How its line is drawn. Without one, each series takes the next. */
  look?: (typeof LOOKS)[number];
};
export type LineChartProps<Row> = ChartProps<Row> & {
  /** One line for each. A row without a number leaves a gap. */
  series: LineSeries<Row>[];
  /** The lowest number on the side. Default 0, or lower when there are negative values. */
  min?: number;
};

/** Shows how something changes over time. */
export function LineChart<Row>({ data, series, ...props }: LineChartProps<Row>) {
  const look = (line: LineSeries<Row>, index: number) => line.look ?? LOOKS[index % LOOKS.length];
  // after three, the same lines come round with other points
  const shape = (index: number) =>
    SHAPES[(index + Math.floor(index / LOOKS.length)) % SHAPES.length];

  const stretches = (line: LineSeries<Row>, index: number, { at, height }: Place) =>
    data.slice(1).map((row, i) => {
      const [from, to] = [amount(data[i][line.key]), amount(row[line.key])];
      if (from === null || to === null) return null;
      return (
        <div
          key={`${line.key}-${i}`}
          className="sk-chart__line"
          data-look={look(line, index)}
          style={vars({
            '--sk-series': seriesColor(line.color, index),
            '--x': `${((i + 0.5) / data.length) * 100}%`,
            '--y': `${at(from)}%`,
            '--dx': 1 / data.length,
            '--dy': `${((at(to) - at(from)) / 100) * height}px`,
            // starts somewhere else in the drawing each time, or every stretch would look the same
            '--from': `${-i * 53}px`,
          })}
        />
      );
    });

  return (
    <Chart
      {...props}
      data={data}
      series={series}
      thinLabels
      swatch={(line, index) => (
        <span className="sk-chart__swatch" data-look={look(line, index)}>
          <span className="sk-point" data-shape={shape(index)} />
        </span>
      )}
      behind={(place) => series.map((line, index) => stretches(line, index, place))}
      mark={(value, line, index, { at }) =>
        value !== null && (
          <div
            className="sk-point"
            data-shape={shape(index)}
            style={vars({
              '--sk-series': seriesColor(line.color, index),
              '--y': `${at(value)}%`,
            })}
          />
        )
      }
    />
  );
}
