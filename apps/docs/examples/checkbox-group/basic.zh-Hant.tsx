'use client';
import { Checkbox, CheckboxGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <CheckboxGroup aria-label="配料" defaultValue={['蛋']}>
      {['蛋', '玉米', '海苔'].map((name) => (
        <label key={name} className="row">
          <Checkbox name={name} />
          {name}
        </label>
      ))}
    </CheckboxGroup>
  );
}
