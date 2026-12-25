'use client';
import { LineChart } from '@jiumaru-ui/chart';

const data = [
  { day: 'Mon', weight: 52.4 },
  { day: 'Tue', weight: 52.1 },
  { day: 'Wed', weight: 52.3 },
  { day: 'Thu', weight: 51.8 },
  { day: 'Fri', weight: 51.9 },
  { day: 'Sat', weight: 52.6 },
  { day: 'Sun', weight: 52.2 },
];

export default function Example() {
  return (
    <LineChart
      aria-label="Weight in the morning"
      data={data}
      x="day"
      series={[{ key: 'weight', label: 'Weight' }]}
      min={51}
      locale="en-US"
      format={{ style: 'unit', unit: 'kilogram' }}
    />
  );
}
