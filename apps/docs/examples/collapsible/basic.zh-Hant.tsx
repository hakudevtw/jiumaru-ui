'use client';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

const row = { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '4px 0' };

export default function Example() {
  return (
    <Collapsible style={{ maxWidth: 360 }}>
      <CollapsibleTrigger>訂單 #4189</CollapsibleTrigger>
      <CollapsiblePanel>
        <div style={row}>
          <span>狀態</span>
          <span>已出貨</span>
        </div>
        <div style={row}>
          <span>寄送地址</span>
          <span>花園路 12 號</span>
        </div>
        <div style={row}>
          <span>商品</span>
          <span>貼紙 2 張、明信片 1 張</span>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
