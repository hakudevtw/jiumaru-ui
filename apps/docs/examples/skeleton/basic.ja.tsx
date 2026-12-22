'use client';
import { Skeleton } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 320 }}>
      <Skeleton style={{ width: '80%' }} />
      <Skeleton style={{ width: '55%' }} />
    </div>
  );
}
