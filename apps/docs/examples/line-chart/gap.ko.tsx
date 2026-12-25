'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: '월', steps: 6200 },
  { day: '화', steps: 8100 },
  { day: '수', steps: 7400 },
  { day: '목', steps: null },
  { day: '금', steps: 5300 },
  { day: '토', steps: 11800 },
  { day: '일', steps: 9600 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="하루 걸음 수"
      data={data}
      x="day"
      series={[{ key: 'steps', label: '걸음 수' }]}
    />
  );
}
