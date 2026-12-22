'use client';
import { Avatar, HoverCard, HoverCardContent, HoverCardTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#">지민 위에 마우스를 올려 보세요</HoverCardTrigger>
      <HoverCardContent>
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar alt="지민" />
          <div>
            <strong>지민</strong>
            <div>주말마다 공원에서 가게를 엽니다.</div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}
