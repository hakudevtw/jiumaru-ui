'use client';
import { AreaChart } from '@jiumaru-ui/chart';

const data = [
  { month: 'Jan', tea: 120, coffee: 80 },
  { month: 'Feb', tea: 180, coffee: 90 },
  { month: 'Mar', tea: 160, coffee: 130 },
  { month: 'Apr', tea: 230, coffee: 120 },
  { month: 'May', tea: 260, coffee: 160 },
  { month: 'Jun', tea: 310, coffee: 150 },
];

export default function Example() {
  return (
    <AreaChart
      aria-label="Cups sold each month"
      data={data}
      x="month"
      series={[{ key: 'tea', label: 'Tea', color: 'var(--sk-info)' }]}
      target={{ value: 200, label: 'Target' }}
    />
  );
}
