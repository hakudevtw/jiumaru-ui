import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import Example from '../../docs/examples/collapsible/basic';

const meta = { title: 'Collapsible', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Order details' }));
    await expect(await canvas.findByText('2 stickers, 1 postcard.')).toBeInTheDocument();
  },
};
