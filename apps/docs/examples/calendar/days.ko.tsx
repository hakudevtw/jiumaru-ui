'use client';
import { Calendar, type DateRange } from '@jiumaru-ui/react';
import { useState } from 'react';

export default function Example() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2027, 0, 13),
    to: new Date(2027, 0, 20),
  });
  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      locale="ko-KR"
      previousLabel="이전 달"
      nextLabel="다음 달"
      selected={range}
      onSelect={setRange}
    />
  );
}
