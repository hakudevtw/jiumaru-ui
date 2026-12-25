'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1월', tea: 120 },
  { month: '2월', tea: 180 },
  { month: '3월', tea: 160 },
  { month: '4월', tea: 310 },
  { month: '5월', tea: 230 },
];

export default function Example() {
  return (
    <BarChart
      values
      highlight="4월"
      aria-label="월별 판매 잔 수"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '홍차', look: 'solid' }]}
    />
  );
}
