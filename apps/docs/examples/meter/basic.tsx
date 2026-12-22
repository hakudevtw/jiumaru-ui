'use client';
import { Meter } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 300 }}>
      <Meter value={72} aria-label="Storage used" />
    </div>
  );
}
