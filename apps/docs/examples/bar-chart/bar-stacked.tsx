'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: 'Spring', tea: 86, coffee: 64, juice: 40 },
  { season: 'Summer', tea: 132, coffee: 48, juice: 118 },
  { season: 'Autumn', tea: 74, coffee: 91, juice: 52 },
  { season: 'Winter', tea: 58, coffee: 120, juice: 24 },
];

export default function Example() {
  return (
    <BarChart
      stacked
      aria-label="Cups sold each season"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: 'Tea' },
        { key: 'coffee', label: 'Coffee', look: 'solid' },
        { key: 'juice', label: 'Juice', look: 'dots' },
      ]}
    />
  );
}
