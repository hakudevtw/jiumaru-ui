'use client';
import {
  Button,
  Calendar,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  type DateRange,
} from '@jiumaru-ui/react';
import { useState } from 'react';

// seven days of the calendar, so the button is as wide as it
const width = 7 * 38;

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Pick your stay</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>Your stay</DrawerTitle>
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
