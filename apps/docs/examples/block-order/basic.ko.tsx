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
      <CardTitle>주문 내역</CardTitle>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>품목</TableHead>
              <TableHead>수량</TableHead>
              <TableHead>가격</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>엽서</TableCell>
              <TableCell>3</TableCell>
              <TableCell>90</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>스티커</TableCell>
              <TableCell>2</TableCell>
              <TableCell>60</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>합계</TableCell>
              <TableCell>5</TableCell>
              <TableCell>150</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <Button variant="outline">취소</Button>
        <Button variant="primary">주문하기</Button>
      </CardFooter>
    </Card>
  );
}
