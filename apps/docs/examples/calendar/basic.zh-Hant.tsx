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
      locale="zh-TW"
      previousLabel="上個月"
      nextLabel="下個月"
    />
  );
}
