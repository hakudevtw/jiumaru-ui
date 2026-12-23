import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import Example from '../../docs/examples/meter/basic';

const meta = { title: 'Meter', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('meter', { name: 'Storage used' })).toHaveAttribute(
      'aria-valuenow',
      '72',
    );
    await expect(canvas.getByText('72%')).toBeVisible();
  },
};
