'use client';
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@tegaki-ui/react';
import { useState } from 'react';

const PAGES = [1, 2, 3];

export default function Example() {
  const [page, setPage] = useState(1);
  // when each page has its own address, pass href instead
  const go = (to: number) => ({
    render: <button type="button" />,
    onClick: () => setPage(Math.min(3, Math.max(1, to))),
  });
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious {...go(page - 1)} disabled={page === 1} aria-label="Previous page" />
        </PaginationItem>
        {PAGES.map((n) => (
          <PaginationItem key={n}>
            <PaginationLink {...go(n)} isActive={n === page}>
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationNext {...go(page + 1)} disabled={page === 3} aria-label="Next page" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
