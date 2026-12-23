'use client';
import { Spinner } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Spinner label="로딩 중" />
      <Spinner label="로딩 중" style={{ fontSize: 28 }} />
    </div>
  );
}
