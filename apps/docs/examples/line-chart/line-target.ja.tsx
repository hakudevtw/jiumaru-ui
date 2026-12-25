'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1月', tea: 120, coffee: 220 },
  { month: '2月', tea: 180, coffee: 200 },
  { month: '3月', tea: 160, coffee: 260 },
  { month: '4月', tea: 250, coffee: 180 },
  { month: '5月', tea: 290, coffee: 200 },
  { month: '6月', tea: 270, coffee: 140 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="月ごとに売れた杯数"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '紅茶' },
        { key: 'coffee', label: 'コーヒー' },
      ]}
      names="end"
      target={{ value: 240, label: '目標' }}
    />
  );
}
