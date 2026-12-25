'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1월', tea: 120, coffee: 220 },
  { month: '2월', tea: 180, coffee: 200 },
  { month: '3월', tea: 160, coffee: 260 },
  { month: '4월', tea: 250, coffee: 180 },
  { month: '5월', tea: 290, coffee: 200 },
  { month: '6월', tea: 270, coffee: 140 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="월별 판매 잔 수"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '홍차' },
        { key: 'coffee', label: '커피' },
      ]}
      names="end"
      target={{ value: 240, label: '목표' }}
    />
  );
}
