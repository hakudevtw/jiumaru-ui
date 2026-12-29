import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import {
  Button,
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
  type PopoverContentProps,
} from '@jiumaru-ui/react';

type Args = PopoverContentProps & { modal: boolean; openOnHover: boolean; delay: number };

const meta = {
  title: 'Popover',
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    sideOffset: { control: 'number' },
    alignOffset: { control: 'number' },
    collisionPadding: { control: 'number' },
    collisionAvoidance: { control: 'object' },
    sticky: { control: 'boolean' },
    positionMethod: { control: 'inline-radio', options: ['absolute', 'fixed'] },
    modal: { control: 'boolean' },
    openOnHover: { control: 'boolean' },
    delay: { control: 'number' },
  },
  args: { side: 'bottom', align: 'center', sideOffset: 16, modal: false, openOnHover: false },
  render: ({ modal, openOnHover, delay, ...args }) => (
    <div style={{ padding: '40px 160px 180px' }}>
      <Popover modal={modal}>
        <PopoverTrigger openOnHover={openOnHover} delay={delay} render={<Button />}>
          通知
        </PopoverTrigger>
        <PopoverContent {...args}>
          <PopoverTitle>通知</PopoverTitle>
          <PopoverDescription>目前沒有新通知。</PopoverDescription>
          <PopoverClose render={<Button size="sm" />}>知道了</PopoverClose>
        </PopoverContent>
      </Popover>
    </div>
  ),
} satisfies Meta<Args>;
export default meta;

type Story = StoryObj<Args>;

export const OpensAndCloses: Story = {
  args: { align: 'start', rough: 2 },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: '通知' }));
    const popup = await screen.findByRole('dialog', { name: '通知' });
    await waitFor(() => expect(popup).toBeVisible());
    await expect(popup).toHaveAttribute('data-side', 'bottom');
    await expect(popup).toHaveAttribute('data-align', 'start');
    await expect(popup).toHaveAttribute('data-rough', '2');
    // it points at the middle of its button, though the popover lines up with the button's left edge
    const middle = (el: Element) => {
      const { left, width } = el.getBoundingClientRect();
      return left + width / 2;
    };
    const arrow = popup.querySelector('.sk-popover__arrow')!;
    const button = canvas.getByRole('button', { name: '通知', hidden: true });
    await expect(Math.abs(middle(arrow) - middle(button))).toBeLessThan(1.5);
    await userEvent.click(screen.getByRole('button', { name: '知道了' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  },
};
