import type { Meta, StoryObj } from '@storybook/react-vite';
import { BarChart, DonutChart } from '@jiumaru-ui/chart';
import { Mermaid } from '@jiumaru-ui/mermaid';
import { say } from '../../docs/lib/demo-words';
import { STRINGS, type Lang } from '../../docs/lib/i18n';

const CUPS: [season: string, tea: number, coffee: number][] = [
  ['Spring', 86, 64],
  ['Summer', 132, 48],
  ['Autumn', 74, 91],
  ['Winter', 58, 120],
];
const COSTS: [item: string, cost: number][] = [
  ['Rent', 12000],
  ['Food', 7500],
  ['Transport', 4500],
  ['Fun', 3600],
  ['Other', 2400],
];

/** The two pictures on the docs site's home page: scripts/make-home-banner.mjs takes them from here. */
const meta = {
  title: 'Site/Home banner',
  parameters: { a11y: { test: 'off' } },
  argTypes: { lang: { control: 'inline-radio', options: ['zh-Hant', 'en', 'ja', 'ko'] } },
  args: { lang: 'zh-Hant' },
} satisfies Meta<{ lang: Lang }>;
export default meta;
type Story = StoryObj<{ lang: Lang }>;

export const Charts: Story = {
  render: ({ lang }) => {
    const w = say(lang);
    return (
      <div
        lang={lang}
        data-picture="charts"
        style={{ display: 'flex', gap: 24, alignItems: 'center', width: 520, height: 250 }}
      >
        {/* the names would be too small to read in the picture */}
        <style>{'.sk-pie__names { display: none }'}</style>
        <div style={{ flex: 1, minWidth: 0 }}>
          <BarChart
            aria-label={w('Cups sold each season')}
            data={CUPS.map(([season, tea, coffee]) => ({ season: w(season), tea, coffee }))}
            x="season"
            series={[
              { key: 'tea', label: w('Tea') },
              { key: 'coffee', label: w('Coffee') },
            ]}
            height={180}
          />
        </div>
        <DonutChart
          aria-label={w('Spending this month')}
          data={COSTS.map(([item, cost]) => ({ item: w(item), cost }))}
          name="item"
          value="cost"
          size={196}
        >
          <b>30,000</b>
          {w('Total')}
        </DonutChart>
      </div>
    );
  },
};

export const Diagram: Story = {
  render: ({ lang }) => {
    const { steps, answers, label } = STRINGS[lang].flow;
    return (
      <div
        lang={lang}
        data-picture="diagram"
        style={{ display: 'grid', alignItems: 'center', width: 640, height: 250 }}
      >
        <Mermaid
          aria-label={label}
          code={`flowchart LR
  A([${steps[0]}]) --> B{${steps[1]}}
  B -->|${answers[0]}| C[${steps[2]}]
  B -->|${answers[1]}| D[${steps[3]}]
  C ==> G((${steps[4]}))`}
        />
      </div>
    );
  },
};
