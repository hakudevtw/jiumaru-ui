'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="market-day">Market day</Label>
      <DatePicker id="market-day" placeholder="Pick a date" locale="en-US" />
    </div>
  );
}
