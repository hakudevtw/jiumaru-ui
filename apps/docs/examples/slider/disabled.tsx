'use client';
import { Slider } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Slider defaultValue={30} disabled aria-label="Locked" />
    </div>
  );
}
