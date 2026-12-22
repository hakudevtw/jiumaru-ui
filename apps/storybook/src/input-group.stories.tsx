import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import Example from '../../docs/examples/input-group/basic';

const meta = { title: 'Input Group', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Website' }), 'a.com');
    await expect(canvas.getByRole('textbox', { name: 'Website' })).toHaveValue('a.com');
  },
};
