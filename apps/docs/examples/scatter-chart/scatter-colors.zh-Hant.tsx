'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

// coffee sells less on warmer days and juice more, give or take: the same numbers every time
const data = Array.from({ length: 80 }, (_, i) => {
  const day = Math.floor(i / 2);
  const temperature = 12 + day / 2;
  const luck = ((i * i * 7 + i * 3) % 23) - 11;
  return i % 2
    ? { temperature, cups: Math.round(temperature * 1.5 - 6 + luck), drink: '果汁' }
    : { temperature, cups: Math.round(62 - temperature * 1.5 + luck), drink: '咖啡' };
});

export default function Example() {
  return (
    <ScatterChart
      aria-label="氣溫和賣出的杯數"
      data={data}
      x="temperature"
      y="cups"
      xLabel="氣溫"
      yLabel="杯數"
      group="drink"
      colors={['var(--sk-info)', 'var(--sk-warning)']}
    />
  );
}
