'use client';
import { NumberField } from '@tegaki-ui/react';

export default function Example() {
  return (
    <NumberField
      aria-label="數量"
      decrementLabel="減少"
      incrementLabel="增加"
      defaultValue={1}
      min={0}
      max={10}
    />
  );
}
