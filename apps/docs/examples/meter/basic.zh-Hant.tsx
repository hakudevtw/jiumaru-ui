'use client';
import { Meter } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 300 }}>
      <Meter value={72} label="已使用的空間" showValue />
    </div>
  );
}
