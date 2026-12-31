'use client';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@jiumaru-ui/react';
import { useState } from 'react';

const LAST = 10;

const range = (from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);

/** Always seven places: the first and last pages, the current one with a neighbour on each side, and
 * more numbers at either end where an ellipsis would hide nothing. `null` is an ellipsis. */
const shown = (page: number): (number | null)[] => {
  if (page <= 4) return [...range(1, 5), null, LAST];
  if (page >= LAST - 3) return [1, null, ...range(LAST - 4, LAST)];
  return [1, null, page - 1, page, page + 1, null, LAST];
};

export default function Example() {
  const [page, setPage] = useState(1);
  const go = (to: number) => ({ render: <button type="button" />, onClick: () => setPage(to) });
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious {...go(page - 1)} disabled={page === 1} aria-label="Previous page" />
        </PaginationItem>
        {shown(page).map((n, i) => (
          <PaginationItem key={n ?? `gap-${i}`}>
            {n === null ? (
              <PaginationEllipsis />
            ) : (
              <PaginationLink {...go(n)} isActive={n === page}>
                {n}
              </PaginationLink>
            )}
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext {...go(page + 1)} disabled={page === LAST} aria-label="Next page" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
