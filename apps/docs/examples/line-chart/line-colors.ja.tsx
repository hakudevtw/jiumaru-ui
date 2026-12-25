'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '1月', tea: 120, coffee: 220, juice: 50 },
  { month: '2月', tea: 180, coffee: 200, juice: 90 },
  { month: '3月', tea: 160, coffee: 260, juice: 70 },
  { month: '4月', tea: 250, coffee: 180, juice: 120 },
  { month: '5月', tea: 290, coffee: 200, juice: 100 },
  { month: '6月', tea: 270, coffee: 140, juice: 170 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="月ごとに売れた杯数"
      data={data}
      x="month"
      series={[
        { key: 'tea', label: '紅茶', color: 'var(--sk-warning)' },
        { key: 'coffee', label: 'コーヒー', color: 'var(--sk-info)' },
        { key: 'juice', label: 'ジュース', color: 'var(--sk-success)' },
      ]}
    />
  );
}
