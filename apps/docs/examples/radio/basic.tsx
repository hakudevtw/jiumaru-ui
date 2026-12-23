'use client';
import { Radio, RadioGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <RadioGroup aria-label="Delivery" defaultValue="store">
      <label className="row">
        <Radio value="store" /> Pick up
      </label>
      <label className="row">
        <Radio value="home" /> Deliver
      </label>
    </RadioGroup>
  );
}
