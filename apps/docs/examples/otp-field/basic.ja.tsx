'use client';
import { Field, FieldLabel, OTPField } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Field>
      <FieldLabel>認証コード</FieldLabel>
      <OTPField length={6} />
    </Field>
  );
}
