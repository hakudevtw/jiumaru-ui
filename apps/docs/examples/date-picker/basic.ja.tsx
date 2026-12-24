'use client';
import { DatePicker, Label } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ width: 260, maxWidth: '100%' }}>
      <Label htmlFor="market-day">マーケットの日</Label>
      <DatePicker id="market-day" placeholder="日付を選ぶ" locale="ja-JP" />
    </div>
  );
}
