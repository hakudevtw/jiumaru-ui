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
} from '@jiumaru-ui/chart';
import { Card, CardDescription, CardTitle, Toggle, ToggleGroup } from '@jiumaru-ui/react';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import { CHARTS } from '../lib/components';
import { say, type Say } from '../lib/demo-words';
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
const DAYS: [temperature: number, cups: number][] = [
  [13, 12],
  [17, 17],
  [20, 21],
  [24, 31],
  [27, 38],
  [30, 41],
  [33, 47],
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
        data={DAYS.map(([temperature, cups]) => ({ temperature, cups }))}
        x="temperature"
        y="cups"
        xLabel={t('Temperature')}
        yLabel={t('Cups')}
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
    draw: (t) => <RadialChart value={72} label={t('Savings goal')} />,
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
        <ToggleGroup
          aria-labelledby="chart-ask"
          value={[ask]}
          onValueChange={([next]) => setAsk((next as Ask) ?? 'all')}
        >
          {(Object.keys(chartsAsk) as Ask[]).map((key) => (
            <Toggle key={key} value={key}>
              {chartsAsk[key]}
            </Toggle>
          ))}
        </ToggleGroup>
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
