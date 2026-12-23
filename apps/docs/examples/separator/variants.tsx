'use client';
import { Separator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 340 }}>
      <Separator />
      <Separator variant="dashed" />
      <Separator variant="dotted" />
    </div>
  );
}
