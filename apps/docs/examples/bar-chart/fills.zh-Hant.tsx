'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春天', tea: 86, coffee: 64, juice: 40, milk: 72 },
  { season: '夏天', tea: 132, coffee: 48, juice: 118, milk: 55 },
  { season: '秋天', tea: 74, coffee: 91, juice: 52, milk: 80 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="每一季賣了幾杯"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: '咖啡' },
        { key: 'juice', label: '果汁' },
        { key: 'milk', label: '牛奶' },
      ]}
    />
  );
}
