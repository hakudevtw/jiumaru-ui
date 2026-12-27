'use client';
import { Button } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Button>Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button variant="primary">Primary</Button>
    </div>
  );
}
