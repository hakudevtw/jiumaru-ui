'use client';
import { Avatar } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 20 }}>
      <Avatar src="/mascot-avatar.svg" alt="Ming" rough={1} />
      <Avatar src="/mascot-avatar.svg" alt="Ming" rough={2} />
      <Avatar src="/mascot-avatar.svg" alt="Ming" />
      <Avatar src="/mascot-avatar.svg" alt="Ming" variant="sticker" />
    </div>
  );
}
