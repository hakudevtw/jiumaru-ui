'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春天', tea: 86 },
  { season: '夏天', tea: 132 },
  { season: '秋天', tea: 74 },
  { season: '冬天', tea: 118 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="每一季賣了幾杯"
      data={data}
      x="season"
      series={[{ key: 'tea', label: '紅茶' }]}
      target={{ value: 100, label: '目標' }}
    />
  );
}
