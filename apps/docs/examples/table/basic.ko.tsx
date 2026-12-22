'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>부스</TableHead>
            <TableHead>판매 품목</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>A1</TableCell>
            <TableCell>엽서</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>A2</TableCell>
            <TableCell>중고 책</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
