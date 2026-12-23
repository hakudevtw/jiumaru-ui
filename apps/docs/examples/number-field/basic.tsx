'use client';
import { NumberField } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <NumberField
      aria-label="Quantity"
      decrementLabel="Decrease"
      incrementLabel="Increase"
      defaultValue={1}
      min={0}
      max={10}
    />
  );
}
