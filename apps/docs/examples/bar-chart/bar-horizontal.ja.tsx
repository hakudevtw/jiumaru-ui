'use client';
import { BarChart } from '@jiumaru-ui/chart';

const data = [
  { drink: '紅茶', cups: 350 },
  { drink: 'コーヒー', cups: 323 },
  { drink: 'ジュース', cups: 234 },
  { drink: '牛乳', cups: 207 },
];

export default function Example() {
  return (
    <BarChart
      horizontal
      aria-label="飲み物ごとの販売数"
      data={data}
      x="drink"
      series={[{ key: 'cups', label: '杯数' }]}
    />
  );
}
