import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@jiumaru-ui/react';

const meta = {
  title: 'Card',
  component: Card,
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  render: (args) => (
    <Card {...args} style={{ maxWidth: 380 }}>
      <CardTitle>週末市集</CardTitle>
      <CardDescription>星期六下午兩點，公園東側入口。</CardDescription>
    </Card>
  ),
} satisfies Meta<typeof Card>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('heading', { name: '週末市集' })).toBeVisible();
  },
};

export const Parts: Story = {
  render: (args) => (
    <Card {...args} style={{ maxWidth: 380 }}>
      <CardHeader>
        <CardTitle>週末市集</CardTitle>
        <CardDescription>星期六下午兩點。</CardDescription>
        <CardAction>新</CardAction>
      </CardHeader>
      <CardFooter>參加</CardFooter>
    </Card>
  ),
  play: async ({ canvas }) => {
    const title = canvas.getByRole('heading', { name: '週末市集' }).getBoundingClientRect();
    const action = canvas.getByText('新').getBoundingClientRect();
    await expect(action.left).toBeGreaterThan(title.left);
    await expect(action.top).toBeLessThan(title.bottom);
  },
};
