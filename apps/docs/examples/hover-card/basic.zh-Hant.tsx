'use client';
import { Avatar, HoverCard, HoverCardContent, HoverCardTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#">把游標移到小明上</HoverCardTrigger>
      <HoverCardContent>
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar alt="小明" />
          <div>
            <strong>小明</strong>
            <div>週末在公園擺攤。</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
