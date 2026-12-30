'use client';
import {
  AreaChart,
  BarChart,
  DonutChart,
  LineChart,
  PieChart,
  RadialChart,
  ScatterChart,
  Sparkline,
  Heatmap,
  Histogram,
  ParetoChart,
} from '@jiumaru-ui/chart';
import { Card, CardDescription, CardTitle, Tabs, TabsList, TabsTrigger } from '@jiumaru-ui/react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { CHARTS } from '../lib/components';
import { say, type Say } from '../lib/demo-words';
import { drinksByDay } from '../lib/drinks-by-day';
import { STRINGS, type Lang, type Strings } from '../lib/i18n';

type Ask = keyof Strings['chartsAsk'];

const MONTHS: [month: string, tea: number, coffee: number][] = [
  ['Jan', 120, 220],
  ['Feb', 180, 200],
  ['Mar', 160, 260],
  ['Apr', 250, 180],
  ['May', 290, 200],
  ['Jun', 270, 140],
];
const SEASONS: [season: string, tea: number, coffee: number][] = [
  ['Spring', 86, 64],
  ['Summer', 132, 48],
  ['Autumn', 74, 91],
  ['Winter', 58, 120],
];
const COSTS: [item: string, cost: number][] = [
  ['Rent', 12000],
  ['Food', 7500],
  ['Transport', 4500],
  ['Fun', 3600],
  ['Other', 2400],
];

const drinks = (t: Say) => [
  { key: 'tea' as const, label: t('Tea') },
  { key: 'coffee' as const, label: t('Coffee') },
];
const months = (t: Say) => MONTHS.map(([month, tea, coffee]) => ({ month: t(month), tea, coffee }));
const costs = (t: Say) => COSTS.map(([item, cost]) => ({ item: t(item), cost }));

/** What each chart answers, and one to look at. */
const WALL: Record<string, { ask: Exclude<Ask, 'all'>; draw: (t: Say) => ReactNode }> = {
  'bar-chart': {
    ask: 'size',
    draw: (t) => (
      <BarChart
        aria-label={t('Cups sold each season')}
        data={SEASONS.map(([season, tea, coffee]) => ({ season: t(season), tea, coffee }))}
        x="season"
        series={drinks(t)}
      />
    ),
  },
  'line-chart': {
    ask: 'change',
    draw: (t) => (
      <LineChart
        aria-label={t('Cups sold each month')}
        data={months(t)}
        x="month"
        series={drinks(t)}
      />
    ),
  },
  'area-chart': {
    ask: 'change',
    draw: (t) => (
      <AreaChart
        aria-label={t('Cups sold each month')}
        data={months(t)}
        x="month"
        series={drinks(t).slice(0, 1)}
      />
    ),
  },
  'scatter-chart': {
    ask: 'relation',
    draw: (t) => (
      <ScatterChart
        aria-label={t('Temperature and cups sold')}
        data={drinksByDay(t)}
        x="temperature"
        y="cups"
        xLabel={t('Temperature')}
        yLabel={t('Cups')}
        group="drink"
      />
    ),
  },
  'pie-chart': {
    ask: 'share',
    draw: (t) => (
      <PieChart
        aria-label={t('Spending this month')}
        data={costs(t)}
        name="item"
        value="cost"
        size={170}
      />
    ),
  },
  'donut-chart': {
    ask: 'share',
    draw: (t) => (
      <DonutChart
        aria-label={t('Spending this month')}
        data={costs(t)}
        name="item"
        value="cost"
        size={170}
      >
        <b style={{ fontSize: 17 }}>30,000</b>
        {t('Total')}
      </DonutChart>
    ),
  },
  'radial-chart': {
    ask: 'share',
    // its ring is then as wide across as the pie and the donut beside it
    draw: (t) => <RadialChart value={72} label={t('Savings goal')} size={178} />,
  },
  histogram: {
    ask: 'share',
    draw: (t) => (
      <Histogram
        aria-label={t('How the scores are spread')}
        label={t('People')}
        bins={5}
        data={[31, 42, 45, 52, 55, 58, 61, 63, 64, 66, 68, 71, 74, 79, 83, 92]}
      />
    ),
  },
  'pareto-chart': {
    ask: 'size',
    draw: (t) => (
      <ParetoChart
        aria-label={t('Why people complained')}
        data={[
          { cause: t('Late'), n: 12 },
          { cause: t('Broken'), n: 30 },
          { cause: t('Wrong item'), n: 7 },
          { cause: t('Other'), n: 3 },
        ]}
        x="cause"
        value="n"
        labels={[t('Count'), t('Running total')]}
      />
    ),
  },
  heatmap: {
    ask: 'relation',
    draw: (t) => (
      <Heatmap
        aria-label={t('Risk matrix')}
        data={['High', 'Middle', 'Low'].flatMap((chance, i) =>
          ['Small', 'Medium', 'Large'].map((harm, j) => ({
            chance: t(chance),
            harm: t(harm),
            score: (3 - i) * (j + 1),
          })),
        )}
        x="harm"
        y="chance"
        value="score"
      />
    ),
  },
  sparkline: {
    ask: 'change',
    draw: (t) => (
      <span className="chart-wall__number">
        128{' '}
        <Sparkline
          aria-label={t('Cups sold this week, going up')}
          data={[80, 95, 70, 88, 110, 105, 128]}
        />
      </span>
    ),
  },
};

/** Every chart drawn, and buttons that leave the ones for a question. */
export function ChartWall({ lang }: { lang: Lang }) {
  const [ask, setAsk] = useState<Ask>('all');
  const { chartsWant, chartsAsk } = STRINGS[lang];
  const t = say(lang);
  return (
    <>
      <div className="chart-wall__ask">
        <span id="chart-ask">{chartsWant}</span>
        <Tabs value={ask} onValueChange={(next) => setAsk(next as Ask)} className="switcher">
          <TabsList aria-labelledby="chart-ask">
            {(Object.keys(chartsAsk) as Ask[]).map((key) => (
              <TabsTrigger key={key} value={key}>
                {chartsAsk[key]}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <ul className="component-grid chart-wall">
        {CHARTS.filter(({ slug }) => ask === 'all' || WALL[slug].ask === ask).map((chart) => (
          <li key={chart.slug}>
            <Link href={`/${lang}/charts/${chart.slug}`}>
              <Card>
                {/* a picture here: the whole card is the link, the chart's own page has the real one */}
                <div className="chart-wall__chart" inert>
                  {WALL[chart.slug].draw(t)}
                </div>
                <CardTitle>{chart.name}</CardTitle>
                <CardDescription>{chart.text[lang]}</CardDescription>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
