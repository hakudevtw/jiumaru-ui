'use client';
import { Fragment } from 'react';
import { Chart, seriesColor, vars, type ChartProps, type ChartSeries } from './chart';
import { Line, type Spot } from './line';
import { amount } from './scale';

const LOOKS = ['inverse', 'plain', 'grid', 'solid'] as const;
/** How one series alone is filled, from roughness 1 to 3. */
const ROUGH = ['plain', 'inverse', 'grid'] as const;

export type AreaSeries<Row> = ChartSeries<Row> & {
  /** How it is filled. Without one, each of several takes the next and one alone goes by `rough`.
   * `inverse` is white dots on black. */
  look?: (typeof LOOKS)[number] | 'dots';
};
export type AreaChartProps<Row> = ChartProps<Row> & {
  /** Several are stacked, the first at the bottom. A row that misses a number leaves a gap. */
  series: AreaSeries<Row>[];
  /** How one series is filled: not at all, with dots, or with a grid. Default 3. Several are told
   * apart by their fillings, so there it changes nothing. */
  rough?: 1 | 2 | 3;
};

/** Shows how much there is in all, over time. It always starts from 0. */
export function AreaChart<Row>({ data, series, ...props }: AreaChartProps<Row>) {
  const look = (area: AreaSeries<Row>, index: number) => {
    if (area.look) return area.look;
    if (series.length > 1) return LOOKS[index % LOOKS.length];
    // without a number of its own, the stylesheet looks at what it is in
    return props.rough ? ROUGH[props.rough - 1] : 'rough';
  };
  // the top of every series in a row, each on top of those before it
  const tops = data.map((row) => {
    let sum = 0;
    const values = series.map(({ key }) => amount(row[key]));
    return values.includes(null) ? null : values.map((value) => (sum += value!));
  });

  return (
    <Chart
      {...props}
      data={data}
      series={series}
      stacked
      thinLabels
      swatch={(area, index) => (
        <span className="sk-chart__swatch sk-chart__swatch--bar">
          <span className="sk-bar" data-look={look(area, index)}>
            <i />
          </span>
        </span>
      )}
      behind={({ at, height }) => {
        const edge = (index: number): (Spot | null)[] =>
          tops.map(
            (top, i) => top && { x: (i + 0.5) / data.length, y: at(index < 0 ? 0 : top[index]) },
          );
        return (
          <>
            {series.map((area, index) => (
              <Fragment key={area.key}>
                {runs(edge(index), edge(index - 1)).map((outline, i) => (
                  <i
                    key={i}
                    className="sk-chart__fill"
                    data-look={look(area, index)}
                    style={{
                      ...vars({ '--sk-series': seriesColor(area.color, index) }),
                      clipPath: `polygon(${outline.map(({ x, y }) => `${x * 100}% ${y}%`).join(',')})`,
                    }}
                  />
                ))}
              </Fragment>
            ))}
            {series.map((area, index) => {
              const color = seriesColor(area.color, index);
              return (
                <Fragment key={area.key}>
                  <Line bare spots={edge(index)} height={height} color={color} />
                  {/* the two sides of every unbroken part */}
                  {runs(edge(index), edge(index - 1)).flatMap((outline, i) => {
                    const half = outline.length / 2;
                    return [
                      [outline.at(-1)!, outline[0]],
                      [outline[half], outline[half - 1]],
                    ].map((spots, side) => (
                      <Line key={`${i}-${side}`} bare spots={spots} height={height} color={color} />
                    ));
                  })}
                </Fragment>
              );
            })}
          </>
        );
      }}
      mark={(value, area, index, { at }, { values, place }) => {
        if (values.includes(null)) return null;
        const top = values.slice(0, index + 1).reduce<number>((a, b) => a + b!, 0);
        // a point is only drawn where there is no line to see it by
        const alone = !tops[place - 1] && !tops[place + 1];
        return (
          <div
            className="sk-point"
            data-quiet={!alone || undefined}
            style={vars({
              '--sk-series': seriesColor(area.color, index),
              '--y': `${at(top)}%`,
            })}
          />
        );
      }}
    />
  );
}

/** The outlines of an area: along its top and back along its bottom, once for every unbroken part. */
function runs(top: (Spot | null)[], bottom: (Spot | null)[]) {
  const outlines: Spot[][] = [];
  let start = 0;
  for (let i = 0; i <= top.length; i++) {
    if (top[i]) continue;
    if (i - start > 1)
      outlines.push([
        ...(top.slice(start, i) as Spot[]),
        ...(bottom.slice(start, i) as Spot[]).toReversed(),
      ]);
    start = i + 1;
  }
  return outlines;
}
