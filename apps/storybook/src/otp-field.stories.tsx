import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import Example from '../../docs/examples/otp-field/basic';

const meta = { title: 'OTP Field', component: Example } satisfies Meta<typeof Example>;
export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getAllByRole('textbox')[0]);
    await userEvent.keyboard('123');
    await expect(canvas.getAllByRole('textbox')[2]).toHaveValue('3');
  },
};
