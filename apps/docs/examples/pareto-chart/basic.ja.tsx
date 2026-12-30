'use client';
import { ParetoChart } from '@jiumaru-ui/chart';

const complaints = [
  { cause: '遅延', n: 12 },
  { cause: '破損', n: 30 },
  { cause: '誤配送', n: 7 },
  { cause: 'その他', n: 3 },
];

export default function Example() {
  return (
    <ParetoChart
      aria-label="苦情の原因"
      data={complaints}
      x="cause"
      value="n"
      labels={['件数', '累計']}
    />
  );
}
