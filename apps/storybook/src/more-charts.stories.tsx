import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor } from 'storybook/test';
import {
  AreaChart,
  BarChart,
  DonutChart,
  PieChart,
  RadialChart,
  ScatterChart,
  Sparkline,
} from '@jiumaru-ui/chart';

const meta = { title: 'More charts' } satisfies Meta;
export default meta;
type Story = StoryObj;

const months = [
  { month: '一月', tea: 120, coffee: 60 },
  { month: '二月', tea: 180, coffee: 90 },
  { month: '三月', tea: 160, coffee: null },
  { month: '四月', tea: 220, coffee: 80 },
  { month: '五月', tea: 260, coffee: 140 },
];
const series = [
  { key: 'tea' as const, label: '紅茶' },
  { key: 'coffee' as const, label: '咖啡' },
];

export const Area: Story = {
  render: () => <AreaChart aria-label="總共賣了幾杯" data={months} x="month" series={series} />,
  play: async ({ canvas, canvasElement }) => {
    // two unbroken parts in each of the two series, and a line for each stretch and each side
    await expect(canvasElement.querySelectorAll('.sk-chart__plot > .sk-chart__fill')).toHaveLength(
      4,
    );
    await expect(canvasElement.querySelectorAll('.sk-chart__line')).toHaveLength(12);
    await userEvent.tab();
    await expect(canvas.getByRole('img', { name: '一月: 紅茶 120, 咖啡 60' })).toHaveFocus();
  },
};

export const BarExtras: Story = {
  render: () => (
    <>
      <BarChart
        values
        highlight="五月"
        aria-label="長條"
        data={months}
        x="month"
        series={[{ key: 'tea', label: '紅茶', look: 'solid' }]}
      />
      <BarChart values stacked aria-label="堆疊" data={months} x="month" series={series} />
      <BarChart values horizontal aria-label="橫的" data={months} x="month" series={series} />
      <BarChart
        values
        aria-label="有負數"
        data={[
          { name: '甲', n: 5 },
          { name: '乙', n: -3 },
        ]}
        x="name"
        series={[{ key: 'n', label: '增減' }]}
      />
    </>
  ),
  play: async ({ canvasElement }) => {
    const [plain, stacked] = canvasElement.querySelectorAll('.sk-chart');
    const text = (chart: Element) =>
      [...chart.querySelectorAll('.sk-chart__value')].map((value) => value.textContent);
    await expect(text(plain)).toEqual(['120', '180', '160', '220', '260']);
    await expect(text(stacked)).toEqual(['180', '270', '160', '300', '400']);
  },
};

const people = [
  { who: '甲', sleep: 6, score: 62, team: '早班' },
  { who: '乙', sleep: 8, score: 85, team: '晚班' },
  { who: '丙', sleep: 7, score: 70, team: '早班' },
  { who: '丁', sleep: 5, score: null, team: '晚班' },
];
export const Scatter: Story = {
  render: () => (
    <ScatterChart
      aria-label="睡眠和分數"
      data={people}
      x="sleep"
      y="score"
      xLabel="睡眠"
      yLabel="分數"
      name="who"
      group="team"
    />
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.sk-chart__spot')).toHaveLength(3);
    await userEvent.tab();
    await expect(canvas.getByRole('img', { name: '甲, 早班, 睡眠 6, 分數 62' })).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(canvas.getByRole('img', { name: '丙, 早班, 睡眠 7, 分數 70' })).toHaveFocus();
    await waitFor(() =>
      expect(document.querySelector('.sk-chart__tooltip')).toHaveTextContent('丙 · 早班'),
    );
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(document.querySelector('.sk-chart__tooltip')).toBeNull());
  },
};

const costs = [
  { item: '房租', cost: 400 },
  { item: '吃飯', cost: 250 },
  { item: '交通', cost: 150 },
  { item: '玩', cost: 120 },
  { item: '其他', cost: 80 },
  { item: '沒花', cost: 0 },
];
export const Round: Story = {
  render: () => (
    <>
      <PieChart aria-label="花費" data={costs} name="item" value="cost" />
      <DonutChart aria-label="花費" data={costs} name="item" value="cost" show="value">
        <b>1,000</b>
      </DonutChart>
      <PieChart aria-label="只有一項" data={costs.slice(0, 1)} name="item" value="cost" />
      <PieChart aria-label="沒有資料" data={[]} name="item" value="cost" />
      <RadialChart value={0} label="還沒開始" />
      <RadialChart value={72} label="存錢" />
      <RadialChart value={3} max={3} label="做完" />
    </>
  ),
  play: async ({ canvas, canvasElement }) => {
    const [pie] = canvasElement.querySelectorAll('.sk-pie');
    await expect(pie.querySelectorAll('.sk-pie__slice')).toHaveLength(5);
    const names = [...pie.querySelectorAll('li')];
    await expect(names.map((name) => name.textContent)).toEqual([
      '房租40%',
      '吃飯25%',
      '交通15%',
      '玩12%',
      '其他8%',
      '沒花0%',
    ]);
    await userEvent.hover(names[1]);
    await expect(pie.querySelectorAll('[data-active].sk-pie__slice')).toHaveLength(1);
    await expect(canvas.getByRole('meter', { name: '存錢' })).toHaveAttribute(
      'aria-valuetext',
      '72%',
    );
  },
};

export const Inside: Story = {
  render: () => (
    <>
      <PieChart
        inside
        aria-label="花費"
        data={[...costs.slice(0, 5), { item: '一點點', cost: 20 }]}
        name="item"
        value="cost"
      />
      <DonutChart inside aria-label="只有一項" data={costs.slice(0, 1)} name="item" value="cost" />
    </>
  ),
  play: async ({ canvasElement }) => {
    const [pie, whole] = canvasElement.querySelectorAll('.sk-pie');
    const written = [...pie.querySelectorAll('.sk-pie__number')].map((n) => n.textContent);
    await expect(written).toEqual(['39%', '25%', '15%', '12%', '8%']);
    // the one without room keeps its number in the list
    await expect(pie.querySelectorAll('li > b:not([data-inside])')).toHaveLength(1);
    await expect(whole.querySelector('.sk-pie__number')).toHaveTextContent('100%');
  },
};

export const Rough: Story = {
  render: () => (
    <>
      {([1, 2, 3] as const).map((rough) => (
        <div key={rough}>
          <AreaChart
            rough={rough}
            aria-label={`面積 ${rough}`}
            data={months}
            x="month"
            series={series.slice(0, 1)}
          />
          <RadialChart rough={rough} value={72} label={`環形 ${rough}`} />
        </div>
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    const looks = [...canvasElement.querySelectorAll('.sk-chart__plot > .sk-chart__fill')];
    await expect(looks.map((fill) => fill.getAttribute('data-look'))).toEqual([
      'plain',
      'inverse',
      'grid',
    ]);
  },
};

export const Small: Story = {
  render: () => (
    <p>
      本週 128 <Sparkline aria-label="一週的走勢" data={[80, 95, 70, null, 110, 105, 128]} />
    </p>
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('img', { name: '一週的走勢' })).toBeVisible();
    await expect(canvasElement.querySelectorAll('.sk-chart__line')).toHaveLength(4);
  },
};
