'use client';
import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>Size</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Card size</PopoverTitle>
        <div style={{ display: 'grid', gap: 12, marginTop: 8 }}>
          <div>
            <Label htmlFor="width">Width</Label>
            <Input id="width" defaultValue="320" inputMode="numeric" />
          </div>
          <div>
            <Label htmlFor="height">Height</Label>
            <Input id="height" defaultValue="200" inputMode="numeric" />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
