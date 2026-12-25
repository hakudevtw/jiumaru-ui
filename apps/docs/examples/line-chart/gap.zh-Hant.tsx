'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '週一', steps: 6200 },
  { day: '週二', steps: 8100 },
  { day: '週三', steps: 7400 },
  { day: '週四', steps: null },
  { day: '週五', steps: 5300 },
  { day: '週六', steps: 11800 },
  { day: '週日', steps: 9600 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="每天走幾步"
      data={data}
      x="day"
      series={[{ key: 'steps', label: '步數' }]}
    />
  );
}
