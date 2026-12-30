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
        aria-label="나이별 인원"
        data={ages}
        x="age"
        series={[{ key: 'people', label: '인원' }]}
      />
      <Table aria-label="나이별 인원">
        <TableHeader>
          <TableRow>
            <TableHead>나이</TableHead>
            <TableHead>인원</TableHead>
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
