'use client';
import { Progress } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 420 }}>
      <Progress value={60} aria-label="Upload" />
      <Progress value={null} aria-label="Working" />
    </div>
  );
}
