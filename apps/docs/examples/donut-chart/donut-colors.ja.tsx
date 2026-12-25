'use client';
import { DonutChart } from '@jiumaru-ui/chart';

const data = [
  { item: '家賃', cost: 12000 },
  { item: '食費', cost: 7500 },
  { item: '交通費', cost: 4500 },
];

export default function Example() {
  return (
    <DonutChart
      aria-label="今月の支出"
      data={data}
      name="item"
      value="cost"
      colors={['var(--sk-info)', 'var(--sk-success)', 'var(--sk-warning)']}
      looks={['solid', 'solid', 'solid']}
    />
  );
}
