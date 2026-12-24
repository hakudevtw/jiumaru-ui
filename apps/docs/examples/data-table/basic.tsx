'use client';
import { DataTable, type DataTableColumn } from '@jiumaru-ui/react';

type Item = { id: string; name: string; stock: number; price: number };

const items: Item[] = [
  { id: 'a1', name: 'Postcards', stock: 48, price: 2 },
  { id: 'a2', name: 'Stickers', stock: 120, price: 1 },
  { id: 'a3', name: 'Used books', stock: 17, price: 6 },
  { id: 'a4', name: 'Tote bag', stock: 9, price: 12 },
  { id: 'a5', name: 'Enamel pin', stock: 34, price: 5 },
];

const columns: DataTableColumn<Item>[] = [
  { key: 'name', header: 'Product', sortable: true },
  { key: 'stock', header: 'In stock', sortable: true, align: 'end' },
  { key: 'price', header: 'Price', sortable: true, align: 'end', cell: (row) => `$${row.price}` },
];

export default function Example() {
  return (
    <DataTable
      columns={columns}
      data={items}
      rowKey={(row) => row.id}
      searchable
      selectable
      pageSize={3}
    />
  );
}
