import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Markdown } from '@jiumaru-ui/markdown';

/** A draft she has not seen. */
const meta = { title: '草稿 Draft markdown' } satisfies Meta;
export default meta;
type Story = StoryObj;

export const Sample: Story = {
  name: 'Markdown',
  render: () => (
    <Markdown>{`## 出貨清單

內文裡有 **粗體**、\`程式\` 和 [連結](https://example.com)。

> 易碎品請另外包

---

- [x] 貼紙
- [ ] 明信片

| 品項 | 數量 |
| ---- | ---- |
| 貼紙 | 2 |

\`\`\`
pnpm add @jiumaru-ui/react
\`\`\`

<img src=x onerror=alert(1)>`}</Markdown>
  ),
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.getByRole('table')).toBeInTheDocument();
    await expect(canvas.getAllByRole('checkbox')).toHaveLength(2);
    await expect(canvasElement.querySelector('img')).toBeNull();
  },
};
