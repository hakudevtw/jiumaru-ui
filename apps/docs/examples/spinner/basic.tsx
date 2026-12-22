'use client';
import { Spinner } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Spinner label="Loading" />
      <Spinner label="Loading" style={{ fontSize: 28 }} />
    </div>
  );
}
