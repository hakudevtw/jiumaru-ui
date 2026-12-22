'use client';
import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button />}>訂單內容</CollapsibleTrigger>
      <CollapsiblePanel>
        <p>貼紙 2 張、明信片 1 張。</p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
