'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = [
  { temperature: 12, cups: 42, drink: '咖啡' },
  { temperature: 15, cups: 45, drink: '咖啡' },
  { temperature: 18, cups: 36, drink: '咖啡' },
  { temperature: 21, cups: 33, drink: '咖啡' },
  { temperature: 25, cups: 24, drink: '咖啡' },
  { temperature: 29, cups: 18, drink: '咖啡' },
  { temperature: 32, cups: 15, drink: '咖啡' },
  { temperature: 13, cups: 12, drink: '果汁' },
  { temperature: 17, cups: 17, drink: '果汁' },
  { temperature: 20, cups: 21, drink: '果汁' },
  { temperature: 24, cups: 31, drink: '果汁' },
  { temperature: 27, cups: 38, drink: '果汁' },
  { temperature: 30, cups: 41, drink: '果汁' },
  { temperature: 33, cups: 47, drink: '果汁' },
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
      group="drink"
      colors={['var(--sk-info)', 'var(--sk-warning)']}
    />
  );
}
