'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = [
  { temperature: 12, cups: 42, drink: 'Coffee' },
  { temperature: 15, cups: 45, drink: 'Coffee' },
  { temperature: 18, cups: 36, drink: 'Coffee' },
  { temperature: 21, cups: 33, drink: 'Coffee' },
  { temperature: 25, cups: 24, drink: 'Coffee' },
  { temperature: 29, cups: 18, drink: 'Coffee' },
  { temperature: 32, cups: 15, drink: 'Coffee' },
  { temperature: 13, cups: 12, drink: 'Juice' },
  { temperature: 17, cups: 17, drink: 'Juice' },
  { temperature: 20, cups: 21, drink: 'Juice' },
  { temperature: 24, cups: 31, drink: 'Juice' },
  { temperature: 27, cups: 38, drink: 'Juice' },
  { temperature: 30, cups: 41, drink: 'Juice' },
  { temperature: 33, cups: 47, drink: 'Juice' },
];

export default function Example() {
  return (
    <ScatterChart
      aria-label="Temperature and cups sold"
      data={data}
      x="temperature"
      y="cups"
      xLabel="Temperature"
      yLabel="Cups"
      group="drink"
      colors={['var(--sk-info)', 'var(--sk-warning)']}
    />
  );
}
