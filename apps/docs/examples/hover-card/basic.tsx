'use client';
import { Avatar, HoverCard, HoverCardContent, HoverCardTrigger } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#">Hover over Ming</HoverCardTrigger>
      <HoverCardContent>
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar src="/mascot-avatar.svg" alt="Ming" />
          <div>
            <strong>Ming</strong>
            <div>Has a stall in the park on weekends</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
