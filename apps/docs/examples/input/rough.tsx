'use client';
import { Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 340 }}>
      <Input aria-label="Rough 1" rough={1} placeholder="Rough 1" />
      <Input aria-label="Rough 2" rough={2} placeholder="Rough 2" />
      <Input aria-label="Rough 3" rough={3} placeholder="Rough 3" />
    </div>
  );
}
