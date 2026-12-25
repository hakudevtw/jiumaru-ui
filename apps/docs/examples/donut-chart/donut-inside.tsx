'use client';
import { DonutChart } from '@jiumaru-ui/chart';

const data = [
  { item: 'Rent', cost: 12000 },
  { item: 'Food', cost: 7500 },
  { item: 'Transport', cost: 4500 },
  { item: 'Fun', cost: 3600 },
  { item: 'Other', cost: 2400 },
];

export default function Example() {
  return (
    <DonutChart aria-label="Spending this month" data={data} name="item" value="cost" inside>
      <b>30,000</b>
      Total
    </DonutChart>
  );
}
