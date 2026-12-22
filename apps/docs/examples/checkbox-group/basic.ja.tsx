'use client';
import { Checkbox, CheckboxGroup } from '@tegaki-ui/react';

export default function Example() {
  return (
    <CheckboxGroup aria-label="トッピング" defaultValue={['卵']}>
      {['卵', 'コーン', 'のり'].map((name) => (
        <label key={name} className="row">
          <Checkbox name={name} />
          {name}
        </label>
      ))}
    </CheckboxGroup>
  );
}
