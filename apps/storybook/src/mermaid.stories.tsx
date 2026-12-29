import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, waitFor } from 'storybook/test';
import { Mermaid } from '@jiumaru-ui/mermaid';
// the docs site's samples, one for each kind drawn by hand
import { samples } from '../../docs/lib/mermaid-samples';

const flowchart = `flowchart TD
  A[下單] --> B{有貨}
  B -->|有| C[出貨]
  B -->|沒有| D[道歉]`;

const meta = { title: 'Mermaid' } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Flowchart: Story = {
  render: () => <Mermaid aria-label="下單流程" code={flowchart} />,
  play: async ({ canvasElement }) => {
    // the first diagram also loads Mermaid
    await waitFor(() => expect(canvasElement.querySelectorAll('[data-node]')).toHaveLength(4), {
      timeout: 20_000,
    });
    await waitFor(() => expect(canvasElement.querySelector('figure[aria-busy]')).toBeNull());
    await expect(canvasElement).toHaveTextContent('道歉');
  },
};

// every shape a box can have, and lines that meet each from above, from below and from the sides
const shapes = (way: string) => `flowchart ${way}
  A([開始]) --> B[/輸入訂單/]
  B --> C{有貨？}
  C -->|有| D{{準備材料}}
  C -->|沒有| E[\\通知補貨\\]
  D --> F@{ shape: doc, label: "列印收據" }
  F --> G[(存檔)]
  E --> H(改天再來)
  B --> I@{ shape: doc, label: "一張名字比較長的報告" }
  I --> J{{長一點的準備步驟}}
  class F success
  class D info
  class B warning`;

export const Shapes: Story = {
  name: '形狀',
  render: () => (
    <>
      <Mermaid aria-label="由上往下" code={shapes('TD')} />
      <Mermaid aria-label="由左往右" code={shapes('LR')} />
      <Mermaid
        aria-label="方塊圖"
        code={`block-beta
  columns 3
  A[/"輸入"/] B{{"準備"}} C[\\"輸出"\\]
  A --> B
  B --> C`}
      />
    </>
  ),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('figure[aria-busy]')).toBeNull(), {
      timeout: 20_000,
    });
    await expect(canvasElement.querySelectorAll('.sk-flow__node--document')).toHaveLength(4);
    await expect(canvasElement.querySelectorAll('.sk-flow__node--hexagon')).toHaveLength(5);
  },
};

export const EveryKind: Story = {
  // the pictures are drafts she has yet to go through, so only that each one draws is checked
  parameters: { a11y: { test: 'off' } },
  render: () => (
    <>
      {Object.entries(samples('zh-Hant', flowchart)).map(([name, code]) => (
        <Mermaid key={name} aria-label={name} code={code} />
      ))}
    </>
  ),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('figure[aria-busy]')).toBeNull(), {
      timeout: 30_000,
    });
    const failed = [...canvasElement.querySelectorAll('.sk-flow__error')].map(
      (error) => `${error.closest('figure')!.getAttribute('aria-label')}: ${error.textContent}`,
    );
    await expect(failed).toEqual([]);
  },
};

export const BadCode: Story = {
  render: () => <Mermaid aria-label="寫錯的圖" code="flowchart TD\n  A[沒有收尾" />,
  play: async ({ canvas }) => {
    await expect(await canvas.findByRole('alert', {}, { timeout: 20_000 })).toBeVisible();
  },
};
