'use client';
import { BarChart } from '@jiumaru-ui/chart';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@jiumaru-ui/react';

const ages = [
  { age: '10–19', people: 14 },
  { age: '20–29', people: 28 },
  { age: '30–39', people: 25 },
];

export default function Example() {
  return (
    <div style={{ width: '100%' }}>
      <BarChart
        aria-label="各年齡人數"
        data={ages}
        x="age"
        series={[{ key: 'people', label: '人數' }]}
      />
      <Table aria-label="各年齡人數">
        <TableHeader>
          <TableRow>
            <TableHead>年齡</TableHead>
            <TableHead>人數</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ages.map((row) => (
            <TableRow key={row.age}>
              <TableCell>{row.age}</TableCell>
              <TableCell>{row.people}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
