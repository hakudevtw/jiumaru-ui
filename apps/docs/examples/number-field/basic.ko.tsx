'use client';
import { NumberField } from '@tegaki-ui/react';

export default function Example() {
  return (
    <NumberField
      aria-label="수량"
      decrementLabel="줄이기"
      incrementLabel="늘리기"
      defaultValue={1}
      min={0}
      max={10}
    />
  );
}
