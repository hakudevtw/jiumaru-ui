'use client';
import { Progress } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 420 }}>
      <Progress rough={1} value={40} aria-label="Rough 1" />
      <Progress rough={2} value={55} aria-label="Rough 2" />
      <Progress rough={3} value={70} aria-label="Rough 3" />
    </div>
  );
}
