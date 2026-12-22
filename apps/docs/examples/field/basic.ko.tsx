'use client';
import { Field, FieldDescription, FieldGroup, FieldLabel, Form, Input } from '@tegaki-ui/react';

export default function Example() {
  return (
    <Form style={{ maxWidth: 340 }} onSubmit={(event) => event.preventDefault()}>
      <FieldGroup>
        <Field name="email">
          <FieldLabel>이메일</FieldLabel>
          <Input type="email" placeholder="you@example.com" />
          <FieldDescription>영수증 발송에만 사용합니다.</FieldDescription>
        </Field>
      </FieldGroup>
    </Form>
  );
}
