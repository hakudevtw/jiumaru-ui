'use client';
import { Field, FieldGroup, FieldLabel, FieldLegend, FieldSet, Input } from '@jiumaru-ui/react';

export default function Example() {
  return (
    <FieldSet style={{ maxWidth: 340 }}>
      <FieldLegend>Delivery</FieldLegend>
      <FieldGroup>
        <Field>
          <FieldLabel>Street</FieldLabel>
          <Input />
        </Field>
        <Field>
          <FieldLabel>City</FieldLabel>
          <Input />
        </Field>
      </FieldGroup>
    </FieldSet>
  );
}
