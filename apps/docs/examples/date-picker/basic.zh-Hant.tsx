'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="market-day">市集日期</Label>
      <DatePicker id="market-day" placeholder="選一天" locale="zh-TW" />
    </div>
  );
}
