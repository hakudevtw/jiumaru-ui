'use client';
import { Field, FieldLabel, OTPField } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Field>
      <FieldLabel>인증 코드</FieldLabel>
      <OTPField length={6} />
    </Field>
  );
}
