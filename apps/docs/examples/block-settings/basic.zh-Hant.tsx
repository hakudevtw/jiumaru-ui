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
      <CardTitle>帳號設定</CardTitle>
      <CardContent>
        <FieldGroup>
          <Field name="display-name">
            <FieldLabel>顯示名稱</FieldLabel>
            <Input defaultValue="Maomaru" />
          </Field>
          <Separator />
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch defaultChecked /> Email 通知
          </label>
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch /> 每週摘要
          </label>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline">取消</Button>
        <Button variant="primary">儲存</Button>
      </CardFooter>
    </Card>
  );
}
