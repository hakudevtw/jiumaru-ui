'use client';
import {
  Button,
  Calendar,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DateRange,
} from '@jiumaru-ui/react';
import { useState } from 'react';

// seven days of the calendar, so the button is as wide as it
const width = 7 * 38;
const format = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  const { from, to } = range ?? {};
  const nights = from && to ? Math.round((to.getTime() - from.getTime()) / 86400000) : 0;
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Pick your stay</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>Your stay</DrawerTitle>
          <DrawerDescription>
            {nights
              ? `${format.format(from)} → ${format.format(to)} · ${nights} ${nights > 1 ? 'nights' : 'night'}`
              : 'Pick check-in and check-out'}
          </DrawerDescription>
        </DrawerHeader>
        <Calendar
          mode="range"
          hideNavigation
          numberOfMonths={5}
          defaultMonth={new Date(2027, 0)}
          selected={range}
          onSelect={setRange}
        />
        <DrawerFooter style={{ justifyContent: 'center' }}>
          <DrawerClose render={<Button variant="primary" style={{ width }} />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
