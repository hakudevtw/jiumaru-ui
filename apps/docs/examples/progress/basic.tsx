'use client';
import { Progress } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <Progress value={60} aria-label="Upload" />
    </div>
  );
}
