'use client';
import { Input, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 340 }}>
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" placeholder="you@example.com" />
    </div>
  );
}
