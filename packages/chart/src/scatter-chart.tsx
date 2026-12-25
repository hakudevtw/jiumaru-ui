'use client';
import { Tooltip, TooltipContent } from '@jiumaru-ui/react';
import { useState, type KeyboardEvent } from 'react';
import { vars, type ChartProps } from './chart';
import { amount, scale } from './scale';

const SHAPES = ['circle', 'square', 'triangle'] as const;
/** Black, white and grey, so groups are told apart from afar too, until they are given colours. */
const FILLS = [
  'var(--sk-mark)',
  'var(--sk-mark-paper)',
  'color-mix(in oklab, var(--sk-mark) 40%, var(--sk-mark-paper))',
];

export type ScatterChartProps<Row> = Omit<ChartProps<Row>, 'x' | 'target'> & {
  /** Which value of a row is how far across it is. */
  x: keyof Row & string;
  /** Which value of a row is how high up it is. */
  y: keyof Row & string;
  /** What the numbers along the bottom are. */
  xLabel: string;
  /** What the numbers at the side are. */
  yLabel: string;
  /** Which value of a row says what the point is, for the tooltip. */
  name?: keyof Row & string;
  /** Which value of a row sorts it into a group. Up to three can be told apart. */
  group?: keyof Row & string;
  /** Any CSS colours for the groups, in order of appearance. Without them they are `--sk-chart-1`
   * (2, 3…), and then black, white and grey. */
  colors?: string[];
};

/** Shows whether two numbers go together. Neither side has to start from 0. */
export function ScatterChart<Row>({
  data,
  x,
  y,
  xLabel,
  yLabel,
  name,
  group,
  colors,
  height = 280,
  format,
  locale = 'en-US',
  className,
  style,
  ...props
}: ScatterChartProps<Row>) {
  const [active, setActive] = useState<{ index: number; anchor: Element }>();
  const [tabStop, setTabStop] = useState(0);
  const number = new Intl.NumberFormat(locale, format);
  const groups = group ? [...new Set(data.map((row) => String(row[group])))] : [];
  // from left to right, which is also the order the arrow keys go in
  const points = data
    .flatMap((row) => {
      const [across, up] = [amount(row[x]), amount(row[y])];
      if (across === null || up === null) return [];
      const kind = group ? groups.indexOf(String(row[group])) : 0;
      return { across, up, kind, name: name && String(row[name]) };
    })
    .toSorted((a, b) => a.across - b.across);
  const over = (values: number[]) =>
    values.length ? scale(Math.min(...values), Math.max(...values)) : scale(0, 0);
  const side = over(points.map((point) => point.up));
  const bottom = over(points.map((point) => point.across));
  const left = (value: number) => `${100 - bottom.at(value)}%`;

  const last = points.length - 1;
  const stop = Math.min(tabStop, Math.max(0, last));
  const move = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const to = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const all = event.currentTarget.parentElement!.querySelectorAll<HTMLElement>(
      ':scope > .sk-chart__spot',
    );
    all[Math.min(last, Math.max(0, to))].focus();
  };
  const mark = (kind: number) => (
    <span
      className="sk-point"
      data-shape={SHAPES[kind % SHAPES.length]}
      style={vars({
        '--sk-fill':
          colors?.[kind] ??
          `var(--sk-chart-${kind + 1}, ${FILLS[groups.length > 1 ? kind % FILLS.length : 1]})`,
      })}
    />
  );
  const current = active && points[active.index];

  return (
    <figure
      {...props}
      className={['sk-chart', className].filter(Boolean).join(' ')}
      style={{ ...vars({ '--sk-chart-height': `${height}px` }), ...style }}
    >
      {groups.length > 1 && (
        <div className="sk-chart__legend">
          {groups.map((label, i) => (
            <span key={label} className="sk-chart__key">
              <span className="sk-chart__swatch sk-chart__swatch--point">{mark(i)}</span>
              {label}
            </span>
          ))}
        </div>
      )}
      <div className="sk-chart__title">{yLabel}</div>
      <div className="sk-chart__ticks" aria-hidden>
        {side.steps.map((step) => (
          <span key={step} style={vars({ '--y': `${side.at(step)}%` })}>
            {number.format(step)}
          </span>
        ))}
      </div>
      <div
        className="sk-chart__plot"
        onPointerLeave={(event) => event.pointerType !== 'touch' && setActive(undefined)}
      >
        {side.steps.slice(1).map((step) => (
          <div key={step} className="sk-chart__grid" style={vars({ '--y': `${side.at(step)}%` })} />
        ))}
        <div className="sk-chart__axis" style={vars({ '--y': '100%' })} />
        <div className="sk-chart__axis" data-upright style={vars({ '--x': '0%' })} />
        {points.map((point, index) => (
          <div
            key={index}
            role="img"
            className="sk-chart__spot sk-framed"
            tabIndex={index === stop ? 0 : -1}
            data-active={active?.index === index || undefined}
            aria-label={[
              point.name,
              group && groups[point.kind],
              `${xLabel} ${number.format(point.across)}`,
              `${yLabel} ${number.format(point.up)}`,
            ]
              .filter(Boolean)
              .join(', ')}
            style={vars({
              '--x': left(point.across),
              '--y': `${side.at(point.up)}%`,
            })}
            onPointerEnter={(event) => setActive({ index, anchor: event.currentTarget })}
            onFocus={(event) => {
              setTabStop(index);
              setActive({ index, anchor: event.currentTarget });
            }}
            onBlur={() => setActive(undefined)}
            onKeyDown={(event) => move(event, index)}
          >
            {mark(point.kind)}
          </div>
        ))}
      </div>
      <div className="sk-chart__ticks" data-across aria-hidden>
        {bottom.steps.map((step) => (
          <span key={step} style={vars({ '--x': left(step) })}>
            {number.format(step)}
          </span>
        ))}
      </div>
      <div className="sk-chart__title" data-across>
        {xLabel}
      </div>
      <Tooltip
        open={current !== undefined}
        onOpenChange={(open) => !open && setActive(undefined)}
        disableHoverablePopup
      >
        <TooltipContent anchor={active?.anchor} className="sk-chart__tooltip" aria-hidden>
          {current && (
            <>
              {[current.name, group && groups[current.kind]].filter(Boolean).join(' · ')}
              <div className="sk-chart__rows" data-pairs>
                <span>{xLabel}</span>
                <b>{number.format(current.across)}</b>
                <span>{yLabel}</span>
                <b>{number.format(current.up)}</b>
              </div>
            </>
          )}
        </TooltipContent>
      </Tooltip>
    </figure>
  );
}
