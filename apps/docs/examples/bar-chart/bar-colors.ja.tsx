'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '春', tea: 86, coffee: 64 },
  { season: '夏', tea: 132, coffee: 48 },
  { season: '秋', tea: 74, coffee: 91 },
  { season: '冬', tea: 58, coffee: 120 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="季節ごとに売れた杯数"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '紅茶', color: 'var(--sk-warning)' },
        { key: 'coffee', label: 'コーヒー', color: 'var(--sk-info)' },
      ]}
    />
  );
}
