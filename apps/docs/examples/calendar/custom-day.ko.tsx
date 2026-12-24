'use client';
import { Calendar, type DateRange } from '@jiumaru-ui/react';
import { useState, type CSSProperties } from 'react';

const price = (date: Date) => `$${date.getDay() % 6 ? 980 : 1280}`;
const full = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'full' });
const size = { '--sk-calendar-day-width': '48px', '--sk-calendar-day-height': '52px' };

export default function Example() {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2027, 0, 13),
    to: new Date(2027, 0, 16),
  });
  return (
    <Calendar
      mode="range"
      locale="ko-KR"
      previousLabel="이전 달"
      nextLabel="다음 달"
      selected={range}
      onSelect={setRange}
      style={size as CSSProperties}
      renderDay={(date) => (
        <>
          <span style={{ display: 'block', lineHeight: 1.2 }}>{date.getDate()}</span>
          <span style={{ display: 'block', fontSize: 10, lineHeight: 1.2 }}>{price(date)}</span>
        </>
      )}
      labels={{ labelDayButton: (date) => `${full.format(date)}, ${price(date)}` }}
    />
  );
}
