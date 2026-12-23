'use client';
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
} from '@jiumaru-ui/react';

const food = [
  { label: 'Fruit', items: ['Apple', 'Mango', 'Pineapple'] },
  { label: 'Vegetable', items: ['Carrot', 'Pumpkin'] },
];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Combobox items={food}>
        <ComboboxInput placeholder="Search food" aria-label="Food" triggerLabel="Open list" />
        <ComboboxContent emptyText="Nothing matches">
          {(group: (typeof food)[number]) => (
            <ComboboxGroup key={group.label} items={group.items}>
              <ComboboxLabel>{group.label}</ComboboxLabel>
              <ComboboxCollection>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxCollection>
            </ComboboxGroup>
          )}
        </ComboboxContent>
      </Combobox>
    </div>
  );
}
