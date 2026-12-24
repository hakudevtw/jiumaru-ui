'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="return-day">반납 기한</Label>
      <DatePicker id="return-day" aria-invalid locale="ko-KR" placeholder="날짜 선택" />
    </div>
  );
}
