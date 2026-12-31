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
      <CardTitle>アカウント設定</CardTitle>
      <CardContent>
        <FieldGroup>
          <Field name="display-name">
            <FieldLabel>表示名</FieldLabel>
            <Input defaultValue="Maomaru" />
          </Field>
          <Separator />
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch defaultChecked /> メール通知
          </label>
          <label className="row" style={{ justifyContent: 'flex-start' }}>
            <Switch /> 週間まとめ
          </label>
        </FieldGroup>
      </CardContent>
      <CardFooter>
        <Button variant="outline">キャンセル</Button>
        <Button variant="primary">保存</Button>
      </CardFooter>
    </Card>
  );
}
