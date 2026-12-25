'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '봄', tea: 86, coffee: 64, juice: 40 },
  { season: '여름', tea: 132, coffee: 48, juice: 118 },
  { season: '가을', tea: 74, coffee: 91, juice: 52 },
  { season: '겨울', tea: 58, coffee: 120, juice: 24 },
];

export default function Example() {
  return (
    <BarChart
      stacked
      aria-label="계절별 판매 잔 수"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '홍차' },
        { key: 'coffee', label: '커피', look: 'solid' },
        { key: 'juice', label: '주스', look: 'dots' },
      ]}
    />
  );
}
