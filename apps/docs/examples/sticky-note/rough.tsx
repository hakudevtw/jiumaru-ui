'use client';
import { StickyNote, Tape } from '@tegaki-ui/react';

export default function Example() {
  return (
    <StickyNote rough={1}>
      <Tape position="top" />
      <h3>Remember</h3>
      <p>Buy paint, reply to mail, sort the folder.</p>
    </StickyNote>
  );
}
