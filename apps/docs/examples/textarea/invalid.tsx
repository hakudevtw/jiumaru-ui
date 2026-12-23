'use client';
import { Textarea } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Textarea aria-label="Story" defaultValue="Too short" aria-invalid />
    </div>
  );
}
