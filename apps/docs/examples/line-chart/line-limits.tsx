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
      aria-label="Weight each day"
      data={weights}
      x="day"
      min={90}
      series={[
        { key: 'weight', label: 'Package weight', look: 'solid' },
        { key: 'upper', label: 'Upper limit', look: 'dashed' },
        { key: 'lower', label: 'Lower limit', look: 'dashed' },
      ]}
    />
  );
}
