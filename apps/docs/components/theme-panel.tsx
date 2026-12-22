'use client';
import {
  Badge,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Input,
  Slider,
  Switch,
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
// the face and spacing tokens.css gives each language
const DEFAULTS: Record<Lang, { font: keyof typeof FONTS; spacing: number }> = {
  'zh-Hant': { font: 'LXGW WenKai', spacing: 0.05 },
  en: { font: 'Shantell Sans', spacing: 0 },
  ja: { font: 'Klee One', spacing: 0.02 },
};
const HEIGHT = 41;
const TEXT = {
  'zh-Hant': ['顏色', '字型', '字距', '粗糙度', '控制項高度', '重設', '預覽'],
  en: ['Colours', 'Font', 'Letter spacing', 'Roughness', 'Control height', 'Reset', 'Preview'],
  ja: ['色', 'フォント', '字間', 'ラフさ', 'コントロールの高さ', 'リセット', 'プレビュー'],
};

const first = (v: number | readonly number[]) => (typeof v === 'number' ? v : v[0]);

export function ThemePanel({
  lang,
  light,
  dark,
  copy,
  copied,
}: {
  lang: Lang;
  light: string;
  dark: string;
  copy: string;
  copied: string;
}) {
  const [colors, setColors] = useState(LIGHT);
  const [isDark, setDark] = useState(false);
  const [font, setFont] = useState(DEFAULTS[lang].font);
  const [spacing, setSpacing] = useState(DEFAULTS[lang].spacing);
  const [rough, setRough] = useState<1 | 2 | 3>(3);
  const [height, setHeight] = useState(HEIGHT);
  const [colorsT, fontT, spacingT, roughT, heightT, resetT, previewT] = TEXT[lang];

  const vars = {
    ...colors,
    '--sk-font': FONTS[font],
    '--sk-letter-spacing': spacing ? `${spacing}em` : 'normal',
    '--sk-control-height': `${height}px`,
  };
  const reset = (nextDark: boolean) => {
    setDark(nextDark);
    setColors(nextDark ? DARK : LIGHT);
    setFont(DEFAULTS[lang].font);
    setSpacing(DEFAULTS[lang].spacing);
    setRough(3);
    setHeight(HEIGHT);
  };
  const css = `:root {\n${Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n')}\n}`;
  // roughness is an attribute, not a variable
  const code = rough === 3 ? css : `${css}\n\n/* <html data-rough="${rough}"> */`;

  return (
    <div className="theme">
      {/* the variables apply to this box only, so trying them leaves the page alone */}
      <div
        className={`theme__preview${isDark ? ' dark' : ''}`}
        data-rough={rough === 3 ? undefined : rough}
        style={vars as CSSProperties}
        role="group"
        aria-label={previewT}
      >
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
        <span>{fontT}</span>
        <ToggleGroup
          aria-label={fontT}
          className="row"
          value={[font]}
          onValueChange={([next]) => next !== undefined && setFont(next as keyof typeof FONTS)}
        >
          {Object.keys(FONTS).map((name) => (
            <Toggle key={name} value={name} size="sm">
              {name}
            </Toggle>
          ))}
        </ToggleGroup>
        <span>{spacingT}</span>
        <Slider
          aria-label={spacingT}
          min={0}
          max={0.15}
          step={0.01}
          value={spacing}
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
      <div className="row">
        <Button onClick={() => reset(false)}>{light}</Button>
        <Button onClick={() => reset(true)}>{dark}</Button>
        <Button variant="ghost" onClick={() => reset(isDark)}>
          {resetT}
        </Button>
      </div>
      <CodeBlock code={code} label="css" copy={copy} copied={copied} />
    </div>
  );
}
