'use client';
import { Meter } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 300 }}>
      <Meter value={72} label="Storage used" showValue />
    </div>
  );
}
