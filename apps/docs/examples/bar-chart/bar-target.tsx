'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: 'Spring', tea: 86 },
  { season: 'Summer', tea: 132 },
  { season: 'Autumn', tea: 74 },
  { season: 'Winter', tea: 118 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="Cups sold each season"
      data={data}
      x="season"
      series={[{ key: 'tea', label: 'Tea' }]}
      target={{ value: 100, label: 'Target' }}
    />
  );
}
