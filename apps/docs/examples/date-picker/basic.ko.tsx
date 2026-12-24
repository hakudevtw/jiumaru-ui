'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="market-day">장터 날짜</Label>
      <DatePicker id="market-day" placeholder="날짜 선택" locale="ko-KR" />
    </div>
  );
}
