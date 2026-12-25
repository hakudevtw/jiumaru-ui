'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春', tea: 86, coffee: 64, juice: 40 },
  { season: '夏', tea: 132, coffee: 48, juice: 118 },
  { season: '秋', tea: 74, coffee: 91, juice: 52 },
  { season: '冬', tea: 58, coffee: 120, juice: 24 },
];

export default function Example() {
  return (
    <BarChart
      stacked
      aria-label="季節ごとに売れた杯数"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: 'コーヒー', look: 'solid' },
        { key: 'juice', label: 'ジュース', look: 'dots' },
      ]}
    />
  );
}
