'use client';
import { Input } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Input aria-label="Email" defaultValue="not-an-email" aria-invalid />
    </div>
  );
}
