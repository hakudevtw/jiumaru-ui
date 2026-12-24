'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="return-day">返却期限</Label>
      <DatePicker id="return-day" aria-invalid locale="ja-JP" placeholder="日付を選ぶ" />
    </div>
  );
}
