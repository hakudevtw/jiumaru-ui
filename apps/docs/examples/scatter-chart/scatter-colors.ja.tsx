'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = [
  { temperature: 12, cups: 42, drink: 'コーヒー' },
  { temperature: 15, cups: 45, drink: 'コーヒー' },
  { temperature: 18, cups: 36, drink: 'コーヒー' },
  { temperature: 21, cups: 33, drink: 'コーヒー' },
  { temperature: 25, cups: 24, drink: 'コーヒー' },
  { temperature: 29, cups: 18, drink: 'コーヒー' },
  { temperature: 32, cups: 15, drink: 'コーヒー' },
  { temperature: 13, cups: 12, drink: 'ジュース' },
  { temperature: 17, cups: 17, drink: 'ジュース' },
  { temperature: 20, cups: 21, drink: 'ジュース' },
  { temperature: 24, cups: 31, drink: 'ジュース' },
  { temperature: 27, cups: 38, drink: 'ジュース' },
  { temperature: 30, cups: 41, drink: 'ジュース' },
  { temperature: 33, cups: 47, drink: 'ジュース' },
];

export default function Example() {
  return (
    <ScatterChart
      aria-label="気温と売れた杯数"
      data={data}
      x="temperature"
      y="cups"
      xLabel="気温"
      yLabel="杯数"
      group="drink"
      colors={['var(--sk-info)', 'var(--sk-warning)']}
    />
  );
}
