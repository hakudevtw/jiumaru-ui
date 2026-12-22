'use client';
import { Button } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Button loading>Sending…</Button>
      <Button disabled>Disabled</Button>
    </div>
  );
}
