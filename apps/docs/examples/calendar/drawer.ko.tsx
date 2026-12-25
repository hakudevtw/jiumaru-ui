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
const format = new Intl.DateTimeFormat('ko-KR', { month: 'short', day: 'numeric' });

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
  const stay = nights ? `${format.format(from)} → ${format.format(to)} · ${nights}박` : undefined;
  const days = {
    mode: 'range' as const,
    locale: 'ko-KR',
    defaultMonth: from ?? new Date(2027, 0),
    selected: range,
    onSelect: setRange,
  };

  if (!phone)
    return (
      <Popover>
        <PopoverTrigger render={<Button />}>{stay ?? '숙박일 선택'}</PopoverTrigger>
        <PopoverContent>
          <Calendar {...days} numberOfMonths={2} previousLabel="이전 달" nextLabel="다음 달" />
        </PopoverContent>
      </Popover>
    );
  return (
    <Drawer>
      <DrawerTrigger render={<Button />}>{stay ?? '숙박일 선택'}</DrawerTrigger>
      <DrawerContent closeLabel="닫기">
        <DrawerHeader style={{ textAlign: 'center' }}>
          <DrawerTitle style={{ paddingInline: 36 }}>숙박일</DrawerTitle>
          <DrawerDescription>{stay ?? '체크인과 체크아웃을 선택하세요'}</DrawerDescription>
        </DrawerHeader>
        <Calendar {...days} hideNavigation numberOfMonths={5} defaultMonth={new Date(2027, 0)} />
        <DrawerFooter style={{ justifyContent: 'center' }}>
          <DrawerClose render={<Button variant="primary" style={{ width }} />}>완료</DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
