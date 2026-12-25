'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { month: 'Jan', tea: 120 },
  { month: 'Feb', tea: 180 },
  { month: 'Mar', tea: 160 },
  { month: 'Apr', tea: 310 },
  { month: 'May', tea: 230 },
];

export default function Example() {
  return (
    <BarChart
      values
      highlight="Apr"
      aria-label="Cups sold each month"
      data={data}
      x="month"
      series={[{ key: 'tea', label: 'Tea', look: 'solid' }]}
    />
  );
}
