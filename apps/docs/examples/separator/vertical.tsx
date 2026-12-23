'use client';
import { Separator } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span>Docs</span>
      <Separator orientation="vertical" />
      <span>Icons</span>
      <Separator orientation="vertical" />
      <span>GitHub</span>
    </div>
  );
}
