'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = Array.from({ length: 60 }, (_, day) => {
  const temperature = 12 + day / 3;
  // warmer days sell more, give or take: the same numbers every time
  const luck = ((day * day * 7 + day * 3) % 23) - 11;
  return { temperature, cups: Math.round(temperature * 1.6 - 6 + luck) };
});

export default function Example() {
  return (
    <ScatterChart
      aria-label="気温と売れた杯数"
      data={data}
      x="temperature"
      y="cups"
      xLabel="気温"
      yLabel="杯数"
    />
  );
}
