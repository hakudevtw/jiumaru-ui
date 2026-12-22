'use client';
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  Radio,
  RadioGroup,
} from '@tegaki-ui/react';

const plans = [
  { value: 'free', label: 'Free', text: 'One project.' },
  { value: 'plus', label: 'Plus', text: 'Unlimited projects.' },
  { value: 'team', label: 'Team', text: 'Shared with everyone.' },
];

export default function Example() {
  return (
    <RadioGroup aria-label="Plan" defaultValue="free">
      {plans.map(({ value, label, text }) => (
        <Field key={value} orientation="horizontal">
          <Radio value={value} />
          <FieldContent>
            <FieldLabel>{label}</FieldLabel>
            <FieldDescription>{text}</FieldDescription>
          </FieldContent>
        </Field>
      ))}
    </RadioGroup>
  );
}
