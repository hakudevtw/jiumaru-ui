'use client';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Field,
  FieldGroup,
  FieldLabel,
  Input,
  Separator,
  Switch,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ width: '100%', maxWidth: 360 }}>
      <CardTitle>계정 설정</CardTitle>
      <CardContent>
        <FieldGroup>
          <Field name="display-name">
            <FieldLabel>표시 이름</FieldLabel>
            <Input defaultValue="Maomaru" />
          </Field>
          <Separator />
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch defaultChecked /> 이메일 알림
          </label>
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch /> 주간 요약
          </label>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline">취소</Button>
        <Button variant="primary">저장</Button>
      </CardFooter>
    </Card>
  );
}
