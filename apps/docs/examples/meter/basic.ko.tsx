'use client';
import { Meter } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 300 }}>
      <Meter value={72} label="사용 중인 저장 공간" showValue />
    </div>
  );
}
