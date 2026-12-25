'use client';
import { DonutChart } from '@jiumaru-ui/chart';

const data = [
  { item: 'Rent', cost: 12000 },
  { item: 'Food', cost: 7500 },
  { item: 'Transport', cost: 4500 },
];

export default function Example() {
  return (
    <DonutChart
      aria-label="Spending this month"
      data={data}
      name="item"
      value="cost"
      colors={['var(--sk-info)', 'var(--sk-success)', 'var(--sk-warning)']}
      looks={['solid', 'solid', 'solid']}
    />
  );
}
