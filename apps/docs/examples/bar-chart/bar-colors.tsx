'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: 'Spring', tea: 86, coffee: 64 },
  { season: 'Summer', tea: 132, coffee: 48 },
  { season: 'Autumn', tea: 74, coffee: 91 },
  { season: 'Winter', tea: 58, coffee: 120 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="Cups sold each season"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: 'Tea', color: 'var(--sk-warning)' },
        { key: 'coffee', label: 'Coffee', color: 'var(--sk-info)' },
      ]}
    />
  );
}
