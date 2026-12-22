'use client';
import { Select, SelectContent, SelectItem, SelectTrigger } from '@tegaki-ui/react';

const fruits = ['사과', '바나나', '포도', '망고', '파인애플'];

export default function Example() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Select>
        <SelectTrigger placeholder="과일 선택" aria-label="과일" />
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
