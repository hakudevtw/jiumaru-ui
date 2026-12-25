'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { drink: '홍차', cups: 350 },
  { drink: '커피', cups: 323 },
  { drink: '주스', cups: 234 },
  { drink: '우유', cups: 207 },
];

export default function Example() {
  return (
    <BarChart
      horizontal
      aria-label="음료별 판매 잔 수"
      data={data}
      x="drink"
      series={[{ key: 'cups', label: '잔 수' }]}
    />
  );
}
