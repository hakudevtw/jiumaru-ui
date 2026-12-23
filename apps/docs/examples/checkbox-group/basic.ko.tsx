'use client';
import { Checkbox, CheckboxGroup } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <CheckboxGroup aria-label="토핑" defaultValue={['계란']}>
      {['계란', '옥수수', '김'].map((name) => (
        <label key={name} className="row">
          <Checkbox name={name} />
          {name}
        </label>
      ))}
    </CheckboxGroup>
  );
}
