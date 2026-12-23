'use client';
import {
  Checkbox,
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  Form,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field orientation="horizontal">
          <Checkbox />
          <FieldContent>
            <FieldLabel>Newsletter</FieldLabel>
            <FieldDescription>Once a month</FieldDescription>
          </FieldContent>
        </Field>
      </FieldGroup>
    </Form>
  );
}
