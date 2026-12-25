'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = [
  { temperature: 13, cups: 12 },
  { temperature: 17, cups: 17 },
  { temperature: 20, cups: 21 },
  { temperature: 24, cups: 31 },
  { temperature: 27, cups: 38 },
  { temperature: 30, cups: 41 },
  { temperature: 33, cups: 47 },
];

export default function Example() {
  return (
    <ScatterChart
      aria-label="氣溫和賣出的杯數"
      data={data}
      x="temperature"
      y="cups"
      xLabel="氣溫"
      yLabel="杯數"
    />
  );
}
