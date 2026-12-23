'use client';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@jiumaru-ui/react';

const fruits = ['Apple', 'Banana', 'Grape', 'Mango', 'Pineapple'];

export default function Example() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Select disabled>
        <SelectTrigger placeholder="Pick a fruit" aria-label="Fruit" />
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit} value={fruit}>
              {fruit}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
