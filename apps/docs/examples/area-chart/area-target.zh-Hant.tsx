'use client';
import { AreaChart } from '@jiumaru-ui/chart';

const data = [
  { month: '一月', tea: 120, coffee: 80 },
  { month: '二月', tea: 180, coffee: 90 },
  { month: '三月', tea: 160, coffee: 130 },
  { month: '四月', tea: 230, coffee: 120 },
  { month: '五月', tea: 260, coffee: 160 },
  { month: '六月', tea: 310, coffee: 150 },
];

export default function Example() {
  return (
    <AreaChart
      aria-label="每個月賣了幾杯"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '紅茶', color: 'var(--sk-info)' }]}
      target={{ value: 200, label: '目標' }}
    />
  );
}
