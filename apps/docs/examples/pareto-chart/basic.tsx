'use client';
import { ParetoChart } from '@jiumaru-ui/chart';

const complaints = [
  { cause: 'Late', n: 12 },
  { cause: 'Broken', n: 30 },
  { cause: 'Wrong item', n: 7 },
  { cause: 'Other', n: 3 },
];

export default function Example() {
  return (
    <ParetoChart
      aria-label="Why people complained"
      data={complaints}
      x="cause"
      value="n"
      labels={['Count', 'Running total']}
    />
  );
}
