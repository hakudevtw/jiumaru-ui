'use client';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@jiumaru-ui/react';

export default function Example() {
  return (
    <div style={{ maxWidth: 420 }}>
      <Table>
        <TableCaption>Stalls this weekend</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Stall</TableHead>
            <TableHead>Sells</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>A1</TableCell>
            <TableCell>Postcards</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>A2</TableCell>
            <TableCell>Used books</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
}
