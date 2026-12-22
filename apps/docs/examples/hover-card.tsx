'use client';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger href="#">Hover over Ming</HoverCardTrigger>
      <HoverCardContent>Has a stall in the park on weekends.</HoverCardContent>
    </HoverCard>
  );
}
