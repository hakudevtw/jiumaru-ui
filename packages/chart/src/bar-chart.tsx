'use client';
import { Chart, seriesColor, vars, type ChartProps, type ChartSeries } from './chart';

const LOOKS = ['plain', 'solid', 'dots', 'grid'] as const;
/** The highlight needs room above it and below it. */
const SHINE_FROM = 60;

export type BarSeries<Row> = ChartSeries<Row> & {
  /** How its bars are filled. Without one, each series takes the next. */
  look?: (typeof LOOKS)[number];
};
export type BarChartProps<Row> = ChartProps<Row> & {
  /** One bar for each, side by side. Up to four can be told apart. */
  series: BarSeries<Row>[];
  /** The widest a bar gets, in px; they narrow when there is less room. Default 40. */
  barWidth?: number;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
};

/** Compares a few things by height. The bars always start from 0. */
export function BarChart<Row>({ barWidth, style, ...props }: BarChartProps<Row>) {
  const look = (series: BarSeries<Row>, index: number) =>
    series.look ?? LOOKS[index % LOOKS.length];
  return (
    <Chart
      {...props}
      style={{ ...vars({ '--sk-bar-width': barWidth && `${barWidth}px` }), ...style }}
      swatch={(series, index) => (
        <span className="sk-chart__swatch sk-chart__swatch--bar">
          <span className="sk-bar" data-look={look(series, index)}>
            <i />
          </span>
        </span>
      )}
      mark={(value, series, index, { at, height }) => {
        const [top, bottom] = [at(Math.max(0, value ?? 0)), at(Math.min(0, value ?? 0))];
        const tall = ((bottom - top) / 100) * height > SHINE_FROM;
        const drawn = look(series, index);
        return (
          <div
            className="sk-chart__slot"
            style={vars({ '--sk-series': seriesColor(series.color, index) })}
          >
            {!!value && (
              <div
                className="sk-bar"
                data-look={drawn}
                data-shine={(drawn === 'solid' && tall) || undefined}
                data-below={value < 0 || undefined}
                style={vars({ '--y': `${top}%`, '--h': `${bottom - top}%` })}
              >
                <i />
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
