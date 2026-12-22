'use client';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
} from '@tegaki-ui/react';

const cities = ['가오슝', '타이중', '타이난', '타이베이'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Autocomplete items={cities}>
        <AutocompleteInput aria-label="도시" placeholder="도시" />
        <AutocompleteContent emptyText="추천 항목이 없습니다">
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
