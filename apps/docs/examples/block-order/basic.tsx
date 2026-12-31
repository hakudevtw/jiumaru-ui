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
      <CardTitle>Your order</CardTitle>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Quantity</TableHead>
              <TableHead>Price</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell>Postcards</TableCell>
              <TableCell>3</TableCell>
              <TableCell>90</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Stickers</TableCell>
              <TableCell>2</TableCell>
              <TableCell>60</TableCell>
            </TableRow>
            <TableRow>
              <TableCell>Total</TableCell>
              <TableCell>5</TableCell>
              <TableCell>150</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter>
        <Button variant="outline">Cancel</Button>
        <Button variant="primary">Place order</Button>
      </CardFooter>
    </Card>
  );
}
