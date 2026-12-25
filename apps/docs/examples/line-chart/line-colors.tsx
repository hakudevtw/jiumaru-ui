'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: 'Jan', tea: 120, coffee: 220, juice: 50 },
  { month: 'Feb', tea: 180, coffee: 200, juice: 90 },
  { month: 'Mar', tea: 160, coffee: 260, juice: 70 },
  { month: 'Apr', tea: 250, coffee: 180, juice: 120 },
  { month: 'May', tea: 290, coffee: 200, juice: 100 },
  { month: 'Jun', tea: 270, coffee: 140, juice: 170 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="Cups sold each month"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: 'Tea', color: 'var(--sk-warning)' },
        { key: 'coffee', label: 'Coffee', color: 'var(--sk-info)' },
        { key: 'juice', label: 'Juice', color: 'var(--sk-success)' },
      ]}
    />
  );
}
