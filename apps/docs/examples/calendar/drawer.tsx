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
  Popover,
  PopoverContent,
  PopoverTrigger,
  type DateRange,
} from '@jiumaru-ui/react';
import { useState, useSyncExternalStore } from 'react';

// seven days of the calendar, so the button is as wide as it
const width = 7 * 38;
const format = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

const PHONE = '(max-width: 660px)';
const watch = (changed: () => void) => {
  const query = matchMedia(PHONE);
  query.addEventListener('change', changed);
  return () => query.removeEventListener('change', changed);
};

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  const phone = useSyncExternalStore(
    watch,
    () => matchMedia(PHONE).matches,
    () => false,
  );
  const { from, to } = range ?? {};
  const nights = from && to ? Math.round((to.getTime() - from.getTime()) / 86400000) : 0;
  const stay = nights
    ? `${format.format(from)} → ${format.format(to)} · ${nights} ${nights > 1 ? 'nights' : 'night'}`
    : undefined;
  const days = {
    mode: 'range' as const,
    defaultMonth: from ?? new Date(2027, 0),
    selected: range,
    onSelect: setRange,
  };

  if (!phone)
    return (
      <Popover>
        <PopoverTrigger render={<Button />}>{stay ?? 'Pick your stay'}</PopoverTrigger>
        <PopoverContent>
          <Calendar {...days} numberOfMonths={2} />
        </PopoverContent>
      </Popover>
    );
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>{stay ?? 'Pick your stay'}</DrawerTrigger>
      <DrawerContent closeLabel="Close">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>Your stay</DrawerTitle>
          <DrawerDescription>{stay ?? 'Pick check-in and check-out'}</DrawerDescription>
        </DrawerHeader>
        <Calendar {...days} hideNavigation numberOfMonths={5} defaultMonth={new Date(2027, 0)} />
        <DrawerFooter style={{ justifyContent: 'center' }}>
          <DrawerClose render={<Button variant="primary" style={{ width }} />}>Done</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
