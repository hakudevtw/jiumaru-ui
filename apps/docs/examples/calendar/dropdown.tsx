'use client';
import { Calendar } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [day, setDay] = useState<Date | undefined>(new Date(1998, 5, 12));
  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      startMonth={new Date(1950, 0)}
      endMonth={new Date(2030, 11)}
      selected={day}
      onSelect={setDay}
    />
  );
}
