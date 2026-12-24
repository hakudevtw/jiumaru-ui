'use client';
import { Badge, DataTable } from '@jiumaru-ui/react';

const orders = [
  { id: '1024', name: 'Ming', status: 'Paid', total: 24 },
  { id: '1025', name: 'Hana', status: 'Waiting', total: 8 },
  { id: '1026', name: 'Joon', status: 'Paid', total: 15 },
];

export default function Example() {
  return (
    <DataTable
      data={orders}
      rowKey={(row) => row.id}
      columns={[
        { key: 'id', header: 'Order', cell: (row) => `#${row.id}` },
        { key: 'name', header: 'Name', sortable: true },
        {
          key: 'status',
          header: 'Status',
          sortable: true,
          cell: (row) => (
            <Badge variant={row.status === 'Paid' ? 'primary' : 'outline'}>{row.status}</Badge>
          ),
        },
        { key: 'total', header: 'Total', align: 'end', cell: (row) => `$${row.total}` },
      ]}
    />
  );
}
