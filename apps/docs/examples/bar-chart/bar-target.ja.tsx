'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春', tea: 86 },
  { season: '夏', tea: 132 },
  { season: '秋', tea: 74 },
  { season: '冬', tea: 118 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="季節ごとに売れた杯数"
      data={data}
      x="season"
      series={[{ key: 'tea', label: '紅茶' }]}
      target={{ value: 100, label: '目標' }}
    />
  );
}
