'use client';
import { Button, Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Collapsible>
      <CollapsibleTrigger render={<Button />}>注文内容</CollapsibleTrigger>
      <CollapsiblePanel>
        <p>ステッカー2枚、ポストカード1枚。</p>
      </CollapsiblePanel>
    </Collapsible>
  );
}
