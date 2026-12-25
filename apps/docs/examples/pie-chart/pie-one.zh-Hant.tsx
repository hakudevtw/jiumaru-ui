'use client';
import { PieChart } from '@jiumaru-ui/chart';

const data = [
  { item: '房租', cost: 12000 },
  { item: '吃飯', cost: 7500 },
  { item: '交通', cost: 4500 },
  { item: '玩樂', cost: 3600 },
  { item: '其他', cost: 2400 },
];

export default function Example() {
  return (
    <PieChart
      aria-label="這個月的花費"
      data={data}
      name="item"
      value="cost"
      looks={['solid', 'plain', 'plain', 'plain', 'plain']}
    />
  );
}
