'use client';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 240 }}>
      <Select>
        <SelectTrigger placeholder="Pick a fruit" aria-label="Fruit" />
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Fruit</SelectLabel>
            <SelectItem value="Apple">Apple</SelectItem>
            <SelectItem value="Mango">Mango</SelectItem>
          </SelectGroup>
          <SelectGroup>
            <SelectLabel>Vegetable</SelectLabel>
            <SelectItem value="Carrot">Carrot</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
