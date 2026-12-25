'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '月', steps: 6200 },
  { day: '火', steps: 8100 },
  { day: '水', steps: 7400 },
  { day: '木', steps: null },
  { day: '金', steps: 5300 },
  { day: '土', steps: 11800 },
  { day: '日', steps: 9600 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="毎日の歩数"
      data={data}
      x="day"
      series={[{ key: 'steps', label: '歩数' }]}
    />
  );
}
