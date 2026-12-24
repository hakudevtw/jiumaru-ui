'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="return-day">Return by</Label>
      <DatePicker id="return-day" aria-invalid />
    </div>
  );
}
