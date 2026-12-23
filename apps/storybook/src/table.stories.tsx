import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; rows: number; caption: string };

const meta = {
  title: 'Table',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    rows: { control: { type: 'range', min: 1, max: 8 } },
    caption: { control: 'text' },
  },
  args: { rough: 3, rows: 3, caption: '週末市集的攤位' },
  render: ({ rough, rows, caption }) => (
    <Table rough={rough}>
      <TableCaption>{caption}</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>攤位</TableHead>
          <TableHead>內容</TableHead>
          <TableHead>費用</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {Array.from({ length: rows }, (_, i) => (
          <TableRow key={i}>
            <TableCell>A{i + 1}</TableCell>
            <TableCell>手作明信片</TableCell>
            <TableCell>{200 + i * 50}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getAllByRole('row')).toHaveLength(4);
    // without the drawing the line would be a solid bar
    const line = getComputedStyle(canvas.getAllByRole('row')[0], '::after');
    await expect(line.maskImage).toContain('url(');
    const x = (cells: HTMLElement[]) => cells.map((cell) => cell.getBoundingClientRect().x);
    await expect(x(canvas.getAllByRole('cell').slice(0, 3))).toEqual(
      x(canvas.getAllByRole('columnheader')),
    );
  },
};

export const WithFooter: Story = {
  render: () => (
    <Table>
      <TableBody>
        <TableRow>
          <TableCell>貼紙</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>合計</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
  play: async ({ canvas }) => {
    const [body] = canvas.getAllByRole('row');
    await expect(getComputedStyle(body, '::after').maskImage).toContain('url(');
  },
};
