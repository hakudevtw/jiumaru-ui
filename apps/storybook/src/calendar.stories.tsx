import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import { Calendar, type DateRange } from '@jiumaru-ui/react';

const labels = { locale: 'zh-TW', previousLabel: '上個月', nextLabel: '下個月' };

function Single() {
  const [day, setDay] = useState<Date>();
  return (
    <Calendar
      {...labels}
      mode="single"
      defaultMonth={new Date(2027, 0)}
      today={new Date(2027, 0, 5)}
      selected={day}
      onSelect={setDay}
    />
  );
}
function Range({ numberOfMonths }: { numberOfMonths?: number }) {
  const [range, setRange] = useState<DateRange | undefined>({
    from: new Date(2027, 0, 13),
    to: new Date(2027, 0, 18),
  });
  return (
    <Calendar
      {...labels}
      numberOfMonths={numberOfMonths}
      mode="range"
      selected={range}
      onSelect={setRange}
    />
  );
}

const meta = { title: 'Calendar', render: () => <Single /> } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('grid')).toHaveAccessibleName('2027年1月');
    // the 2nd is a Saturday and the 3rd a Sunday; the names above them match
    const color = (el: Element) => getComputedStyle(el).color;
    const [sat, sun, mon] = [2, 3, 4].map((d) =>
      color(canvas.getByRole('button', { name: new RegExp(`1月${d}日`) })),
    );
    await expect(new Set([sat, sun, mon]).size).toBe(3);
    await expect(color(canvas.getByText('六'))).toBe(sat);
    await expect(color(canvas.getByText('日'))).toBe(sun);
    const day = canvas.getByRole('button', { name: /2027年1月12日/ });
    await userEvent.click(day);
    const cell = day.closest('td')!;
    await expect(cell).toHaveAttribute('aria-selected', 'true');
    await expect(getComputedStyle(cell, '::after').maskImage).toContain('url(');
    // the focus moves by day, and into the next month
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('button', { name: /1月13日/ })).toHaveFocus();
    const next = canvas.getByRole('button', { name: '下個月' });
    await userEvent.click(next);
    await expect(canvas.getByRole('grid')).toHaveAccessibleName('2027年2月');
    // the same button is still there to press again
    await expect(canvas.getByRole('button', { name: '下個月' })).toBe(next);
  },
};

export const Dates: Story = {
  render: () => <Range />,
  play: async ({ canvas }) => {
    const part = (day: number) =>
      canvas.getByRole('button', { name: new RegExp(`1月${day}日`) }).closest('td')!.dataset.range;
    await expect([13, 14, 18, 19].map(part)).toEqual(['start', 'middle', 'end', undefined]);
    // the 16th ends a week in the middle of the range: the capsule stays open there
    const line = (day: number) =>
      getComputedStyle(
        canvas.getByRole('button', { name: new RegExp(`1月${day}日`) }).closest('td')!,
        '::after',
      ).maskImage;
    await expect(line(16)).toBe(line(14));
    await expect(new Set([13, 16, 18].map(line)).size).toBe(3);
    // a complete range is not stretched: the third press starts over, the fourth ends it
    const press = (day: number) =>
      userEvent.click(canvas.getByRole('button', { name: new RegExp(`1月${day}日`) }));
    await press(20);
    await expect([13, 18, 20].map((day) => part(day))).toEqual([undefined, undefined, undefined]);
    await press(22);
    await expect([13, 20, 21, 22].map(part)).toEqual([undefined, 'start', 'middle', 'end']);
    // ended before it began, the two change places
    await press(15);
    await press(12);
    await expect([12, 15].map(part)).toEqual(['start', 'end']);
  },
};

export const YearAndMonth: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: '2027年1月' });
    await userEvent.click(button);
    // the lists take the place of the days, with the years first
    await expect(canvas.queryByRole('grid')).toBeNull();
    const [years, months] = canvas.getAllByRole('listbox');
    await expect(within(years).getByRole('option', { selected: true })).toHaveFocus();
    await userEvent.click(within(years).getByRole('option', { name: '1998年' }));
    await userEvent.click(within(months).getByRole('option', { name: '6月' }));
    await expect(canvas.getByRole('grid')).toHaveAccessibleName('1998年6月');
    await expect(button).toHaveFocus();
    // by keyboard, and Escape only closes the lists
    await userEvent.keyboard('{Enter}{ArrowDown}{Enter}{Escape}');
    await expect(canvas.getByRole('grid')).toHaveAccessibleName('1999年6月');
  },
};

export const TwoMonths: Story = {
  render: () => <Range numberOfMonths={2} />,
  play: async ({ canvas, canvasElement }) => {
    const wide = innerWidth > 660;
    await expect(canvas.getAllByRole('grid')).toHaveLength(wide ? 2 : 1);
    // side by side, no day is shown twice
    const outside = [...canvasElement.querySelectorAll('td[data-outside] button')];
    await expect(outside.length > 0).toBe(!wide);
  },
};
