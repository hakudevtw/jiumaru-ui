'use client';
import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from '@tegaki-ui/react';

const row = { display: 'flex', justifyContent: 'space-between', gap: 16, padding: '4px 0' };

export default function Example() {
  return (
    <Collapsible style={{ maxWidth: 360 }}>
      <CollapsibleTrigger>注文 #4189</CollapsibleTrigger>
      <CollapsiblePanel>
        <div style={row}>
          <span>状況</span>
          <span>発送済み</span>
        </div>
        <div style={row}>
          <span>お届け先</span>
          <span>花園通り 12</span>
        </div>
        <div style={row}>
          <span>商品</span>
          <span>ステッカー2枚、ポストカード1枚</span>
        </div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
