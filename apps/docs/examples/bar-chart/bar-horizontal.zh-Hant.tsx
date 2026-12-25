'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { drink: '紅茶', cups: 350 },
  { drink: '咖啡', cups: 323 },
  { drink: '果汁', cups: 234 },
  { drink: '牛奶', cups: 207 },
];

export default function Example() {
  return (
    <BarChart
      horizontal
      aria-label="每種飲料賣了幾杯"
      data={data}
      x="drink"
      series={[{ key: 'cups', label: '杯數' }]}
    />
  );
}
