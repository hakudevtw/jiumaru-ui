'use client';
import { Badge } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Badge>Primary</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="outline">Outline</Badge>
      <Badge variant="destructive">Expired</Badge>
    </div>
  );
}
