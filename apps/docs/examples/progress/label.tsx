'use client';
import { Progress } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <span>Uploading 3 photos</span>
        <span>60%</span>
      </div>
      <Progress value={60} aria-label="Uploading 3 photos" />
    </div>
  );
}
