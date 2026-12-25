'use client';
import { Sparkline } from '@jiumaru-ui/chart';

const week = [80, 95, 70, 88, 110, 105, 128];

export default function Example() {
  return (
    <span style={{ fontSize: 22 }}>
      128 <Sparkline aria-label="이번 주 판매 잔 수, 늘고 있음" data={week} />
    </span>
  );
}
