'use client';
import { Switch } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Switch disabled aria-label="Off" />
      <Switch disabled defaultChecked aria-label="On" />
    </div>
  );
}
