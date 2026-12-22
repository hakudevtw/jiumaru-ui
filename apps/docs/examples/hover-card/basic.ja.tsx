'use client';
import { Avatar, HoverCard, HoverCardContent, HoverCardTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#">さくらにカーソルを合わせる</HoverCardTrigger>
      <HoverCardContent>
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar alt="さくら" />
          <div>
            <strong>さくら</strong>
            <div>週末は公園で出店しています。</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
