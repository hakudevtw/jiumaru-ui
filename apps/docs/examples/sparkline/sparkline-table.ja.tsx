'use client';
import { Sparkline } from '@jiumaru-ui/chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@jiumaru-ui/react';

const drinks = [
  { drink: '紅茶', cups: 128, week: [80, 95, 70, 88, 110, 105, 128] },
  { drink: 'コーヒー', cups: 64, week: [92, 90, 85, 70, 74, 66, 64] },
  { drink: 'ジュース', cups: 51, week: [48, 52, 47, 50, 53, 49, 51] },
];

export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>飲み物</TableHead>
          <TableHead>杯数</TableHead>
          <TableHead>今週</TableHead>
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
