'use client';
import { Skeleton } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div role="status" aria-label="Loading" style={{ display: 'flex', gap: 14, maxWidth: 320 }}>
      <Skeleton shape="circle" />
      <div style={{ display: 'grid', flex: 1, alignContent: 'center', gap: 12 }}>
        <Skeleton style={{ width: '80%' }} />
        <Skeleton style={{ width: '55%' }} />
      </div>
    </div>
  );
}
