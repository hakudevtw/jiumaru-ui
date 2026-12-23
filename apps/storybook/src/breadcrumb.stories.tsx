import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@jiumaru-ui/react';

type Args = { separator: string; collapsed: boolean };

const meta = {
  title: 'Breadcrumb',
  argTypes: { separator: { control: 'text' }, collapsed: { control: 'boolean' } },
  args: { separator: '', collapsed: false },
  render: ({ separator, collapsed }) => (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#home">首頁</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator>{separator || undefined}</BreadcrumbSeparator>
        <BreadcrumbItem>
          {collapsed ? (
            <BreadcrumbEllipsis />
          ) : (
            <BreadcrumbLink render={<a href="#works" data-router="" />}>作品</BreadcrumbLink>
          )}
        </BreadcrumbItem>
        <BreadcrumbSeparator>{separator || undefined}</BreadcrumbSeparator>
        <BreadcrumbItem>
          <BreadcrumbPage>週末市集</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('週末市集')).toHaveAttribute('aria-current', 'page');
    const custom = canvas.getByRole('link', { name: '作品' });
    await expect(custom).toHaveAttribute('data-router');
    await expect(custom).toHaveClass('sk-breadcrumb__link');
  },
};
