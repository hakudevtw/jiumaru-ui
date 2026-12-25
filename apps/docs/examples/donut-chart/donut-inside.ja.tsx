'use client';
import { DonutChart } from '@jiumaru-ui/chart';

const data = [
  { item: '家賃', cost: 12000 },
  { item: '食費', cost: 7500 },
  { item: '交通費', cost: 4500 },
  { item: '遊び', cost: 3600 },
  { item: 'その他', cost: 2400 },
];

export default function Example() {
  return (
    <DonutChart aria-label="今月の支出" data={data} name="item" value="cost" inside>
      <b>30,000</b>
      合計
    </DonutChart>
  );
}
