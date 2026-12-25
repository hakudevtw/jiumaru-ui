'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '一月', tea: 120, coffee: 220 },
  { month: '二月', tea: 180, coffee: 200 },
  { month: '三月', tea: 160, coffee: 260 },
  { month: '四月', tea: 250, coffee: 180 },
  { month: '五月', tea: 290, coffee: 200 },
  { month: '六月', tea: 270, coffee: 140 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="每個月賣了幾杯"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: '咖啡' },
      ]}
      names="end"
      target={{ value: 240, label: '目標' }}
    />
  );
}
