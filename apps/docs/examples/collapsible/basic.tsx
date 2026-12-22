'use client';
import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button />}>Order details</CollapsibleTrigger>
      <CollapsiblePanel>
        <p>2 stickers, 1 postcard.</p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
