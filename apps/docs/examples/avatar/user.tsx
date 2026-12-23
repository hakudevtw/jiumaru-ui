'use client';
import { Avatar } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar src="/mascot-avatar.svg" alt="Ming" />
      <div>
        <strong>Ming</strong>
        <div style={{ fontSize: 13, opacity: 0.65 }}>ming@example.com</div>
      </div>
    </div>
  );
}
