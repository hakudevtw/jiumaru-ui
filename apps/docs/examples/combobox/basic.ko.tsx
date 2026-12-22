'use client';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@tegaki-ui/react';

const fruits = ['사과', '바나나', '포도', '망고', '파인애플'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Combobox items={fruits}>
        <ComboboxInput placeholder="과일 검색" aria-label="과일" triggerLabel="목록 열기" />
        <ComboboxContent emptyText="일치하는 항목이 없습니다">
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
