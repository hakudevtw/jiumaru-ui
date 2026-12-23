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
import { Fragment, useState } from 'react';

const LAST = 10;

/** The first, the last, and the ones around the current page. */
const shown = (page: number) => {
  const start = Math.min(Math.max(page - 1, 1), LAST - 2);
  return [...new Set([1, start, start + 1, start + 2, LAST])];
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
        {shown(page).map((n, i, all) => (
          <Fragment key={n}>
            {i > 0 && n - all[i - 1] > 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink {...go(n)} isActive={n === page}>
                {n}
              </PaginationLink>
            </PaginationItem>
          </Fragment>
        ))}
        <PaginationItem>
          <PaginationNext {...go(page + 1)} disabled={page === LAST} aria-label="Next page" />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
