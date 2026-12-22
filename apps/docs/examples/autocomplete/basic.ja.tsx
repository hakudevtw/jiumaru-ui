'use client';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
} from '@tegaki-ui/react';

const cities = ['高雄', '台中', '台南', '台北'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Autocomplete items={cities}>
        <AutocompleteInput aria-label="都市" placeholder="都市" />
        <AutocompleteContent emptyText="候補がありません">
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteContent>
      </Autocomplete>
    </div>
  );
}
