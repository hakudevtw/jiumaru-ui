'use client';
import {
  Button,
  Card,
  CardContent,
  CardFooter,
  CardTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <Card style={{ width: '100%', maxWidth: 420 }}>
      <CardTitle>ご注文</CardTitle>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>品目</TableHead>
              <TableHead>数量</TableHead>
              <TableHead>価格</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>ポストカード</TableCell>
              <TableCell>3</TableCell>
              <TableCell>90</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>ステッカー</TableCell>
              <TableCell>2</TableCell>
              <TableCell>60</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>合計</TableCell>
              <TableCell>5</TableCell>
              <TableCell>150</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <Button variant="outline">キャンセル</Button>
        <Button variant="primary">注文する</Button>
      </CardFooter>
    </Card>
  );
}
