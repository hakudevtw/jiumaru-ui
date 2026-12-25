'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { month: '一月', tea: 120 },
  { month: '二月', tea: 180 },
  { month: '三月', tea: 160 },
  { month: '四月', tea: 310 },
  { month: '五月', tea: 230 },
];

export default function Example() {
  return (
    <BarChart
      values
      highlight="四月"
      aria-label="每個月賣了幾杯"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '紅茶', look: 'solid' }]}
    />
  );
}
