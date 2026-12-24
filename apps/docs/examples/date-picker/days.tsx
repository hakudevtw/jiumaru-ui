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
        {range?.from && range.to ? format.formatRange(range.from, range.to) : 'Pick the days'}
      </PopoverTrigger>
      <PopoverContent align="start" style={{ width: 'auto' }}>
        <Calendar mode="range" selected={range} onSelect={setRange} />
      </PopoverContent>
    </Popover>
  );
}
