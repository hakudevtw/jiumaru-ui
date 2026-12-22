'use client';
import { Switch } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Switch rough={1} defaultChecked aria-label="Sample" />
      <Switch rough={2} defaultChecked aria-label="Sample" />
      <Switch rough={3} defaultChecked aria-label="Sample" />
    </div>
  );
}
