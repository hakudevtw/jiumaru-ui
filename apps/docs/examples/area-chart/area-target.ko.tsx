'use client';
import { AreaChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1월', tea: 120, coffee: 80 },
  { month: '2월', tea: 180, coffee: 90 },
  { month: '3월', tea: 160, coffee: 130 },
  { month: '4월', tea: 230, coffee: 120 },
  { month: '5월', tea: 260, coffee: 160 },
  { month: '6월', tea: 310, coffee: 150 },
];

export default function Example() {
  return (
    <AreaChart
      aria-label="월별 판매 잔 수"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '홍차', color: 'var(--sk-info)' }]}
      target={{ value: 200, label: '목표' }}
    />
  );
}
