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
const format = new Intl.DateTimeFormat('ja-JP', { month: 'short', day: 'numeric' });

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
  const stay = nights ? `${format.format(from)} → ${format.format(to)} · ${nights}泊` : undefined;
  const days = {
    mode: 'range' as const,
    locale: 'ja-JP',
    defaultMonth: from ?? new Date(2027, 0),
    selected: range,
    onSelect: setRange,
  };

  if (!phone)
    return (
      <Popover>
        <PopoverTrigger render={<Button />}>{stay ?? '宿泊日を選ぶ'}</PopoverTrigger>
        <PopoverContent>
          <Calendar {...days} numberOfMonths={2} previousLabel="前の月" nextLabel="次の月" />
        </PopoverContent>
      </Popover>
    );
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>{stay ?? '宿泊日を選ぶ'}</DrawerTrigger>
      <DrawerContent closeLabel="閉じる">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>宿泊日</DrawerTitle>
          <DrawerDescription>
            {stay ?? 'チェックインとチェックアウトを選んでください'}
          </DrawerDescription>
        </DrawerHeader>
        <Calendar {...days} hideNavigation numberOfMonths={5} defaultMonth={new Date(2027, 0)} />
        <DrawerFooter style={{ justifyContent: 'center' }}>
          <DrawerClose render={<Button variant="primary" style={{ width }} />}>完了</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
