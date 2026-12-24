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

const format = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  return (
    <Popover>
      <PopoverTrigger render={<Button />}>
        <CalendarIcon aria-hidden="true" />
        {range?.from ? format.formatRange(range.from, range.to ?? range.from) : 'Pick the days'}
      </PopoverTrigger>
      <PopoverContent align="start">
        <Calendar mode="range" selected={range} onSelect={setRange} />
      </PopoverContent>
    </Popover>
  );
}
