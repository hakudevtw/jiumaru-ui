import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect } from 'storybook/test';
import { Button, Card, CardDescription, CardTitle, Input, Label } from '@jiumaru-ui/react';

const meta = { title: 'Fonts' } satisfies Meta;
export default meta;

type Story = StoryObj;

const samples = [
  ['zh-Hant', '中文', '週末市集', '星期六下午兩點，公園東側入口。', '電子郵件', '送出訂單'],
  ['ja', '日本語', '週末マーケット', '土曜日の午後二時、公園の東口。', 'メール', '注文する'],
  [
    'en',
    'English',
    'Weekend market',
    'Saturday 2pm, at the east gate. $12',
    'Email',
    'Place order',
  ],
] as const;

/** What each `lang` picks up from tokens.css. */
export const ByLanguage: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360, padding: 16 }}>
      {samples.map(([lang, name, title, text, label, action]) => (
        <section key={lang} lang={lang} style={{ display: 'grid', gap: 12 }}>
          <small>{name}</small>
          <Card>
            <CardTitle>{title}</CardTitle>
            <CardDescription>{text}</CardDescription>
          </Card>
          <Label htmlFor={lang}>{label}</Label>
          <Input id={lang} placeholder="hello@example.com" />
          <Button>{action}</Button>
        </section>
      ))}
    </div>
  ),
  // buttons and inputs do not inherit letter-spacing, so each component has to set it
  play: async ({ canvasElement }) => {
    for (const [lang, spacing] of [
      ['zh-Hant', 0.05],
      ['ja', 0.02],
      ['en', 0],
    ] as const) {
      for (const el of canvasElement.querySelectorAll(
        `section[lang="${lang}"] :is(button, input)`,
      )) {
        const { letterSpacing, fontSize } = getComputedStyle(el);
        await expect(parseFloat(letterSpacing) || 0).toBeCloseTo(spacing * parseFloat(fontSize));
      }
    }
  },
};

/** The English faces that were considered. */
export const EnglishCandidates: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20, padding: 16 }}>
      {['Shantell Sans', 'Patrick Hand', 'Kalam', 'LXGW WenKai Mono TC'].map((face) => (
        <div key={face} style={{ ['--sk-font' as string]: `'${face}'` }}>
          <small>{face}</small>
          <Card>
            <CardTitle>Weekend market</CardTitle>
            <CardDescription>
              Saturday 2pm, at the east gate. Illustrations &amp; tapes, $12. Il1 O0
            </CardDescription>
          </Card>
        </div>
      ))}
    </div>
  ),
};
