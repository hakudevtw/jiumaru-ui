'use client';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@tegaki-ui/react';

const fruits = ['蘋果', '香蕉', '葡萄', '芒果', '鳳梨'];

export default function Example() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Select>
        <SelectTrigger placeholder="選一種水果" aria-label="水果" />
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
