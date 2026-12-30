'use client';
import { LineChart } from '@jiumaru-ui/chart';

const weights = [101, 99, 103, 98, 107, 100].map((weight, i) => ({
  day: `${i + 1}`,
  weight,
  upper: 106,
  lower: 94,
}));

export default function Example() {
  return (
    <LineChart
      aria-label="每天的重量"
      data={weights}
      x="day"
      min={90}
      series={[
        { key: 'weight', label: '重量', look: 'solid' },
        { key: 'upper', label: '上限', look: 'dashed' },
        { key: 'lower', label: '下限', look: 'dashed' },
      ]}
    />
  );
}
