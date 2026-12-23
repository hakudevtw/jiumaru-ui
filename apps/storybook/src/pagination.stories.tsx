import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent } from 'storybook/test';
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@jiumaru-ui/react';

type Args = { pages: number; rough: 1 | 2 | 3 };

function Demo({ pages, rough }: Args) {
  const [page, setPage] = useState(1);
  const go = (next: number) => () => setPage(next);
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            render={<button type="button" />}
            disabled={page === 1}
            onClick={go(page - 1)}
          />
        </PaginationItem>
        {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
          <PaginationItem key={n}>
            <PaginationLink
              render={<button type="button" />}
              rough={rough}
              isActive={n === page}
              onClick={go(n)}
            >
              {n}
            </PaginationLink>
          </PaginationItem>
        ))}
        <PaginationItem>
          <PaginationEllipsis />
        </PaginationItem>
        <PaginationItem>
          <PaginationNext
            render={<button type="button" />}
            disabled={page === pages}
            onClick={go(page + 1)}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

const meta = {
  title: 'Pagination',
  component: Demo,
  argTypes: {
    pages: { control: { type: 'range', min: 1, max: 9 } },
    rough: { control: 'inline-radio', options: [1, 2, 3] },
  },
  args: { pages: 3, rough: 3 },
} satisfies Meta<typeof Demo>;
export default meta;

type Story = StoryObj<typeof meta>;

export const ChangesPage: Story = {
  play: async ({ canvas }) => {
    const previous = canvas.getByRole('button', { name: 'Previous page' });
    await expect(previous).toBeDisabled();
    await userEvent.click(canvas.getByRole('button', { name: 'Next page' }));
    await expect(canvas.getByRole('button', { name: '2' })).toHaveAttribute('aria-current', 'page');
    await expect(previous).toBeEnabled();
  },
};
