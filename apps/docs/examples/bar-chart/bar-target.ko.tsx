'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '봄', tea: 86 },
  { season: '여름', tea: 132 },
  { season: '가을', tea: 74 },
  { season: '겨울', tea: 118 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="계절별 판매 잔 수"
      data={data}
      x="season"
      series={[{ key: 'tea', label: '홍차' }]}
      target={{ value: 100, label: '목표' }}
    />
  );
}
