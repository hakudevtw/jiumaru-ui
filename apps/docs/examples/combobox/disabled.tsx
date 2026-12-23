'use client';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '@jiumaru-ui/react';

const fruits = ['Apple', 'Banana', 'Grape', 'Mango', 'Pineapple'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Combobox items={fruits} disabled>
        <ComboboxInput placeholder="Search fruit" aria-label="Fruit" triggerLabel="Open list" />
        <ComboboxContent emptyText="Nothing matches">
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
