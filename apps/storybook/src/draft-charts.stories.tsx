import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, within } from 'storybook/test';
import { BarChart, Heatmap, Histogram, LineChart, ParetoChart } from '@jiumaru-ui/chart';
import { Mermaid } from '@jiumaru-ui/mermaid';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@jiumaru-ui/react';

/** Drafts she has not seen: new charts, and ways of getting others out of what there is. */
const meta = { title: '草稿 Draft charts' } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Spread: Story = {
  name: '直方圖',
  render: () => (
    <Histogram
      aria-label="分數分布"
      label="人數"
      bins={5}
      data={[31, 42, 45, 52, 55, 58, 61, 63, 64, 66, 68, 71, 74, 79, 83, 92]}
    />
  ),
};

export const Pareto: Story = {
  name: 'パレート圖',
  render: () => (
    <ParetoChart
      aria-label="客訴原因"
      x="cause"
      value="n"
      labels={['件數', '累積']}
      data={[
        { cause: '延遲', n: 12 },
        { cause: '破損', n: 30 },
        { cause: '寄錯', n: 7 },
        { cause: '其他', n: 3 },
      ]}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('img', { name: '破損: 件數 30, 累積 30' })).toBeInTheDocument();
    await expect(canvas.getByRole('img', { name: '其他: 件數 3, 累積 52' })).toBeInTheDocument();
  },
};

const risks = ['高', '中', '低'].flatMap((chance, i) =>
  ['小', '中', '大'].map((harm, j) => ({ chance, harm, score: (3 - i) * (j + 1) })),
);
const GUESTS = [
  [4, 6, 5, 8, 12, 18, 16],
  [10, 9, 12, 11, 20, 24, 22],
  [3, 5, 4, 7, 15, 21, 9],
];
const visits = ['早上', '下午', '晚上'].flatMap((time, i) =>
  ['一', '二', '三', '四', '五', '六', '日'].map((day, j) => ({ time, day, guests: GUESTS[i][j] })),
);
export const Risk: Story = {
  name: '熱力圖',
  render: () => (
    <div style={{ display: 'grid', gap: 40, maxWidth: 560 }}>
      <Heatmap aria-label="風險矩陣" data={risks} x="harm" y="chance" value="score" />
      <Heatmap
        aria-label="一週客人"
        data={visits}
        x="day"
        y="time"
        value="guests"
        color="var(--sk-info)"
        values={false}
        ends={['少', '多']}
      />
    </div>
  ),
  play: async ({ canvas }) => {
    const table = canvas.getByRole('table', { name: '風險矩陣' });
    await expect(within(table).getAllByRole('cell')).toHaveLength(10);
    await expect(canvas.getByRole('table', { name: '一週客人' })).toHaveTextContent('24');
  },
};

const ages = [
  { age: '10–19', men: -12, women: 14 },
  { age: '20–29', men: -30, women: 28 },
  { age: '30–39', men: -22, women: 25 },
];
export const BackToBack: Story = {
  name: '背對背長條',
  render: () => (
    <BarChart
      stacked
      horizontal
      aria-label="各年齡人數"
      data={ages}
      x="age"
      format={{ signDisplay: 'never' }}
      series={[
        { key: 'men', label: '男' },
        { key: 'women', label: '女' },
      ]}
    />
  ),
};

export const Control: Story = {
  name: '管理圖',
  render: () => (
    <LineChart
      aria-label="每日重量"
      min={90}
      x="day"
      data={[101, 99, 103, 98, 107, 100].map((weight, i) => ({
        day: `${i + 1}`,
        weight,
        upper: 106,
        lower: 94,
      }))}
      series={[
        { key: 'weight', label: '重量', look: 'solid' },
        { key: 'upper', label: '上限', look: 'dashed' },
        { key: 'lower', label: '下限', look: 'dashed' },
      ]}
    />
  ),
};

export const WithTable: Story = {
  name: '圖表附資料表',
  render: () => (
    <>
      <BarChart
        aria-label="各年齡女生人數"
        data={ages}
        x="age"
        series={[{ key: 'women', label: '人數' }]}
      />
      <Table aria-label="各年齡人數">
        <TableHeader>
          <TableRow>
            <TableHead>年齡</TableHead>
            <TableHead>人數</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {ages.map((row) => (
            <TableRow key={row.age}>
              <TableCell>{row.age}</TableCell>
              <TableCell>{row.women}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </>
  ),
};

export const Arrow: Story = {
  name: '箭線圖（要徑）',
  render: () => (
    <Mermaid
      aria-label="箭線圖，要徑用粗線"
      code={`flowchart LR
  S((1)) ==>|A 3天| B((2))
  S -->|B 2天| C((3))
  B ==>|C 4天| D((4))
  C -->|D 1天| D
  D ==>|E 2天| E((5))`}
    />
  ),
};

export const Coloured: Story = {
  name: '流程圖上色',
  render: () => (
    <Mermaid
      aria-label="上色的流程圖"
      code={`flowchart LR
  A([開始]):::info --> B[通過]:::success --> C{待確認}:::warning --> D(退回):::error
  D --> E[自己指定的顏色]
  style E fill:#e8dcf5,stroke:#7a5aa8`}
    />
  ),
};
