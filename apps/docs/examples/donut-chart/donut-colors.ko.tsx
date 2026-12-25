'use client';
import { DonutChart } from '@jiumaru-ui/chart';

const data = [
  { item: '월세', cost: 12000 },
  { item: '식비', cost: 7500 },
  { item: '교통', cost: 4500 },
];

export default function Example() {
  return (
    <DonutChart
      aria-label="이번 달 지출"
      data={data}
      name="item"
      value="cost"
      colors={['var(--sk-info)', 'var(--sk-success)', 'var(--sk-warning)']}
      looks={['solid', 'solid', 'solid']}
    />
  );
}
