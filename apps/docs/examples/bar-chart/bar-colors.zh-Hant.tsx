'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春天', tea: 86, coffee: 64 },
  { season: '夏天', tea: 132, coffee: 48 },
  { season: '秋天', tea: 74, coffee: 91 },
  { season: '冬天', tea: 58, coffee: 120 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="每一季賣了幾杯"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶', color: 'var(--sk-warning)' },
        { key: 'coffee', label: '咖啡', color: 'var(--sk-info)' },
      ]}
    />
  );
}
