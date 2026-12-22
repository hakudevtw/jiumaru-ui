'use client';
import { Checkbox } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Checkbox rough={1} defaultChecked aria-label="Sample" />
      <Checkbox rough={2} defaultChecked aria-label="Sample" />
      <Checkbox rough={3} defaultChecked aria-label="Sample" />
    </div>
  );
}
