'use client';
import { Alert, AlertDescription, AlertTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Alert>
        <AlertTitle>提醒一下</AlertTitle>
        <AlertDescription>市集下午兩點開始。</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>付款失敗</AlertTitle>
        <AlertDescription>請確認卡號後再試一次。</AlertDescription>
      </Alert>
    </div>
  );
}
