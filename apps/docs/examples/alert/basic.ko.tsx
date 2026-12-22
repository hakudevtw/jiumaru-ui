'use client';
import { Alert, AlertDescription, AlertTitle } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <Alert>
        <AlertTitle>알려 드립니다</AlertTitle>
        <AlertDescription>장터는 오후 2시에 열립니다.</AlertDescription>
      </Alert>
      <Alert type="error">
        <AlertTitle>결제에 실패했습니다</AlertTitle>
        <AlertDescription>카드 번호를 확인한 뒤 다시 시도해 주세요.</AlertDescription>
      </Alert>
    </div>
  );
}
