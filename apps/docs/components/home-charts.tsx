import { BarChart, DonutChart, ScatterChart } from '@jiumaru-ui/chart';
import type { Say } from '../lib/demo-words';
import { drinksByDay } from '../lib/drinks-by-day';

const CUPS: [season: string, tea: number, coffee: number][] = [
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

/** The charts on the home page, in a file of their own so that they can load later. */
export function HomeCharts({ w }: { w: Say }) {
  return (
    <>
      {/* under the components: two charts small, side by side */}
      <div className="home__charts">
        <BarChart
          aria-label={w('Cups sold each season')}
          data={CUPS.map(([season, tea, coffee]) => ({ season: w(season), tea, coffee }))}
          x="season"
          series={[
            { key: 'tea', label: w('Tea') },
            { key: 'coffee', label: w('Coffee') },
          ]}
          height={180}
        />
        <ScatterChart
          aria-label={w('Temperature and cups sold')}
          data={drinksByDay(w)}
          x="temperature"
          y="cups"
          xLabel={w('Temperature')}
          yLabel={w('Cups')}
          group="drink"
          height={180}
        />
      </div>
      {/* under the icons */}
      <DonutChart
        aria-label={w('Spending this month')}
        data={COSTS.map(([item, cost]) => ({ item: w(item), cost }))}
        name="item"
        value="cost"
        size={216}
      >
        <b>30,000</b>
        {w('Total')}
      </DonutChart>
    </>
  );
}
