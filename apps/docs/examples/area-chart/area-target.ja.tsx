'use client';
import { AreaChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1月', tea: 120, coffee: 80 },
  { month: '2月', tea: 180, coffee: 90 },
  { month: '3月', tea: 160, coffee: 130 },
  { month: '4月', tea: 230, coffee: 120 },
  { month: '5月', tea: 260, coffee: 160 },
  { month: '6月', tea: 310, coffee: 150 },
];

export default function Example() {
  return (
    <AreaChart
      aria-label="月ごとに売れた杯数"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '紅茶', color: 'var(--sk-info)' }]}
      target={{ value: 200, label: '目標' }}
    />
  );
}
