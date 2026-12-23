'use client';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

const row = { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '4px 0' };

export default function Example() {
  return (
    <Collapsible style={{ maxWidth: 360 }}>
      <CollapsibleTrigger>주문 #4189</CollapsibleTrigger>
      <CollapsiblePanel>
        <div style={row}>
          <span>상태</span>
          <span>배송됨</span>
        </div>
        <div style={row}>
          <span>배송지</span>
          <span>정원로 12</span>
        </div>
        <div style={row}>
          <span>상품</span>
          <span>스티커 2장, 엽서 1장</span>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
