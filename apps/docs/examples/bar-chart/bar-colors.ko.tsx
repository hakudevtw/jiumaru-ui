'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '봄', tea: 86, coffee: 64 },
  { season: '여름', tea: 132, coffee: 48 },
  { season: '가을', tea: 74, coffee: 91 },
  { season: '겨울', tea: 58, coffee: 120 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="계절별 판매 잔 수"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '홍차', color: 'var(--sk-warning)' },
        { key: 'coffee', label: '커피', color: 'var(--sk-info)' },
      ]}
    />
  );
}
