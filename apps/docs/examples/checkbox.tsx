'use client';
import { Checkbox } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div className="row">
      <label className="row">
        <Checkbox defaultChecked /> Email me
      </label>
      <Checkbox indeterminate aria-label="Some selected" />
      <Checkbox disabled aria-label="Disabled" />
    </div>
  );
}
