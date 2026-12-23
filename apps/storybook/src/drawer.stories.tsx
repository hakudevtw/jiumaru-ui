import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from '@tegaki-ui/react';

type Args = {
  rough: 1 | 2 | 3;
  showClose: boolean;
  swipeDirection: 'down' | 'up' | 'left' | 'right';
};

const meta = {
  title: 'Drawer',
  args: { rough: 3, showClose: true, swipeDirection: 'down' },
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    showClose: { control: 'boolean' },
    swipeDirection: { control: 'inline-radio', options: ['down', 'up', 'left', 'right'] },
  },
  render: ({ rough, showClose, swipeDirection }) => (
    <Drawer swipeDirection={swipeDirection}>
      <DrawerTrigger render={<Button rough={rough} />}>打開抽屜</DrawerTrigger>
      <DrawerContent rough={rough} showClose={showClose}>
        <DrawerTitle>購物車</DrawerTitle>
        <DrawerDescription>拖回去可以關掉。</DrawerDescription>
      </DrawerContent>
    </Drawer>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OpensFromTheBottom: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '打開抽屜' }));
    const drawer = await screen.findByRole('dialog', { name: '購物車' });
    // the slide can take more than the default second on a busy machine
    await waitFor(
      () => expect(Math.round(drawer.getBoundingClientRect().bottom)).toBe(window.innerHeight),
      { timeout: 5000 },
    );
    await expect(Math.round(drawer.getBoundingClientRect().width)).toBe(window.innerWidth);
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  },
};

const opensFrom = (
  swipeDirection: Args['swipeDirection'],
  edge: 'top' | 'left' | 'right',
): Story => ({
  args: { swipeDirection },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '打開抽屜' }));
    const drawer = await screen.findByRole('dialog', { name: '購物車' });
    await waitFor(
      () =>
        expect(Math.round(drawer.getBoundingClientRect()[edge])).toBe(
          edge === 'right' ? window.innerWidth : 0,
        ),
      { timeout: 5000 },
    );
    await userEvent.click(screen.getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(drawer).not.toBeInTheDocument());
  },
});
export const OpensFromTheTop = opensFrom('up', 'top');
export const OpensFromTheLeft = opensFrom('left', 'left');
export const OpensFromTheRight = opensFrom('right', 'right');
