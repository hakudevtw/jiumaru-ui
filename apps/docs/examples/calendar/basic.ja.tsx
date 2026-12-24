'use client';
import { Calendar } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [day, setDay] = useState<Date>();
  return (
    <Calendar
      mode="single"
      selected={day}
      onSelect={setDay}
      locale="ja-JP"
      previousLabel="前の月"
      nextLabel="次の月"
    />
  );
}
