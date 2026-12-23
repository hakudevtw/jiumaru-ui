'use client';
import { Field, FieldLabel, OTPField } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Field>
      <FieldLabel>Verification code</FieldLabel>
      <OTPField length={6} />
    </Field>
  );
}
