'use client';
import { Checkbox, CheckboxGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <CheckboxGroup aria-label="Toppings" defaultValue={['egg']}>
      {['egg', 'corn', 'seaweed'].map((name) => (
        <label key={name} className="row">
          <Checkbox name={name} />
          {name}
        </label>
      ))}
    </CheckboxGroup>
  );
}
