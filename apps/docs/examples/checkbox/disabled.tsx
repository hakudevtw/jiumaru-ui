'use client';
import { Checkbox } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <Checkbox disabled aria-label="Off" />
      <Checkbox disabled defaultChecked aria-label="On" />
    </div>
  );
}
