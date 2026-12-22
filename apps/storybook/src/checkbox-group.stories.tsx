import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import Example from '../../docs/examples/checkbox-group/basic';

const meta = { title: 'Checkbox Group', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('checkbox', { name: 'corn' }));
    await expect(canvas.getByRole('checkbox', { name: 'corn' })).toBeChecked();
  },
};
