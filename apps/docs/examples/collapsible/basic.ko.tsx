'use client';
import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button />}>주문 내역</CollapsibleTrigger>
      <CollapsiblePanel>
        <p>스티커 2장, 엽서 1장.</p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
