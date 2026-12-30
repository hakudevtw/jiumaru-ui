'use client';
import { ParetoChart } from '@jiumaru-ui/chart';

const complaints = [
  { cause: '延遲', n: 12 },
  { cause: '破損', n: 30 },
  { cause: '寄錯', n: 7 },
  { cause: '其他', n: 3 },
];

export default function Example() {
  return (
    <ParetoChart
      aria-label="客訴原因"
      data={complaints}
      x="cause"
      value="n"
      labels={['件數', '累積']}
    />
  );
}
