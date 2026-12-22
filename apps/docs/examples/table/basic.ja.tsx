'use client';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@tegaki-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>出店</TableHead>
            <TableHead>販売品</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>A1</TableCell>
            <TableCell>ポストカード</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>A2</TableCell>
            <TableCell>古本</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
