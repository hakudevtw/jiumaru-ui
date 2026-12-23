'use client';
import { Button, Input, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <form style={{ maxWidth: 340 }} onSubmit={(e) => e.preventDefault()}>
      <Label htmlFor="news">Email</Label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ flex: 1 }}>
          <Input id="news" type="email" placeholder="you@example.com" />
        </div>
        <Button type="submit">Subscribe</Button>
      </div>
    </form>
  );
}
