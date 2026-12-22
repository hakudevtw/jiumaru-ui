'use client';
import { Textarea } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Textarea aria-label="Story" rows={5} placeholder="Five rows" />
    </div>
  );
}
