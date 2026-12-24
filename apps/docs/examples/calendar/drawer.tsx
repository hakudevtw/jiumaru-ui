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

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>Pick your stay</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerHeader>
          <DrawerTitle>Your stay</DrawerTitle>
        </DrawerHeader>
        <Calendar
          mode="range"
          hideNavigation
          numberOfMonths={5}
          defaultMonth={new Date(2027, 0)}
          selected={range}
          onSelect={setRange}
        />
        <DrawerFooter>
          <DrawerClose render={<Button variant="primary" />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
