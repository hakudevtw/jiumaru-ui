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
        aria-label="年齢別の人数"
        data={ages}
        x="age"
        series={[{ key: 'people', label: '人数' }]}
      />
      <Table aria-label="年齢別の人数">
        <TableHeader>
          <TableRow>
            <TableHead>年齢</TableHead>
            <TableHead>人数</TableHead>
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
