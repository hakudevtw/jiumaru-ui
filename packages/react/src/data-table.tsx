'use client';
import '@jiumaru-ui/core/tokens.css';
import '@jiumaru-ui/core/data-table.css';
import '@jiumaru-ui/core/focus.css';
import {
  ArrowDownWideNarrowIcon,
  ArrowUpDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  SearchIcon,
} from '@jiumaru-ui/icons';
import { useState, type ReactNode } from 'react';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { cx } from './cx';
import { Input } from './input';
import { InputAddon, InputGroup } from './input-group';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './table';

export type DataTableColumn<Row> = {
  /** Names the column, and reads `row[key]` unless `value` is given. */
  key: string;
  header: ReactNode;
  /** What sorting and searching use. */
  value?: (row: Row) => string | number;
  /** What the cell shows; the value itself when left out. */
  cell?: (row: Row) => ReactNode;
  sortable?: boolean;
  align?: 'start' | 'end';
};

const LABELS = {
  search: 'Search',
  empty: 'No results',
  selectAll: 'Select all rows',
  selectRow: 'Select row',
  previous: 'Previous page',
  next: 'Next page',
  /** Both lines under the table. */
  range: (from: number, to: number, total: number) => `${from}–${to} of ${total}`,
  selected: (count: number) => `${count} selected`,
};
export type DataTableLabels = typeof LABELS;

export type DataTableProps<Row> = {
  columns: DataTableColumn<Row>[];
  data: Row[];
  /** A steady id for each row. */
  rowKey: (row: Row) => string;
  /** Shows a search box above the table. */
  searchable?: boolean;
  /** Adds a checkbox to each row. */
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (selected: string[]) => void;
  /** Rows on a page. Without it every row is shown. */
  pageSize?: number;
  /** The words of the table itself, to translate. */
  labels?: Partial<DataTableLabels>;
  /** Line roughness, how many strokes are drawn. Default 3. */
  rough?: 1 | 2 | 3;
  className?: string;
};

type Sort = { key: string; down: boolean } | null;

/** A table that sorts, searches, selects and turns pages, all in the browser. */
export function DataTable<Row>({
  columns,
  data,
  rowKey,
  searchable,
  selectable,
  selected: controlled,
  onSelectedChange,
  pageSize,
  labels,
  rough,
  className,
}: DataTableProps<Row>) {
  const t = { ...LABELS, ...labels };
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<Sort>(null);
  const [wanted, setPage] = useState(0);
  const [inner, setInner] = useState<string[]>([]);
  const selected = controlled ?? inner;
  const select = (next: string[]) => {
    setInner(next);
    onSelectedChange?.(next);
  };

  const read = (column: DataTableColumn<Row>, row: Row) =>
    column.value ? column.value(row) : (row as Record<string, string | number>)[column.key];
  const needle = query.trim().toLocaleLowerCase();
  const found = needle
    ? data.filter((row) =>
        columns.some((column) => String(read(column, row)).toLocaleLowerCase().includes(needle)),
      )
    : data;
  const by = sort && columns.find(({ key }) => key === sort.key);
  const rows = by
    ? found.toSorted((a, b) => {
        const [x, y] = [read(by, a), read(by, b)];
        const order =
          typeof x === 'number' && typeof y === 'number'
            ? x - y
            : String(x).localeCompare(String(y), undefined, { numeric: true });
        return sort.down ? -order : order;
      })
    : found;

  const size = pageSize ?? Math.max(rows.length, 1);
  const last = Math.max(Math.ceil(rows.length / size) - 1, 0);
  // rows can go away while a later page is open
  const page = Math.min(wanted, last);
  const shown = rows.slice(page * size, (page + 1) * size);
  const foundKeys = rows.map(rowKey);
  const picked = foundKeys.filter((key) => selected.includes(key));

  // up, down, then back to the order the data came in
  const turn = (key: string) => {
    setPage(0);
    setSort(sort?.key !== key ? { key, down: false } : sort.down ? null : { key, down: true });
  };

  return (
    <div className={cx('sk-data-table', className)} data-rough={rough}>
      {searchable && (
        <InputGroup className="sk-data-table__search">
          <InputAddon>
            <SearchIcon aria-hidden="true" />
          </InputAddon>
          <Input
            type="search"
            aria-label={t.search}
            placeholder={t.search}
            value={query}
            onValueChange={(value) => {
              setQuery(value);
              setPage(0);
            }}
          />
        </InputGroup>
      )}
      <Table rough={rough}>
        <TableHeader>
          <TableRow>
            {selectable && (
              <TableHead className="sk-data-table__check">
                <Checkbox
                  aria-label={t.selectAll}
                  checked={rows.length > 0 && picked.length === rows.length}
                  indeterminate={picked.length > 0 && picked.length < rows.length}
                  onCheckedChange={(on) =>
                    select([
                      ...selected.filter((key) => !foundKeys.includes(key)),
                      ...(on ? foundKeys : []),
                    ])
                  }
                />
              </TableHead>
            )}
            {columns.map(({ key, header, sortable, align }) => {
              const active = sort?.key === key ? sort : null;
              const Icon = active ? ArrowDownWideNarrowIcon : ArrowUpDownIcon;
              return (
                <TableHead
                  key={key}
                  data-align={align}
                  aria-sort={active ? (active.down ? 'descending' : 'ascending') : undefined}
                >
                  {sortable ? (
                    <Button
                      size="sm"
                      variant={active ? 'secondary' : 'outline'}
                      rough={rough}
                      className="sk-data-table__sort"
                      data-sort={active ? (active.down ? 'down' : 'up') : undefined}
                      onClick={() => turn(key)}
                    >
                      {header}
                      <Icon aria-hidden="true" />
                    </Button>
                  ) : (
                    header
                  )}
                </TableHead>
              );
            })}
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((row) => {
            const id = rowKey(row);
            return (
              <TableRow key={id}>
                {selectable && (
                  <TableCell className="sk-data-table__check">
                    <Checkbox
                      aria-label={`${t.selectRow} ${read(columns[0], row)}`}
                      checked={selected.includes(id)}
                      onCheckedChange={(on) =>
                        select(on ? [...selected, id] : selected.filter((key) => key !== id))
                      }
                    />
                  </TableCell>
                )}
                {columns.map((column) => (
                  <TableCell key={column.key} data-align={column.align}>
                    {column.cell ? column.cell(row) : read(column, row)}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
          {shown.length === 0 && (
            <TableRow className="sk-data-table__empty">
              <TableCell colSpan={columns.length + (selectable ? 1 : 0)}>{t.empty}</TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      {(pageSize || selectable) && (
        <div className="sk-data-table__footer">
          <span role="status">
            {selectable && selected.length > 0
              ? t.selected(selected.length)
              : t.range(rows.length ? page * size + 1 : 0, page * size + shown.length, rows.length)}
          </span>
          {pageSize && (
            <span className="sk-data-table__pages">
              <Button
                size="sm"
                rough={rough}
                aria-label={t.previous}
                disabled={page === 0}
                focusableWhenDisabled
                onClick={() => setPage(page - 1)}
              >
                <ChevronLeftIcon aria-hidden="true" />
              </Button>
              <Button
                size="sm"
                rough={rough}
                aria-label={t.next}
                disabled={page === last}
                focusableWhenDisabled
                onClick={() => setPage(page + 1)}
              >
                <ChevronRightIcon aria-hidden="true" />
              </Button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
