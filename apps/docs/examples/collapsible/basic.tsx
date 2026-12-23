'use client';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@jiumaru-ui/react';

const row = { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '4px 0' };

export default function Example() {
  return (
    <Collapsible style={{ maxWidth: 360 }}>
      <CollapsibleTrigger>Order #4189</CollapsibleTrigger>
      <CollapsiblePanel>
        <div style={row}>
          <span>Status</span>
          <span>Shipped</span>
        </div>
        <div style={row}>
          <span>Ship to</span>
          <span>12 Garden Road</span>
        </div>
        <div style={row}>
          <span>Items</span>
          <span>2 stickers, 1 postcard</span>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
