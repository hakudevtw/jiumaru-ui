'use client';
import { EllipsisIcon } from '@jiumaru-ui/icons';
import {
  Badge,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@jiumaru-ui/react';

const orders = [
  { id: 'A1', item: 'Postcards', paid: true },
  { id: 'A2', item: 'Used books', paid: false },
];

export default function Example() {
  return (
    <div style={{ maxWidth: 460 }}>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>
              <span style={{ position: 'absolute', clipPath: 'inset(50%)' }}>Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map(({ id, item, paid }) => (
            <TableRow key={id}>
              <TableCell>{item}</TableCell>
              <TableCell>
                <Badge variant={paid ? 'secondary' : 'outline'}>{paid ? 'Paid' : 'Waiting'}</Badge>
              </TableCell>
              <TableCell>
                <DropdownMenu>
                  <DropdownMenuTrigger
                    render={<Button variant="ghost" size="sm" aria-label={`Actions for ${item}`} />}
                  >
                    <EllipsisIcon />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem>Edit</DropdownMenuItem>
                    <DropdownMenuItem variant="destructive">Cancel order</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
