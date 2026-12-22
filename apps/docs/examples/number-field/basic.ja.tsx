'use client';
import { NumberField } from '@tegaki-ui/react';

export default function Example() {
  return (
    <NumberField
      aria-label="数量"
      decrementLabel="減らす"
      incrementLabel="増やす"
      defaultValue={1}
      min={0}
      max={10}
    />
  );
}
