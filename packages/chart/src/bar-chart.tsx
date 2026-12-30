'use client';
import { amount } from './scale';
import { Line } from './line';
import { Chart, seriesColor, vars, type ChartProps, type ChartSeries } from './chart';

const LOOKS = ['plain', 'solid', 'dots', 'grid'] as const;
/** Under lines the bars stay light as long as they can: a black one hides the line. */
const UNDER_LINES = ['plain', 'dots', 'grid', 'solid'] as const;
const LINES = ['solid', 'dashed', 'dotted'] as const;
const SHAPES = ['circle', 'square', 'triangle'] as const;
/** The highlight needs room above it and below it; a shorter bar takes a shorter one. */
const SHINE_FROM = 60;
const SHORT_SHINE_FROM = 34;

export type BarSeries<Row> = ChartSeries<Row> & {
  /** How its bars are filled. Without one, each series takes the next. */
  look?: (typeof LOOKS)[number];
};
export type BarChartProps<Row> = ChartProps<Row> & {
  /** One bar for each, side by side. Up to four can be told apart. */
  series: BarSeries<Row>[];
  /** Drawn as lines over the bars, on the same scale. Only over bars that stand side by side. */
  lines?: ChartSeries<Row>[];
  /** The widest a bar gets, in px; they narrow when there is less room. Default 40. */
  barWidth?: number;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  /** One bar for each place, the series on top of each other. */
  stacked?: boolean;
  /** Lies the bars down, for long names or many of them. */
  horizontal?: boolean;
  /** Writes each number at the end of its bar, or the total at the end of a stack. */
  values?: boolean;
  /** The place to look at, as `x` names it. The bars of the others are drawn faintly. */
  highlight?: string;
};

/** Compares a few things by height. The bars always start from 0. */
export function BarChart<Row>({
  barWidth,
  values: written,
  highlight,
  style,
  series: bars,
  lines: over = [],
  ...props
}: BarChartProps<Row>) {
  const lines = props.stacked || props.horizontal ? [] : over;
  const look = (series: BarSeries<Row>, index: number) =>
    series.look ?? (lines.length ? UNDER_LINES : LOOKS)[index % LOOKS.length];
  return (
    <Chart
      {...props}
      series={[...bars, ...lines]}
      behind={({ at, height }) =>
        lines.map((line, i) => (
          <Line
            key={line.key}
            spots={props.data.map((row, place) => {
              const value = amount(row[line.key]);
              return value === null ? null : { x: (place + 0.5) / props.data.length, y: at(value) };
            })}
            height={height}
            look={LINES[i % LINES.length]}
            color={seriesColor(line.color, bars.length + i)}
          />
        ))
      }
      data-mixed={lines.length ? '' : undefined}
      data-values={written || undefined}
      style={{ ...vars({ '--sk-bar-width': barWidth && `${barWidth}px` }), ...style }}
      swatch={(series, index) =>
        index < bars.length ? (
          <span className="sk-chart__swatch sk-chart__swatch--bar">
            <span className="sk-bar" data-look={look(series, index)}>
              <i />
            </span>
          </span>
        ) : (
          <span
            className="sk-chart__swatch"
            data-look={LINES[(index - bars.length) % LINES.length]}
          >
            <span className="sk-point" data-shape={SHAPES[(index - bars.length) % SHAPES.length]} />
          </span>
        )
      }
      mark={(value, series, index, { at, height }, { row, values, write }) => {
        if (index >= bars.length)
          return (
            value !== null && (
              <div
                className="sk-point"
                data-shape={SHAPES[(index - bars.length) % SHAPES.length]}
                style={vars({
                  '--sk-series': seriesColor(series.color, index),
                  '--y': `${at(value)}%`,
                })}
              />
            )
          );
        // stacked, a bar starts where those before it on the same side of 0 end
        const base = props.stacked
          ? values
              .slice(0, index)
              .reduce<number>(
                (sum, other) =>
                  Math.sign(other ?? 0) === Math.sign(value ?? 0) ? sum + (other ?? 0) : sum,
                0,
              )
          : 0;
        const end = base + (value ?? 0);
        const [top, bottom] = [at(Math.max(base, end)), at(Math.min(base, end))];
        // the highlight is drawn for a standing bar
        const tall = ((bottom - top) / 100) * height;
        const drawn = look(series, index);
        const shine =
          drawn === 'solid' && !props.horizontal && tall > SHORT_SHINE_FROM
            ? tall > SHINE_FROM
              ? 'long'
              : 'short'
            : undefined;
        // standing on each other, bars are drawn as one: no corners where they meet
        const joins = props.stacked && !props.horizontal;
        const above = values
          .slice(index + 1)
          .some((other) => !!other && Math.sign(other) === Math.sign(value ?? 0));
        const color = seriesColor(series.color, index);
        const faint = highlight !== undefined && String(row[props.x]) !== highlight;
        // a stack has one number, the total, at the end of what is above 0
        const total = values.reduce<number>((a, b) => a + (b ?? 0), 0);
        const number = props.stacked ? (index === values.length - 1 ? total : null) : value;
        const edge = props.stacked
          ? values.reduce<number>((a, b) => a + Math.max(0, b ?? 0), 0)
          : (value ?? 0);
        return (
          <div
            className="sk-chart__slot"
            style={vars({
              '--sk-series': faint ? `color-mix(in oklab, ${color} 35%, var(--sk-bg))` : color,
            })}
          >
            {!!value && (
              <div
                className="sk-bar"
                data-look={drawn}
                data-shine={shine}
                data-under={(joins && above) || undefined}
                data-over={(joins && base !== 0) || undefined}
                data-below={(!props.horizontal && value < 0) || undefined}
                style={vars(
                  props.horizontal
                    ? { '--x': `${100 - bottom}%`, '--w': `${bottom - top}%` }
                    : { '--y': `${top}%`, '--h': `${bottom - top}%` },
                )}
              >
                <i />
              </div>
            )}
            {written && number !== null && (
              <span
                className="sk-chart__value"
                data-below={edge < 0 || undefined}
                style={vars({ '--y': `${at(edge)}%`, '--x': `${100 - at(edge)}%` })}
              >
                {write(number)}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}
