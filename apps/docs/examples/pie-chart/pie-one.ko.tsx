'use client';
import { PieChart } from '@jiumaru-ui/chart';

const data = [
  { item: '월세', cost: 12000 },
  { item: '식비', cost: 7500 },
  { item: '교통', cost: 4500 },
  { item: '놀이', cost: 3600 },
  { item: '기타', cost: 2400 },
];

export default function Example() {
  return (
    <PieChart
      aria-label="이번 달 지출"
      data={data}
      name="item"
      value="cost"
      looks={['solid', 'plain', 'plain', 'plain', 'plain']}
    />
  );
}
