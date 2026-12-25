'use client';
import { Sparkline } from '@jiumaru-ui/chart';

const week = [80, 95, 70, 88, 110, 105, 128];

export default function Example() {
  return (
    <span style={{ fontSize: 22 }}>
      128 <Sparkline aria-label="Cups sold this week, going up" data={week} />
    </span>
  );
}
