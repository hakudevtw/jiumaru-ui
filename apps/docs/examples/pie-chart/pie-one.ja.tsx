'use client';
import { PieChart } from '@jiumaru-ui/chart';

const data = [
  { item: '家賃', cost: 12000 },
  { item: '食費', cost: 7500 },
  { item: '交通費', cost: 4500 },
  { item: '遊び', cost: 3600 },
  { item: 'その他', cost: 2400 },
];

export default function Example() {
  return (
    <PieChart
      aria-label="今月の支出"
      data={data}
      name="item"
      value="cost"
      looks={['solid', 'plain', 'plain', 'plain', 'plain']}
    />
  );
}
