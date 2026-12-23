'use client';
import { Input, InputAddon, InputGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 300 }}>
      <InputGroup>
        <InputAddon>https://</InputAddon>
        <Input aria-label="Website" placeholder="example.com" />
      </InputGroup>
    </div>
  );
}
