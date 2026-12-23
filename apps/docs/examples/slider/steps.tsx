'use client';
import { Slider } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Slider defaultValue={50} step={25} aria-label="Quality" />
    </div>
  );
}
