import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { DatePicker, Label } from '@jiumaru-ui/react';

type Args = { rough: 1 | 2 | 3; disabled: boolean };
const meta = {
  title: 'DatePicker',
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  args: { rough: 3, disabled: false },
  render: (args) => (
    <div style={{ maxWidth: 260 }}>
      <Label htmlFor="day">擺攤日期</Label>
      <DatePicker
        {...args}
        id="day"
        placeholder="選擇日期"
        locale="zh-TW"
        previousLabel="上個月"
        nextLabel="下個月"
      />
    </div>
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const field = canvas.getByRole('button', { name: '擺攤日期' });
    await expect(field).toHaveAccessibleDescription('選擇日期');
    // a font that arrives in between would move the field too
    await document.fonts.ready;
    const top = field.getBoundingClientRect().top;
    await userEvent.click(field);
    await screen.findByRole('grid');
    await expect(field.getBoundingClientRect().top).toBe(top);
    const calendar = document.querySelector('.sk-calendar')!;
    await waitFor(() =>
      expect(calendar.getBoundingClientRect().width).toBeCloseTo(
        field.getBoundingClientRect().width,
        0,
      ),
    );
    // the calendar opens with the keyboard already on a day
    await waitFor(() => expect(document.activeElement?.closest('td')).not.toBeNull());
    const [fifteenth] = screen.getAllByRole('button', { name: /月15日/ });
    await userEvent.click(fifteenth);
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
    await expect(field).toHaveTextContent(/月15日/);
    await waitFor(() => expect(field).toHaveFocus());
  },
};

export const AlignStart: Story = {
  render: () => (
    // narrower than the calendar, with room on both sides of it
    <div style={{ width: 200, marginInlineStart: 80 }}>
      <Label htmlFor="start">擺攤日期</Label>
      <DatePicker id="start" align="start" />
    </div>
  ),
  play: async ({ canvas }) => {
    const field = canvas.getByRole('button', { name: '擺攤日期' });
    await userEvent.click(field);
    await screen.findByRole('grid');
    const calendar = document.querySelector('.sk-calendar')!;
    await waitFor(() =>
      expect(calendar.getBoundingClientRect().left).toBeCloseTo(
        field.getBoundingClientRect().left,
        0,
      ),
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('grid')).toBeNull());
  },
};
