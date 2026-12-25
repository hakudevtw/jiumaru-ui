import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/separator.css';
import '@jiumaru-ui/core/focus.css';
import '@jiumaru-ui/core/chart.css';
import { Tooltip, TooltipContent } from '@jiumaru-ui/react';
import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentProps,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { amount, scale } from './scale';

export type ChartSeries<Row> = {
  /** Which value of a row to draw. */
  key: keyof Row & string;
  /** What the legend and the tooltip call it. */
  label: string;
  /** Any CSS colour. Without one it is `--sk-chart-1` (2, 3…), and then the ink. */
  color?: string;
};

export type ChartTarget = {
  value: number;
  /** Written beside the line, before the number: "Target" gives "Target 100". */
  label: string;
  /** Any CSS colour. The ink without one. */
  color?: string;
};

export type ChartProps<Row> = Omit<ComponentProps<'figure'>, 'children' | 'aria-label'> & {
  /** Says what the chart shows, to someone who cannot see it. */
  'aria-label': string;
  data: Row[];
  /** Which value of a row names it along the bottom. */
  x: keyof Row & string;
  /** A line across the chart, for a goal or an average. */
  target?: ChartTarget;
  /** Height of the drawing in px, without the names under it. Default 240. */
  height?: number;
  /** How numbers are written, as in `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions;
  /** The language numbers are written in. Default `en-US`, so a server and a browser agree. */
  locale?: Intl.LocalesArgument;
};

/** The variables the drawings read; React's own type only knows real CSS properties. */
export const vars = (values: Record<`--${string}`, string | number | undefined>) =>
  values as CSSProperties;
export const seriesColor = (color: string | undefined, index: number) =>
  color ?? `var(--sk-chart-${index + 1}, var(--sk-mark))`;

export type Place = {
  /** Where a value sits, in % from the top. */
  at: (value: number) => number;
  height: number;
};

type Props<Row, Series extends ChartSeries<Row>> = ChartProps<Row> & {
  series: Series[];
  rough?: 1 | 2 | 3;
  /** The series of one place add up, those below 0 downwards. */
  stacked?: boolean;
  /** Places run down the side and values to the right. */
  horizontal?: boolean;
  /** The lowest number on the side. Without one it starts at 0, or lower for negative values. */
  min?: number;
  swatch: (series: Series, index: number) => ReactNode;
  /** Drawn behind every place, such as the lines between them. */
  behind?: (place: Place) => ReactNode;
  /** Drawn inside one place along the bottom. */
  mark: (
    value: number | null,
    series: Series,
    index: number,
    place: Place,
    /** The place it is in: which one it is, its row, and the values of all of the series there. */
    here: { place: number; row: Row; values: (number | null)[]; write: (value: number) => string },
  ) => ReactNode;
  /** Writes the names beside the last values instead of above the chart, each after this mark. */
  endMark?: (series: Series, index: number) => ReactNode;
  /** Writes the goal on its line, for a drawing that leaves room there. Without it the goal is beside
   * the chart. */
  goalInside?: boolean;
  /** Hides names that would run into each other, for places that follow on in order. */
  thinLabels?: boolean;
};

/** How far apart names on the side have to be to be read, in px. */
const NAME_HEIGHT = 20;
/** Moves names that would touch apart, and back up where the last would hang out below. */
function spread<Name extends { top: number }>(names: Name[], height: number) {
  const sorted = names.toSorted((a, b) => a.top - b.top);
  sorted.forEach((name, i) => {
    if (i) name.top = Math.max(name.top, sorted[i - 1].top + NAME_HEIGHT);
  });
  sorted.reduceRight((below, name) => (name.top = Math.min(name.top, below)) - NAME_HEIGHT, height);
  return sorted;
}

/** The end of a goal's line, and the side of it, where lines leave the most room for its name. */
function roomiest(goal: number, lines: (number | null)[][], { at, height }: Place) {
  const top = (value: number) => (at(value) / 100) * height;
  const room = (end: 'left' | 'right', side: 'above' | 'below') => {
    const middle = top(goal) + (side === 'above' ? -NAME_HEIGHT / 2 : NAME_HEIGHT / 2);
    const gaps = lines.flatMap((line) => {
      const [outer, inner] = end === 'left' ? [line.at(0), line.at(1)] : [line.at(-1), line.at(-2)];
      if (typeof outer !== 'number') return [];
      // along the stretch to the next point, about as far as the name reaches
      const to = typeof inner === 'number' ? inner : outer;
      return [0, 0.25, 0.5].map((way) => Math.abs(top(outer + (to - outer) * way) - middle));
    });
    return { end, side, gap: Math.min(...gaps, NAME_HEIGHT) };
  };
  // the first is kept unless another has more room
  return [
    room('left', 'above'),
    room('right', 'above'),
    room('left', 'below'),
    room('right', 'below'),
  ].reduce((best, next) => (next.gap > best.gap ? next : best));
}

/** All that the bar chart and the line chart have in common. */
export function Chart<Row, Series extends ChartSeries<Row>>({
  data,
  x,
  series,
  height: given,
  format,
  locale = 'en-US',
  rough,
  min,
  swatch,
  behind,
  mark,
  endMark,
  target,
  goalInside,
  thinLabels,
  stacked,
  horizontal,
  className,
  style,
  ...props
}: Props<Row, Series>) {
  const [active, setActive] = useState<{ index: number; anchor: Element }>();
  const [tabStop, setTabStop] = useState(0);
  const labels = useRef<HTMLDivElement>(null);
  const [every, setEvery] = useState(1);
  // lying down, each row needs room for its bars; standing up, the drawing has one height
  const height =
    given ??
    (horizontal ? data.length * Math.max(36, (stacked ? 1 : series.length) * 22 + 14) : 240);
  const number = new Intl.NumberFormat(locale, format);
  const write = (value: number | null) => (value === null ? '–' : number.format(value));

  const goal = target && `${target.label} ${write(target.value)}`;
  const all = data.flatMap((row) => {
    const values = series.flatMap(({ key }) => amount(row[key]) ?? []);
    if (!stacked) return values;
    const total = (sign: number) =>
      values.filter((value) => Math.sign(value) === sign).reduce((a, b) => a + b, 0);
    return [total(1), total(-1)];
  });
  if (target) all.push(target.value);
  const lowest = min ?? all.reduce((a, b) => Math.min(a, b), 0);
  const { steps, at } = scale(
    lowest,
    all.reduce((a, b) => Math.max(a, b), min ?? 0),
  );
  const bottom = steps[0];
  const place = { at, height };
  const floor = Math.max(0, bottom);
  const written =
    target && goalInside
      ? roomiest(
          target.value,
          series.map(({ key }) => data.map((row) => amount(row[key]))),
          place,
        )
      : undefined;
  // the same place on the scale, from the top and from the left
  const spot = (value: number) => vars({ '--y': `${at(value)}%`, '--x': `${100 - at(value)}%` });

  const ends = spread(
    [
      ...(goal && !horizontal && !written
        ? [{ key: '', top: (at(target.value) / 100) * height, color: target.color, content: goal }]
        : []),
      ...(endMark
        ? series.flatMap((s, i) => {
            const value = data.map((row) => amount(row[s.key])).findLast((v) => v !== null);
            return value === undefined || value === null
              ? []
              : {
                  key: s.key,
                  top: (at(value) / 100) * height,
                  color: seriesColor(s.color, i),
                  content: (
                    <>
                      {endMark(s, i)}
                      {s.label}
                    </>
                  ),
                };
          })
        : []),
    ],
    height,
  );

  useLayoutEffect(() => {
    const row = labels.current;
    if (!thinLabels || !row) return;
    const measure = () => {
      const widest = Math.max(
        0,
        ...Array.from(row.children, (label) => label.firstElementChild!.clientWidth),
      );
      setEvery(Math.max(1, Math.ceil((widest + 8) / (row.clientWidth / row.children.length))));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row);
    // a web font that arrives late changes the widths too
    for (const label of row.children) observer.observe(label.firstElementChild!);
    return () => observer.disconnect();
  }, [thinLabels, data]);

  const last = data.length - 1;
  const stop = Math.min(tabStop, Math.max(0, last));
  // the numbers open above the whole drawing, so they never cover what they are about
  const show = (index: number, anchor: Element) => setActive({ index, anchor });
  const move = (event: KeyboardEvent<HTMLElement>, index: number) => {
    const [next, back] = horizontal ? ['ArrowDown', 'ArrowUp'] : ['ArrowRight', 'ArrowLeft'];
    const to = { [next]: index + 1, [back]: index - 1, Home: 0, End: last }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    const bands = event.currentTarget.parentElement!.querySelectorAll<HTMLElement>(
      ':scope > .sk-chart__band',
    );
    bands[Math.min(last, Math.max(0, to))].focus();
  };
  const current = active && data[active.index];

  return (
    <figure
      {...props}
      data-rough={rough}
      data-stacked={stacked || undefined}
      data-horizontal={horizontal || undefined}
      data-target={target ? '' : undefined}
      className={['sk-chart', className].filter(Boolean).join(' ')}
      style={{ ...vars({ '--sk-chart-height': `${height}px` }), ...style }}
    >
      {series.length > 1 && !endMark && (
        <div className="sk-chart__legend">
          {series.map((s, i) => (
            <span
              key={s.key}
              className="sk-chart__key"
              style={vars({ '--sk-series': seriesColor(s.color, i) })}
            >
              {swatch(s, i)}
              {s.label}
            </span>
          ))}
        </div>
      )}
      <div className="sk-chart__ticks" aria-hidden>
        {steps.map((step) => (
          <span key={step} style={spot(step)}>
            {write(step)}
          </span>
        ))}
      </div>
      <div
        className="sk-chart__plot"
        style={vars({ '--places': data.length })}
        // a finger that lifts leaves too, and the numbers should stay to be read
        onPointerLeave={(event) => event.pointerType !== 'touch' && setActive(undefined)}
      >
        {steps
          .filter((step) => step !== floor)
          .map((step) => (
            <div key={step} className="sk-chart__grid" style={spot(step)} />
          ))}
        {behind?.(place)}
        {data.map((row, index) => {
          const values = series.map(({ key }) => amount(row[key]));
          return (
            <div
              key={index}
              role="img"
              className="sk-chart__band sk-framed"
              tabIndex={index === stop ? 0 : -1}
              data-active={active?.index === index || undefined}
              aria-label={`${String(row[x])}: ${series
                .map((s, i) => `${s.label} ${write(values[i])}`)
                .join(', ')}`}
              onPointerEnter={(event) => show(index, event.currentTarget)}
              onFocus={(event) => {
                setTabStop(index);
                show(index, event.currentTarget);
              }}
              onBlur={() => setActive(undefined)}
              onKeyDown={(event) => move(event, index)}
            >
              {series.map((s, i) => (
                <Fragment key={s.key}>
                  {mark(values[i], s, i, place, { place: index, row, values, write })}
                </Fragment>
              ))}
            </div>
          );
        })}
        <div className="sk-chart__axis" style={spot(floor)} />
        {target && (
          <div
            className="sk-chart__target"
            style={{ ...spot(target.value), ...vars({ '--sk-series': target.color }) }}
          >
            <i />
            {(horizontal || written) && (
              <span data-end={written?.end} data-side={written?.side}>
                {goal}
              </span>
            )}
          </div>
        )}
      </div>
      {ends.length > 0 && (
        <div className="sk-chart__ends">
          {ends.map(({ key, top, color, content }) => (
            <span
              key={key}
              // the values of the series are read out by name already
              aria-hidden={key !== '' || undefined}
              style={vars({ '--y': `${top}px`, '--sk-series': color })}
            >
              {content}
            </span>
          ))}
        </div>
      )}
      <div
        ref={labels}
        className="sk-chart__labels"
        data-thinned={thinLabels || undefined}
        aria-hidden
      >
        {data.map((row, index) => (
          <span key={index} style={{ visibility: index % every ? 'hidden' : undefined }}>
            <span>{String(row[x])}</span>
          </span>
        ))}
      </div>
      <Tooltip
        open={current !== undefined}
        onOpenChange={(open) => !open && setActive(undefined)}
        disableHoverablePopup
      >
        <TooltipContent
          anchor={active?.anchor}
          rough={rough}
          className="sk-chart__tooltip"
          aria-hidden
        >
          {current && (
            <>
              {String(current[x])}
              <div className="sk-chart__rows">
                {series.map((s, i) => (
                  <Fragment key={s.key}>
                    <span style={vars({ '--sk-series': seriesColor(s.color, i) })}>
                      {swatch(s, i)}
                    </span>
                    <span>{s.label}</span>
                    <b>{write(amount(current[s.key]))}</b>
                  </Fragment>
                ))}
              </div>
            </>
          )}
        </TooltipContent>
      </Tooltip>
    </figure>
  );
}
