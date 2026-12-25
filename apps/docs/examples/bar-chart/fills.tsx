'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: 'Spring', tea: 86, coffee: 64, juice: 40, milk: 72 },
  { season: 'Summer', tea: 132, coffee: 48, juice: 118, milk: 55 },
  { season: 'Autumn', tea: 74, coffee: 91, juice: 52, milk: 80 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="Cups sold each season"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: 'Tea' },
        { key: 'coffee', label: 'Coffee' },
        { key: 'juice', label: 'Juice' },
        { key: 'milk', label: 'Milk' },
      ]}
    />
  );
}
