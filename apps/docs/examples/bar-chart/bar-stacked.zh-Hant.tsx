'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春天', tea: 86, coffee: 64, juice: 40 },
  { season: '夏天', tea: 132, coffee: 48, juice: 118 },
  { season: '秋天', tea: 74, coffee: 91, juice: 52 },
  { season: '冬天', tea: 58, coffee: 120, juice: 24 },
];

export default function Example() {
  return (
    <BarChart
      stacked
      aria-label="每一季賣了幾杯"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: '咖啡', look: 'solid' },
        { key: 'juice', label: '果汁', look: 'dots' },
      ]}
    />
  );
}
