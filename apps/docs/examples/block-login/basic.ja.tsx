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
      <CardTitle>ログイン</CardTitle>
      <Form onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <FieldGroup>
            <Field name="email">
              <FieldLabel>メールアドレス</FieldLabel>
              <Input type="email" placeholder="you@example.com" required />
            </Field>
            <Field name="password">
              <FieldLabel>パスワード</FieldLabel>
              <Input type="password" required />
            </Field>
            <label className="row" style={{ justifyContent: 'flex-start' }}>
              <Checkbox defaultChecked /> ログイン状態を保持
            </label>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button variant="outline">アカウント作成</Button>
          <Button type="submit" variant="primary">
            ログイン
          </Button>
        </CardFooter>
      </Form>
    </Card>
  );
}
