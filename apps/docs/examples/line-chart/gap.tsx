'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: 'Mon', steps: 6200 },
  { day: 'Tue', steps: 8100 },
  { day: 'Wed', steps: 7400 },
  { day: 'Thu', steps: null },
  { day: 'Fri', steps: 5300 },
  { day: 'Sat', steps: 11800 },
  { day: 'Sun', steps: 9600 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="Steps each day"
      data={data}
      x="day"
      series={[{ key: 'steps', label: 'Steps' }]}
    />
  );
}
