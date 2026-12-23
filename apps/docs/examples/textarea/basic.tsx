'use client';
import { Label, Textarea } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Label htmlFor="about">About you</Label>
      <Textarea id="about" placeholder="Write something" />
    </div>
  );
}
