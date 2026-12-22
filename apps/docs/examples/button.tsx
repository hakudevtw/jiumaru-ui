'use client';
import { Button } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Button variant="primary">Primary</Button>
      <Button>Outline</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Delete</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
      <Button size="sm" rough={1}>
        Small
      </Button>
      <Button size="lg" rough={3}>
        Large
      </Button>
      <Button loading>Sending…</Button>
    </div>
  );
}
