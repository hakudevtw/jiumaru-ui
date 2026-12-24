'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="return-day">歸還期限</Label>
      <DatePicker id="return-day" aria-invalid locale="zh-TW" placeholder="選一天" />
    </div>
  );
}
