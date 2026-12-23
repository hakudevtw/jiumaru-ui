'use client';
import { Slider } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Slider defaultValue={[20, 70]} thumbLabels={['Lowest', 'Highest']} aria-label="Price" />
    </div>
  );
}
