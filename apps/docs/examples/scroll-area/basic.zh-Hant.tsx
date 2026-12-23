'use client';
import { ScrollArea } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <ScrollArea style={{ height: 160, maxWidth: 260 }}>
      {Array.from({ length: 20 }, (_, i) => (
        <p key={i}>訂單編號 {i + 1}</p>
      ))}
    </ScrollArea>
  );
}
