'use client';
import {
  Badge,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Input,
  Progress,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toggle,
  ToggleGroup,
} from '@tegaki-ui/react';
import { useState, type CSSProperties } from 'react';
import type { Lang } from '../lib/i18n';
import { CodeBlock } from './code-block';

const LIGHT = {
  '--sk-ink': '#111111',
  '--sk-on-ink': '#ffffff',
  '--sk-fill': '#e0e0e0',
  '--sk-focus': '#2563eb',
  '--sk-bg': '#ffffff',
};
const DARK: typeof LIGHT = {
  '--sk-ink': '#ededed',
  '--sk-on-ink': '#121212',
  '--sk-fill': '#2d2d2d',
  '--sk-focus': '#6ea8ff',
  '--sk-bg': '#121212',
};
const FONTS = {
  'LXGW WenKai': "'LXGW WenKai Mono TC', 'Kaiti TC', serif",
  'Shantell Sans': "'Shantell Sans', 'LXGW WenKai Mono TC', cursive",
  'Klee One': "'Klee One', 'LXGW WenKai Mono TC', serif",
  System: 'system-ui, sans-serif',
};
type Font = keyof typeof FONTS;
// what each face asks Google Fonts for; System needs nothing
const GOOGLE: Partial<Record<Font, string>> = {
  'LXGW WenKai': 'LXGW+WenKai+Mono+TC:wght@400;700',
  'Shantell Sans': 'Shantell+Sans:wght@400;700',
  'Klee One': 'Klee+One:wght@400;600',
};
// the face and spacing tokens.css gives each language
const DEFAULTS: Record<Lang, { font: Font; spacing: number; name: string; sample: string }> = {
  'zh-Hant': { font: 'LXGW WenKai', spacing: 0.05, name: '中文', sample: '週末市集，下午兩點見。' },
  en: {
    font: 'Shantell Sans',
    spacing: 0,
    name: 'English',
    sample: 'Weekend market, see you at two.',
  },
  ja: { font: 'Klee One', spacing: 0.02, name: '日本語', sample: '週末の市場、午後二時に。' },
};
const STEPS = {
  'zh-Hant': [
    '語言',
    '依語言',
    '照這三步做',
    '引入元件（CSS 會一起載入）',
    '把字型貼到 <head>',
    '把這段加進你的 CSS',
    '系統字型不用載入，這步可以跳過。',
  ],
  en: [
    'Languages',
    'By language',
    'Three steps to set up',
    'Import a component; its CSS comes with it',
    'Paste the fonts into <head>',
    'Add this to your CSS',
    'System fonts need no loading, so skip this step.',
  ],
  ja: [
    '言語',
    '言語ごと',
    '3 ステップで設定',
    'コンポーネントを読み込む（CSS も一緒に入ります）',
    'フォントを <head> に貼る',
    'この CSS を追加する',
    'システムフォントは読み込み不要です。',
  ],
};
const USE = `import { Button } from '@tegaki-ui/react';

<Button variant="primary">Save</Button>`;
const HEIGHT = 41;
const TEXT = {
  'zh-Hant': ['顏色', '字型', '字距', '粗糙度', '控制項高度', '重設', '預覽'],
  en: ['Colours', 'Font', 'Letter spacing', 'Roughness', 'Control height', 'Reset', 'Preview'],
  ja: ['色', 'フォント', '字間', 'ラフさ', 'コントロールの高さ', 'リセット', 'プレビュー'],
};

const first = (v: number | readonly number[]) => (typeof v === 'number' ? v : v[0]);

export function ThemePanel({
  lang,
  title,
  text,
  light,
  dark,
  copy,
  copied,
}: {
  lang: Lang;
  title: string;
  text: string;
  light: string;
  dark: string;
  copy: string;
  copied: string;
}) {
  const [colors, setColors] = useState(LIGHT);
  const [isDark, setDark] = useState(false);
  const [langs, setLangs] = useState<Lang[]>([lang]);
  // `auto` leaves tokens.css to pick a face for each language
  const [font, setFont] = useState<Font | 'auto'>('auto');
  const [spacing, setSpacing] = useState<number | null>(null);
  const [rough, setRough] = useState<1 | 2 | 3>(3);
  const [height, setHeight] = useState(HEIGHT);
  const [colorsT, fontT, spacingT, roughT, heightT, resetT, previewT] = TEXT[lang];

  const [langsT, autoT, stepsT, useT, linkT, cssT, noLinkT] = STEPS[lang];
  const type = {
    ...(font !== 'auto' && { '--sk-font': FONTS[font] }),
    ...(spacing !== null && { '--sk-letter-spacing': spacing ? `${spacing}em` : 'normal' }),
  };
  const vars = { ...colors, '--sk-control-height': `${height}px`, ...type };
  const reset = (nextDark: boolean) => {
    setDark(nextDark);
    setColors(nextDark ? DARK : LIGHT);
    setFont('auto');
    setSpacing(null);
    setRough(3);
    setHeight(HEIGHT);
  };
  const block = (selector: string, values: object) =>
    `${selector} {\n${Object.entries(values)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n')}\n}`;
  const css = [
    block(':root', { ...colors, '--sk-control-height': `${height}px` }),
    // [lang] outweighs the per-language defaults in tokens.css
    Object.keys(type).length ? block(':root,\n[lang]', type) : '',
    // roughness is an attribute, not a variable
    rough === 3 ? '' : `/* <html data-rough="${rough}"> */`,
  ]
    .filter(Boolean)
    .join('\n\n');
  const faces = font === 'auto' ? langs.map((l) => DEFAULTS[l].font) : [font];
  const families = faces.map((f) => GOOGLE[f]).filter(Boolean);
  const link = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap"
/>`;

  return (
    // the variables apply to this whole page, controls and focus rings included
    <div
      className={`theme${isDark ? ' dark' : ''}`}
      data-rough={rough === 3 ? undefined : rough}
      style={vars as CSSProperties}
    >
      <aside className="theme__side">
        <h1>{title}</h1>
        <p>{text}</p>
        <div className="row">
          <Button onClick={() => reset(false)}>{light}</Button>
          <Button onClick={() => reset(true)}>{dark}</Button>
          <Button variant="ghost" onClick={() => reset(isDark)}>
            {resetT}
          </Button>
        </div>
        {/* narrow screens: what you are changing stays in sight above the controls */}
        <div className="theme__peek" aria-hidden="true" inert>
          <Card>
            <Input aria-label="Email" placeholder={DEFAULTS[lang].sample} />
            <div className="row">
              <Checkbox defaultChecked aria-label="Remind me" />
              <Switch defaultChecked aria-label="Notify me" />
              <Button variant="primary">Join</Button>
              <Button>Later</Button>
            </div>
          </Card>
        </div>
        <div className="playground__controls">
          <span>{colorsT}</span>
          <div className="row">
            {Object.entries(colors).map(([k, v]) => (
              <label key={k} className="theme__color">
                <input
                  type="color"
                  value={v}
                  onChange={(e) => setColors({ ...colors, [k]: e.target.value })}
                />
                <code>{k}</code>
              </label>
            ))}
          </div>
          <span>{langsT}</span>
          <ToggleGroup
            aria-label={langsT}
            className="row"
            multiple
            value={langs}
            // at least one language stays on
            onValueChange={(next) => next.length && setLangs(next as Lang[])}
          >
            {(Object.keys(DEFAULTS) as Lang[]).map((l) => (
              <Toggle key={l} value={l} size="sm">
                {DEFAULTS[l].name}
              </Toggle>
            ))}
          </ToggleGroup>
          <span>{fontT}</span>
          <ToggleGroup
            aria-label={fontT}
            className="row"
            value={[font]}
            onValueChange={([next]) => next !== undefined && setFont(next as Font | 'auto')}
          >
            {['auto', ...Object.keys(FONTS)].map((name) => (
              <Toggle key={name} value={name} size="sm">
                {name === 'auto' ? autoT : name}
              </Toggle>
            ))}
          </ToggleGroup>
          <span>{spacingT}</span>
          <Slider
            aria-label={spacingT}
            min={0}
            max={0.15}
            step={0.01}
            value={spacing ?? DEFAULTS[lang].spacing}
            onValueChange={(v) => setSpacing(first(v))}
          />
          <span>{roughT}</span>
          <ToggleGroup
            aria-label={roughT}
            className="row"
            value={[String(rough)]}
            onValueChange={([next]) => next !== undefined && setRough(Number(next) as 1 | 2 | 3)}
          >
            {['1', '2', '3'].map((n) => (
              <Toggle key={n} value={n} size="sm">
                {n}
              </Toggle>
            ))}
          </ToggleGroup>
          <span>{heightT}</span>
          <Slider
            aria-label={heightT}
            min={38}
            max={48}
            value={height}
            onValueChange={(v) => setHeight(first(v))}
          />
        </div>
      </aside>
      <div className="theme__main">
        <div className="theme__preview" role="group" aria-label={previewT}>
          <div className="theme__samples">
            {langs.map((l) => (
              // each gets its own face, unless one face is forced on all
              <p key={l} lang={l} style={type as CSSProperties}>
                {DEFAULTS[l].sample}
              </p>
            ))}
          </div>
          <Card>
            <CardTitle>
              Weekend market <Badge>New</Badge>
            </CardTitle>
            <Input aria-label="Email" placeholder="you@example.com" />
            <div className="row">
              <Checkbox defaultChecked aria-label="Remind me" />
              <Switch defaultChecked aria-label="Notify me" />
              <Button variant="primary">Join</Button>
              <Button>Later</Button>
            </div>
          </Card>
          <Card>
            <Tabs defaultValue="all">
              <TabsList aria-label="Orders">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="sent">Sent</TabsTrigger>
              </TabsList>
              <TabsContent value="all">3 orders this week.</TabsContent>
              <TabsContent value="sent">1 order on its way.</TabsContent>
            </Tabs>
            <Progress value={60} aria-label="Packing" />
            <Slider defaultValue={40} aria-label="Volume" />
            <Textarea aria-label="Note" placeholder="Leave a note" />
          </Card>
        </div>
        <h2>{stepsT}</h2>
        <ol className="steps">
          <li>
            <strong>{useT}</strong>
            <CodeBlock code={USE} copy={copy} copied={copied} />
          </li>
          <li>
            <strong>{linkT}</strong>
            {families.length ? (
              <CodeBlock code={link} label="html" copy={copy} copied={copied} />
            ) : (
              <p>{noLinkT}</p>
            )}
          </li>
          <li>
            <strong>{cssT}</strong>
            <CodeBlock code={css} label="css" copy={copy} copied={copied} />
          </li>
        </ol>
      </div>
    </div>
  );
}
