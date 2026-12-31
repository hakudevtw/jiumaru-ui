'use client';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Checkbox,
  Field,
  FieldGroup,
  FieldLabel,
  Form,
  Input,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ width: '100%', maxWidth: 360 }}>
      <CardTitle>登入</CardTitle>
      <Form onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <FieldGroup>
            <Field name="email">
              <FieldLabel>電子郵件</FieldLabel>
              <Input type="email" placeholder="you@example.com" required />
            </Field>
            <Field name="password">
              <FieldLabel>密碼</FieldLabel>
              <Input type="password" required />
            </Field>
            <label className="row" style={{ justifyContent: 'flex-start' }}>
              <Checkbox defaultChecked /> 記住我
            </label>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button variant="outline">註冊</Button>
          <Button type="submit" variant="primary">
            登入
          </Button>
        </CardFooter>
      </Form>
    </Card>
  );
}
