import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Slider } from '@jiumaru-ui/react';

const meta = {
  title: 'Slider',
  component: Slider,
  argTypes: {
    rough: { control: 'inline-radio', options: [1, 2, 3] },
    disabled: { control: 'boolean' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    largeStep: { control: 'number' },
    defaultValue: { control: 'number' },
  },
  args: {
    min: 0,
    max: 100,
    step: 1,
    largeStep: 10,
    disabled: false,
    defaultValue: 40,
    'aria-label': '音量',
  },
  render: (args) => <Slider {...args} style={{ maxWidth: 340 }} />,
} satisfies Meta<typeof Slider>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, canvasElement }) => {
    const slider = canvas.getByRole('slider', { name: '音量' });
    // the line is a solid bar unless the drawing masks it
    const line = getComputedStyle(canvasElement.querySelector('.sk-slider')!, '::before');
    await expect(line.maskImage).toContain('url(');
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(slider).toHaveAttribute('aria-valuenow', '41');
  },
};
export const Disabled: Story = { args: { disabled: true } };
export const Stepped: Story = {
  args: { step: 10 },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('slider', { name: '音量' })).toHaveAttribute(
      'aria-valuenow',
      '50',
    );
  },
};
export const Range: Story = {
  args: {
    defaultValue: [20, 70] as never,
    thumbLabels: ['最低價', '最高價'],
    'aria-label': '價格',
  },
  play: async ({ canvas }) => {
    const low = canvas.getByRole('slider', { name: '最低價' });
    const high = canvas.getByRole('slider', { name: '最高價' });
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    await expect(low).toHaveAttribute('aria-valuenow', '21');
    await userEvent.tab();
    await userEvent.keyboard('{ArrowLeft}');
    await expect(high).toHaveAttribute('aria-valuenow', '69');
  },
};
