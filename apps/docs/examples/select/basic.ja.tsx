'use client';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@tegaki-ui/react';

const fruits = ['りんご', 'バナナ', 'ぶどう', 'マンゴー', 'パイナップル'];

export default function Example() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Select>
        <SelectTrigger placeholder="果物を選ぶ" aria-label="果物" />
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
