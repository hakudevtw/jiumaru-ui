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
        <AutocompleteInput aria-label="城市" placeholder="城市" />
        <AutocompleteContent emptyText="沒有建議">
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
