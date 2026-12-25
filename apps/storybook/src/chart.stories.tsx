import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, screen, userEvent, waitFor } from 'storybook/test';
import { BarChart, LineChart } from '@jiumaru-ui/chart';

const data = [
  { month: '一月', tea: 120, coffee: 220 },
  { month: '二月', tea: 180, coffee: null },
  { month: '三月', tea: 160, coffee: 260 },
  { month: '四月', tea: -50, coffee: 180 },
];
const series = [
  { key: 'tea' as const, label: '紅茶' },
  { key: 'coffee' as const, label: '咖啡' },
];

type Args = { rough: 1 | 2 | 3 };
const meta = {
  title: 'Chart',
  argTypes: { rough: { control: 'inline-radio', options: [1, 2, 3] } },
  args: { rough: 3 },
  render: ({ rough }) => (
    <BarChart aria-label="每個月賣了幾杯" data={data} x="month" series={series} rough={rough} />
  ),
} satisfies Meta<Args>;
export default meta;
type Story = StoryObj<Args>;

export const Bars: Story = {
  play: async ({ canvas, canvasElement }) => {
    // a missing value draws nothing, and one below 0 hangs from the axis
    await expect(canvasElement.querySelectorAll('.sk-chart__slot > .sk-bar')).toHaveLength(7);
    await expect(canvasElement.querySelectorAll('[data-below]')).toHaveLength(1);
    await userEvent.tab();
    await expect(canvas.getByRole('img', { name: '一月: 紅茶 120, 咖啡 220' })).toHaveFocus();
    await waitFor(() => expect(document.querySelector('.sk-chart__tooltip')).toBeVisible());
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('img', { name: '二月: 紅茶 180, 咖啡 –' })).toHaveFocus();
    await waitFor(() =>
      expect(document.querySelector('.sk-chart__tooltip')).toHaveTextContent('二月'),
    );
    await userEvent.keyboard('{End}{ArrowRight}');
    await expect(canvas.getByRole('img', { name: '四月: 紅茶 -50, 咖啡 180' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(document.querySelector('.sk-chart__tooltip')).toBeNull());
  },
};

export const Lines: Story = {
  render: () => <LineChart aria-label="每個月賣了幾杯" data={data} x="month" series={series} />,
  play: async ({ canvas, canvasElement }) => {
    // the gap takes away the two stretches next to it
    await expect(canvasElement.querySelectorAll('.sk-chart__line')).toHaveLength(4);
    await userEvent.hover(canvas.getByRole('img', { name: /^三月/ }));
    await waitFor(() => expect(screen.getAllByText('三月')).toHaveLength(2));
  },
};

export const NoData: Story = {
  render: () => <LineChart aria-label="還沒有資料" data={[]} x="month" series={series} />,
};

export const TargetAndNames: Story = {
  render: () => (
    <>
      <BarChart
        aria-label="長條"
        data={data}
        x="month"
        series={series}
        target={{ value: 300, label: '目標' }}
      />
      <BarChart
        horizontal
        aria-label="橫的長條"
        data={data}
        x="month"
        series={series}
        target={{ value: 200, label: '平均' }}
      />
      <LineChart aria-label="折線" data={data} x="month" series={series} names="end" />
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    // above all of the values, so the scale had to grow
    await expect(canvas.getByText('目標 300')).toBeVisible();
    await expect(canvas.getByText('平均 200')).toBeVisible();
    const [, , lines] = canvasElement.querySelectorAll('.sk-chart');
    await expect(lines.querySelector('.sk-chart__legend')).toBeNull();
    const names = [...lines.querySelectorAll('.sk-chart__ends > span')];
    await expect(names.map((name) => name.textContent)).toEqual(['咖啡', '紅茶']);
  },
};
