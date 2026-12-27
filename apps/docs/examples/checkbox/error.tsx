'use client';
import {
  Button,
  Checkbox,
  Field,
  FieldGroup,
  FieldContent,
  FieldError,
  FieldLabel,
  Form,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="terms" orientation="horizontal">
          <Checkbox required />
          <FieldContent>
            <FieldLabel>Accept the terms</FieldLabel>
            <FieldError match="valueMissing">You need to accept the terms</FieldError>
          </FieldContent>
        </Field>
        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="submit">Sign up</Button>
        </div>
      </FieldGroup>
    </Form>
  );
}
