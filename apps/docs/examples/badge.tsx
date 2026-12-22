'use client';
import { Badge } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Badge>New</Badge>
      <Badge variant="secondary">Popular</Badge>
      <Badge variant="outline">Done</Badge>
      <Badge variant="destructive">Expired</Badge>
    </div>
  );
}
