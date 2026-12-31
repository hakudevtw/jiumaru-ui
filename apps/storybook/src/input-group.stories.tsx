import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import Example from '../../docs/examples/input-group/basic';

const meta = { title: 'Input Group', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.type(canvas.getByRole('textbox', { name: 'Website' }), 'jiumaru');
    await expect(canvas.getByRole('textbox', { name: 'Website' })).toHaveValue('jiumaru');
    await userEvent.type(canvas.getByRole('textbox', { name: 'Amount' }), 'a1b2');
    await expect(canvas.getByRole('textbox', { name: 'Amount' })).toHaveValue('12');
    await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
    await expect(canvas.getByLabelText('Password', { selector: 'input' })).toHaveAttribute(
      'type',
      'text',
    );
    await userEvent.type(canvas.getByRole('textbox', { name: 'Comment' }), 'hi');
    await expect(canvas.getByText('2 / 120')).toBeVisible();
  },
};
