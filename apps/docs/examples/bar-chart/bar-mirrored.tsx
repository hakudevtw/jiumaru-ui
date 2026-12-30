'use client';
import { BarChart } from '@jiumaru-ui/chart';

const ages = [
  { age: '10–19', men: -12, women: 14 },
  { age: '20–29', men: -30, women: 28 },
  { age: '30–39', men: -22, women: 25 },
];

export default function Example() {
  return (
    <BarChart
      stacked
      horizontal
      aria-label="People by age"
      data={ages}
      x="age"
      format={{ signDisplay: 'never' }}
      series={[
        { key: 'men', label: 'Men' },
        { key: 'women', label: 'Women' },
      ]}
    />
  );
}
