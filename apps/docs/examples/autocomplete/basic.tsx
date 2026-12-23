'use client';
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
} from '@jiumaru-ui/react';

const cities = ['Kaohsiung', 'Taichung', 'Tainan', 'Taipei'];

export default function Example() {
  return (
    <div style={{ maxWidth: 260 }}>
      <Autocomplete items={cities}>
        <AutocompleteInput aria-label="City" placeholder="City" />
        <AutocompleteContent emptyText="No suggestions">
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
