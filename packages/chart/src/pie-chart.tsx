'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/chart.css';
import { useState, type ComponentProps, type ReactNode } from 'react';
import { seriesColor, vars } from './chart';
import { amount } from './scale';
import { Disc, Slice, type SliceLook } from './slice';

const LOOKS: SliceLook[] = ['solid', 'dots', 'plain', 'inverse', 'grid'];

export type PieChartProps<Row> = Omit<ComponentProps<'figure'>, 'children' | 'aria-label'> & {
  /** Says what the chart shows, to someone who cannot see it. */
  'aria-label': string;
  /** One slice for each, clockwise from the top. Up to five can be told apart. */
  data: Row[];
  /** Which value of a row names its slice. */
  name: keyof Row & string;
  /** Which value of a row says how big its slice is. */
  value: keyof Row & string;
  /** What is written after each name: its share of the whole, or its own number. */
  show?: 'percent' | 'value';
  /** Writes the numbers in the slices. One that is too small keeps its number beside its name. */
  inside?: boolean;
  /** How the slices are filled, in order. */
  looks?: SliceLook[];
  /** Any CSS colours, in order. Without them they are `--sk-chart-1` (2, 3…), and then the ink. */
  colors?: string[];
  /** Width of the circle in px. Default 216. */
  size?: number;
  /** How numbers are written, as in `Intl.NumberFormat`. */
  format?: Intl.NumberFormatOptions;
  /** The language numbers are written in. Default `en-US`, so a server and a browser agree. */
  locale?: Intl.LocalesArgument;
};
/** Where numbers are written, in % of half the box: a pie has room far out, a donut in its ring. */
const OUT = { pie: 64, donut: 74 };
/** Whether a number has room in its slice, in the px of a circle as wide as it is shown. */
function fits(text: string, share: number, kind: 'pie' | 'donut', size: number) {
  const width = text.length * 7 + 8;
  const across = share >= 0.5 ? size : size * (OUT[kind] / 100) * Math.sin(share * Math.PI);
  const ring = kind === 'donut' ? size * 0.2 : size;
  return width <= across && width <= ring;
}

export type DonutChartProps<Row> = PieChartProps<Row> & {
  /** Written in the hole, such as the total. */
  children?: ReactNode;
};

function Round<Row>({
  kind,
  data,
  name,
  value,
  show = 'percent',
  inside,
  looks = LOOKS,
  colors,
  size = 216,
  format,
  locale = 'en-US',
  className,
  style,
  children,
  ...props
}: DonutChartProps<Row> & { kind: 'pie' | 'donut' }) {
  const [active, setActive] = useState<number>();
  // there is no such thing as a slice of less than nothing
  const amounts = data.map((row) => Math.max(0, amount(row[value]) ?? 0));
  const total = amounts.reduce((a, b) => a + b, 0);
  const number = new Intl.NumberFormat(
    locale,
    show === 'percent' ? { style: 'percent', ...format } : format,
  );
  let sum = 0;
  const slices = data.map((row, index) => {
    const from = total ? sum / total : 0;
    sum += amounts[index];
    const text = number.format(
      show === 'value' ? amounts[index] : total ? amounts[index] / total : 0,
    );
    const look = looks[index % looks.length];
    const share = total ? amounts[index] / total : 0;
    return {
      from,
      to: total ? sum / total : 0,
      label: String(row[name]),
      text,
      look,
      number:
        inside && share > 0 && fits(text, share, kind, size)
          ? // a filling that is one colour needs no paper under the number
            {
              text,
              out: OUT[kind],
              bare: look === 'plain' || (look === 'solid' && !colors?.[index]),
            }
          : undefined,
      color: colors?.[index] ?? seriesColor(undefined, index),
    };
  });

  return (
    <figure
      {...props}
      className={['sk-pie', className].filter(Boolean).join(' ')}
      style={style}
      onPointerLeave={(event) => event.pointerType !== 'touch' && setActive(undefined)}
    >
      <Disc kind={kind} size={size} middle={children} onLeave={() => setActive(undefined)}>
        {total === 0 && <Slice from={0} to={1} look="plain" />}
        {slices.map(
          ({ from, to, look, color, number }, index) =>
            to > from && (
              <Slice
                key={index}
                from={from}
                to={to}
                look={look}
                color={color}
                number={number}
                active={active === index}
                onPoint={() => setActive(index)}
              />
            ),
        )}
      </Disc>
      {/* every number is here to be read, so nothing waits in a tooltip */}
      <ul className="sk-pie__names">
        {slices.map(({ label, text, look, color, number }, index) => (
          <li
            key={index}
            data-active={active === index || undefined}
            style={vars({ '--sk-series': color })}
            onPointerEnter={() => setActive(index)}
          >
            <span className="sk-chart__swatch sk-chart__swatch--bar">
              <span className="sk-bar" data-look={look}>
                <i />
              </span>
            </span>
            <span>{label}</span>
            <b data-inside={number && ''}>{text}</b>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Shows roughly how much of the whole a part is. */
export function PieChart<Row>(props: PieChartProps<Row>) {
  return <Round {...props} kind="pie" />;
}

/** A pie with a hole, for the total or what it is about. */
export function DonutChart<Row>(props: DonutChartProps<Row>) {
  return <Round {...props} kind="donut" />;
}
