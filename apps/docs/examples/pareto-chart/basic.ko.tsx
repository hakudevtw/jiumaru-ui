'use client';
import { ParetoChart } from '@jiumaru-ui/chart';

const complaints = [
  { cause: '지연', n: 12 },
  { cause: '파손', n: 30 },
  { cause: '오배송', n: 7 },
  { cause: '기타', n: 3 },
];

export default function Example() {
  return (
    <ParetoChart
      aria-label="불만 원인"
      data={complaints}
      x="cause"
      value="n"
      labels={['건수', '누적']}
    />
  );
}
