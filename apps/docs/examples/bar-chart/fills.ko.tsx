'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { season: '봄', tea: 86, coffee: 64, juice: 40, milk: 72 },
  { season: '여름', tea: 132, coffee: 48, juice: 118, milk: 55 },
  { season: '가을', tea: 74, coffee: 91, juice: 52, milk: 80 },
];

export default function Example() {
  return (
    <BarChart
      aria-label="계절별 판매 잔 수"
      data={data}
      x="season"
      series={[
        { key: 'tea', label: '홍차' },
        { key: 'coffee', label: '커피' },
        { key: 'juice', label: '주스' },
        { key: 'milk', label: '우유' },
      ]}
    />
  );
}
