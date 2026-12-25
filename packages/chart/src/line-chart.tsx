'use client';
import { Chart, seriesColor, vars, type ChartProps, type ChartSeries } from './chart';
import { Line } from './line';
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
  /** Where the names of the lines are: above the chart, or beside the end of each line. */
  names?: 'legend' | 'end';
};

/** Shows how something changes over time. */
export function LineChart<Row>({ data, series, names, ...props }: LineChartProps<Row>) {
  const look = (line: LineSeries<Row>, index: number) => line.look ?? LOOKS[index % LOOKS.length];
  // after three, the same lines come round with other points
  const shape = (index: number) =>
    SHAPES[(index + Math.floor(index / LOOKS.length)) % SHAPES.length];

  return (
    <Chart
      {...props}
      data={data}
      series={series}
      thinLabels
      goalInside
      endMark={
        names === 'end'
          ? (_, index) => <span className="sk-point" data-shape={shape(index)} />
          : undefined
      }
      swatch={(line, index) => (
        <span className="sk-chart__swatch" data-look={look(line, index)}>
          <span className="sk-point" data-shape={shape(index)} />
        </span>
      )}
      behind={({ at, height }) =>
        series.map((line, index) => (
          <Line
            key={line.key}
            spots={data.map((row, i) => {
              const value = amount(row[line.key]);
              return value === null ? null : { x: (i + 0.5) / data.length, y: at(value) };
            })}
            height={height}
            look={look(line, index)}
            color={seriesColor(line.color, index)}
          />
        ))
      }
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
