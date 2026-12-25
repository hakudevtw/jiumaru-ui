'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春', tea: 86, coffee: 64, juice: 40, milk: 72 },
  { season: '夏', tea: 132, coffee: 48, juice: 118, milk: 55 },
  { season: '秋', tea: 74, coffee: 91, juice: 52, milk: 80 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="季節ごとに売れた杯数"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: 'コーヒー' },
        { key: 'juice', label: 'ジュース' },
        { key: 'milk', label: '牛乳' },
      ]}
    />
  );
}
