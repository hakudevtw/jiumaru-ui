import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Example from '../../docs/examples/alert/basic';

const meta = { title: 'Alert', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText('Payment failed')).toBeVisible();
  },
};
