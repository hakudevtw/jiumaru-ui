'use client';
import { Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 340 }}>
      <Input aria-label="Disabled" defaultValue="Cannot change" disabled />
      <Input aria-label="Read only" defaultValue="Read only" readOnly />
    </div>
  );
}
