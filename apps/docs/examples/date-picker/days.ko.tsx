'use client';
import { CalendarIcon } from '@jiumaru-ui/icons';
import {
  Button,
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
  type DateRange,
} from '@jiumaru-ui/react';
import { useState } from 'react';

const format = new Intl.DateTimeFormat('ko-KR', { month: 'short', day: 'numeric' });

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>
        <CalendarIcon aria-hidden="true" />
        {range?.from
          ? [range.from, range.to].map((day) => day && format.format(day)).join(' – ')
          : '기간 선택'}
      </PopoverTrigger>
      <PopoverContent align="start">
        <Calendar
          mode="range"
          numberOfMonths={2}
          locale="ko-KR"
          previousLabel="이전 달"
          nextLabel="다음 달"
          selected={range}
          onSelect={setRange}
        />
      </PopoverContent>
    </Popover>
  );
}
