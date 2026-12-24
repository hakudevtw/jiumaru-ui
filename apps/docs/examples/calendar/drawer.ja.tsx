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
const format = new Intl.DateTimeFormat('ja-JP', { month: 'short', day: 'numeric' });

export default function Example() {
  const [range, setRange] = useState<DateRange>();
  const { from, to } = range ?? {};
  const nights = from && to ? Math.round((to.getTime() - from.getTime()) / 86400000) : 0;
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>宿泊日を選ぶ</DrawerTrigger>
      <DrawerContent closeLabel="閉じる">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>宿泊日</DrawerTitle>
          <DrawerDescription>
            {nights
              ? `${format.format(from)} → ${format.format(to)} · ${nights}泊`
              : 'チェックインとチェックアウトを選んでください'}
          </DrawerDescription>
        </DrawerHeader>
        <Calendar
          mode="range"
          hideNavigation
          locale="ja-JP"
          numberOfMonths={5}
          defaultMonth={new Date(2027, 0)}
          selected={range}
          onSelect={setRange}
        />
        <DrawerFooter style={{ justifyContent: 'center' }}>
          <DrawerClose render={<Button variant="primary" style={{ width }} />}>完了</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
