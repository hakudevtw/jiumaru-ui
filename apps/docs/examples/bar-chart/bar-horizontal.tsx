'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { drink: 'Tea', cups: 350 },
  { drink: 'Coffee', cups: 323 },
  { drink: 'Juice', cups: 234 },
  { drink: 'Milk', cups: 207 },
];

export default function Example() {
  return (
    <BarChart
      horizontal
      aria-label="Cups sold of each drink"
      data={data}
      x="drink"
      series={[{ key: 'cups', label: 'Cups' }]}
    />
  );
}
