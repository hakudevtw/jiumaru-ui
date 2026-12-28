import { BarChart } from '@jiumaru-ui/chart';
import type { Say } from '../lib/demo-words';

const CUPS: [season: string, tea: number][] = [
  ['Spring', 86],
  ['Summer', 132],
  ['Autumn', 74],
  ['Winter', 58],
];

/** The chart on the home page, in a file of its own so that it can load later. */
export function HomeCups({ w }: { w: Say }) {
  return (
    <BarChart
      aria-label={w('Cups sold each season')}
      data={CUPS.map(([season, tea]) => ({ season: w(season), tea }))}
      x="season"
      series={[{ key: 'tea', label: w('Tea') }]}
    />
  );
}
