'use client';
import { Alert, AlertDescription, AlertTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Alert>
        <AlertTitle>お知らせ</AlertTitle>
        <AlertDescription>マーケットは午後2時に始まります。</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>支払いに失敗しました</AlertTitle>
        <AlertDescription>カード番号を確認して、もう一度お試しください。</AlertDescription>
      </Alert>
    </div>
  );
}
