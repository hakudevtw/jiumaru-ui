'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1월', tea: 120, coffee: 220, juice: 50 },
  { month: '2월', tea: 180, coffee: 200, juice: 90 },
  { month: '3월', tea: 160, coffee: 260, juice: 70 },
  { month: '4월', tea: 250, coffee: 180, juice: 120 },
  { month: '5월', tea: 290, coffee: 200, juice: 100 },
  { month: '6월', tea: 270, coffee: 140, juice: 170 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="월별 판매 잔 수"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '홍차', color: 'var(--sk-warning)' },
        { key: 'coffee', label: '커피', color: 'var(--sk-info)' },
        { key: 'juice', label: '주스', color: 'var(--sk-success)' },
      ]}
    />
  );
}
