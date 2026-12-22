'use client';
import { Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Input aria-label="Email" defaultValue="not-an-email" aria-invalid />
    </div>
  );
}
