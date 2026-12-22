'use client';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@tegaki-ui/react';

const fruits = ['蘋果', '香蕉', '葡萄', '芒果', '鳳梨'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Combobox items={fruits}>
        <ComboboxInput placeholder="搜尋水果" aria-label="水果" triggerLabel="打開清單" />
        <ComboboxContent emptyText="找不到符合的項目">
          {(fruit: string) => (
            <ComboboxItem key={fruit} value={fruit}>
              {fruit}
            </ComboboxItem>
          )}
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
