'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '一月', tea: 120, coffee: 220, juice: 50 },
  { month: '二月', tea: 180, coffee: 200, juice: 90 },
  { month: '三月', tea: 160, coffee: 260, juice: 70 },
  { month: '四月', tea: 250, coffee: 180, juice: 120 },
  { month: '五月', tea: 290, coffee: 200, juice: 100 },
  { month: '六月', tea: 270, coffee: 140, juice: 170 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="每個月賣了幾杯"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '紅茶', color: '#ea580c' },
        { key: 'coffee', label: '咖啡', color: '#3b82f6' },
        { key: 'juice', label: '果汁', color: '#16a34a' },
      ]}
    />
  );
}
