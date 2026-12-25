'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1月', tea: 120 },
  { month: '2月', tea: 180 },
  { month: '3月', tea: 160 },
  { month: '4月', tea: 310 },
  { month: '5月', tea: 230 },
];

export default function Example() {
  return (
    <BarChart
      values
      highlight="4月"
      aria-label="月ごとに売れた杯数"
      data={data}
      x="month"
      series={[{ key: 'tea', label: '紅茶', look: 'solid' }]}
    />
  );
}
