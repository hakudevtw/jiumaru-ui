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
      locale="ko-KR"
      previousLabel="이전 달"
      nextLabel="다음 달"
    />
  );
}
