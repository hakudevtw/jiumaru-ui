'use client';
import { Calendar } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [day, setDay] = useState<Date>();
  return (
    <Calendar
      mode="single"
      defaultMonth={new Date(2027, 0)}
      disabled={[{ dayOfWeek: [0, 6] }, new Date(2027, 0, 1)]}
      selected={day}
      onSelect={setDay}
    />
  );
}
