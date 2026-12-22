'use client';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@tegaki-ui/react';

const fruits = ['りんご', 'バナナ', 'ぶどう', 'マンゴー', 'パイナップル'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Combobox items={fruits}>
        <ComboboxInput placeholder="果物を検索" aria-label="果物" triggerLabel="一覧を開く" />
        <ComboboxContent emptyText="一致する項目がありません">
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
