'use client';
import { NumberField } from '@tegaki-ui/react';

export default function Example() {
  return <NumberField aria-label="數量" defaultValue={1} min={0} max={10} />;
}
