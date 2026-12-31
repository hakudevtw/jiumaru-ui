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
      <CardTitle>로그인</CardTitle>
      <Form onSubmit={(event) => event.preventDefault()}>
        <CardContent>
          <FieldGroup>
            <Field name="email">
              <FieldLabel>이메일</FieldLabel>
              <Input type="email" placeholder="you@example.com" required />
            </Field>
            <Field name="password">
              <FieldLabel>비밀번호</FieldLabel>
              <Input type="password" required />
            </Field>
            <label className="row" style={{ justifyContent: 'flex-start' }}>
              <Checkbox defaultChecked /> 로그인 유지
            </label>
          </FieldGroup>
        </CardContent>
        <CardFooter>
          <Button variant="outline">계정 만들기</Button>
          <Button type="submit" variant="primary">
            로그인
          </Button>
        </CardFooter>
      </Form>
    </Card>
  );
}
