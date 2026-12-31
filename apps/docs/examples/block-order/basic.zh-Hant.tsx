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
      <CardTitle>你的訂單</CardTitle>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>品項</TableHead>
              <TableHead>數量</TableHead>
              <TableHead>價格</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>明信片</TableCell>
              <TableCell>3</TableCell>
              <TableCell>90</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>貼紙</TableCell>
              <TableCell>2</TableCell>
              <TableCell>60</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>總共</TableCell>
              <TableCell>5</TableCell>
              <TableCell>150</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <Button variant="outline">取消</Button>
        <Button variant="primary">送出訂單</Button>
      </CardFooter>
    </Card>
  );
}
