import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { Button, Tooltip, TooltipContent, TooltipTrigger } from '@jiumaru-ui/react';

const meta = {
  title: 'Tooltip',
  component: TooltipContent,
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    side: { control: 'inline-radio', options: ['top', 'bottom', 'left', 'right'] },
    align: { control: 'inline-radio', options: ['start', 'center', 'end'] },
    sideOffset: { control: 'number' },
    alignOffset: { control: 'number' },
    collisionPadding: { control: 'number' },
    arrowPadding: { control: 'number' },
    collisionAvoidance: { control: 'object' },
    sticky: { control: 'boolean' },
    positionMethod: { control: 'inline-radio', options: ['absolute', 'fixed'] },
  },
  args: { side: 'top', align: 'center', sideOffset: 12 },
  render: (args) => (
    <div style={{ padding: '80px 180px' }}>
      <Tooltip>
        <TooltipTrigger delay={0} render={<Button />}>
          儲存
        </TooltipTrigger>
        <TooltipContent {...args}>儲存到雲端</TooltipContent>
      </Tooltip>
    </div>
  ),
} satisfies Meta<typeof TooltipContent>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await userEvent.hover(canvas.getByRole('button', { name: '儲存' }));
    // re-query on each retry: a rerun can still hold the previous story's popup for a moment
    await waitFor(() => expect(screen.getByText('儲存到雲端')).toBeVisible());
  },
};

/** No room on the left, so Base UI flips it and the tail follows. */
export const FlipsAtEdge: Story = {
  args: { side: 'left' },
  parameters: { layout: 'fullscreen' },
  render: (args) => (
    <Tooltip defaultOpen>
      <TooltipTrigger render={<Button />}>儲存</TooltipTrigger>
      <TooltipContent {...args}>儲存到雲端</TooltipContent>
    </Tooltip>
  ),
  play: async () => {
    await waitFor(async () => {
      const tip = screen.getByText('儲存到雲端');
      await expect(tip).toHaveAttribute('data-side', 'right');
      await expect(tip.querySelector('.sk-tooltip__arrow')).toHaveAttribute('data-side', 'right');
    });
  },
};
