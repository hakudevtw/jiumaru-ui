'use client';
import { ScatterChart } from '@jiumaru-ui/chart';

const data = [
  { temperature: 12, cups: 42, drink: '커피' },
  { temperature: 15, cups: 45, drink: '커피' },
  { temperature: 18, cups: 36, drink: '커피' },
  { temperature: 21, cups: 33, drink: '커피' },
  { temperature: 25, cups: 24, drink: '커피' },
  { temperature: 29, cups: 18, drink: '커피' },
  { temperature: 32, cups: 15, drink: '커피' },
  { temperature: 13, cups: 12, drink: '주스' },
  { temperature: 17, cups: 17, drink: '주스' },
  { temperature: 20, cups: 21, drink: '주스' },
  { temperature: 24, cups: 31, drink: '주스' },
  { temperature: 27, cups: 38, drink: '주스' },
  { temperature: 30, cups: 41, drink: '주스' },
  { temperature: 33, cups: 47, drink: '주스' },
];

export default function Example() {
  return (
    <ScatterChart
      aria-label="기온과 판매 잔 수"
      data={data}
      x="temperature"
      y="cups"
      xLabel="기온"
      yLabel="잔 수"
      group="drink"
      colors={['var(--sk-info)', 'var(--sk-warning)']}
    />
  );
}
