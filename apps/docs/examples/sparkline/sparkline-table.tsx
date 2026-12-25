'use client';
import { Sparkline } from '@jiumaru-ui/chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@jiumaru-ui/react';

const drinks = [
  { drink: 'Tea', cups: 128, week: [80, 95, 70, 88, 110, 105, 128] },
  { drink: 'Coffee', cups: 64, week: [92, 90, 85, 70, 74, 66, 64] },
  { drink: 'Juice', cups: 51, week: [48, 52, 47, 50, 53, 49, 51] },
];

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Drink</TableHead>
          <TableHead>Cups</TableHead>
          <TableHead>This week</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {drinks.map(({ drink, cups, week }) => (
          <TableRow key={drink}>
            <TableCell>{drink}</TableCell>
            <TableCell>{cups}</TableCell>
            <TableCell>
              <Sparkline aria-label={week.join(', ')} data={week} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
