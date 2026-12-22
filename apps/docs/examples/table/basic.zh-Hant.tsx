'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>攤位</TableHead>
            <TableHead>販售</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>A1</TableCell>
            <TableCell>明信片</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>A2</TableCell>
            <TableCell>二手書</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
