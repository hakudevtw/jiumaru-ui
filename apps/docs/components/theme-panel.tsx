'use client';
import { CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import Link from 'next/link';
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Slider,
  Toggle,
  ToggleGroup,
  Separator,
} from '@jiumaru-ui/react';
import { useState, type CSSProperties } from 'react';
import { allFontsSheet } from '../lib/fonts';
import { oklch } from '../lib/oklch';
import { InlineCode } from './inline-code';
import { ThemeSamples } from './theme-samples';
import type { Lang } from '../lib/i18n';
import { CodeBlock } from './code-block';

const LIGHT = {
  '--sk-ink': '#111111',
  '--sk-on-ink': '#ffffff',
  '--sk-fill': '#e0e0e0',
  '--sk-highlight': '#ffd23f',
  '--sk-focus': '#6892ee',
  '--sk-bg': '#ffffff',
  '--sk-bad': '#c62a29',
  '--sk-success': '#55a17b',
  '--sk-warning': '#c1870a',
  '--sk-info': '#5897d5',
};
/** What each colour paints, so nobody has to guess from the variable name. */
const COLOR_USE: Record<keyof typeof LIGHT, Record<Lang, string>> = {
  '--sk-ink': { 'zh-Hant': '文字和線條', en: 'Text and lines', ja: '文字と線', ko: '글자와 선' },
  '--sk-on-ink': {
    'zh-Hant': '深色色塊上的字',
    en: 'Text on solid blocks',
    ja: '塗りの上の文字',
    ko: '진한 배경 위의 글자',
  },
  '--sk-fill': {
    'zh-Hant': '淺色底（按住、頭像）',
    en: 'Soft fill (pressed, avatar)',
    ja: '薄い塗り（押下、アバター）',
    ko: '연한 배경(눌린 상태, 아바타)',
  },
  '--sk-highlight': {
    'zh-Hant': '螢光筆（選中的分頁）',
    en: 'Highlighter (current tab)',
    ja: '蛍光ペン（選択中のタブ）',
    ko: '형광펜(선택한 탭)',
  },
  '--sk-focus': {
    'zh-Hant': '鍵盤 focus 框',
    en: 'Keyboard focus ring',
    ja: 'キーボードのフォーカス枠',
    ko: '키보드 포커스 테두리',
  },
  '--sk-bg': {
    'zh-Hant': '背景和浮出視窗',
    en: 'Page and popup background',
    ja: '背景とポップアップ',
    ko: '배경과 팝업',
  },
  '--sk-bad': {
    'zh-Hant': '危險、錯誤',
    en: 'Danger and errors',
    ja: '危険、エラー',
    ko: '위험, 오류',
  },
  '--sk-success': { 'zh-Hant': '成功', en: 'Success', ja: '成功', ko: '성공' },
  '--sk-warning': { 'zh-Hant': '警告', en: 'Warning', ja: '警告', ko: '경고' },
  '--sk-info': { 'zh-Hant': '資訊', en: 'Information', ja: 'お知らせ', ko: '정보' },
};
const DARK: typeof LIGHT = {
  '--sk-ink': '#ededed',
  '--sk-on-ink': '#121212',
  '--sk-fill': '#2d2d2d',
  '--sk-highlight': '#e0a800',
  '--sk-focus': '#6892ee',
  '--sk-bg': '#121212',
  '--sk-bad': '#c62a29',
  '--sk-success': '#5ba881',
  '--sk-warning': '#f7c965',
  '--sk-info': '#83b2e0',
};
const FONTS = {
  'LXGW WenKai': "'LXGW WenKai Mono TC', 'Kaiti TC', serif",
  'Shantell Sans': "'Shantell Sans', 'LXGW WenKai Mono TC', cursive",
  'Klee One': "'Klee One', 'LXGW WenKai Mono TC', serif",
  Gaegu: "'Gaegu', cursive",
  'Gowun Dodum': "'Gowun Dodum', sans-serif",
  System: 'system-ui, sans-serif',
};
type Font = keyof typeof FONTS;
// what each face asks Google Fonts for; System needs nothing
const GOOGLE: Partial<Record<Font, string>> = {
  'LXGW WenKai': 'LXGW+WenKai+Mono+TC:wght@400;700',
  'Shantell Sans': 'Shantell+Sans:wght@400;700',
  'Klee One': 'Klee+One:wght@400;600',
  Gaegu: 'Gaegu:wght@400;700',
  'Gowun Dodum': 'Gowun+Dodum',
};
// the title face tokens.css gives each language: from Google Fonts, or a file to declare
const HEADING: Partial<Record<Lang, { google?: string; face?: string }>> = {
  'zh-Hant': {
    face: `@font-face {
  font-family: 'ChenYuluoyan';
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/gh/Chenyu-otf/chenyuluoyan_thin@main/ChenYuluoyan-2.0-Thin.ttf');
}`,
  },
  ja: {
    face: `@font-face {
  font-family: 'HuiFont';
  font-display: swap;
  src: url('https://cdn.jsdelivr.net/npm/@fontpkg/hui-font@2.9.0/HuiFont.ttf');
}`,
  },
  ko: { google: 'Gamja+Flower' },
};
// the face and spacing tokens.css gives each language
/** The samples read in the site's own cut of WenKai, like the page around them. */
const sampleFace = (font: Font) =>
  font === 'LXGW WenKai' ? `'LXGW WenKai TC', ${FONTS[font]}` : FONTS[font];

const DEFAULTS: Record<Lang, { font: Font; spacing: number; name: string; sample: string }> = {
  'zh-Hant': { font: 'LXGW WenKai', spacing: 0.05, name: '中文', sample: '週末市集，下午兩點見' },
  en: {
    font: 'Shantell Sans',
    spacing: 0,
    name: 'English',
    sample: 'Weekend market, see you at two',
  },
  ja: { font: 'Klee One', spacing: 0.02, name: '日本語', sample: '週末の市場、午後二時に' },
  ko: { font: 'Gowun Dodum', spacing: 0, name: '한국어', sample: '주말 장터, 오후 두 시에 만나요' },
};
const CHOICES: Record<Lang, Font[]> = {
  'zh-Hant': ['LXGW WenKai', 'System'],
  en: ['Shantell Sans', 'LXGW WenKai', 'System'],
  ja: ['Klee One', 'LXGW WenKai', 'System'],
  ko: ['Gowun Dodum', 'Gaegu', 'System'],
};
// how tokens.css selects each language
const SELECTOR: Record<Lang, string> = {
  'zh-Hant': "[lang|='zh']",
  en: "[lang|='en']",
  ja: "[lang|='ja']",
  ko: "[lang|='ko']",
};
// the code dialog: only what changes with the settings, the rest is on the installation page
const OUTPUT = {
  'zh-Hant': [
    '語言與字型',
    '複製到你的專案',
    '把字型貼到 `<head>`',
    '把這段加進你的 CSS',
    '還沒裝套件？看開始使用',
    '取得程式碼',
    '字型',
    '關閉',
  ],
  en: [
    'Languages and fonts',
    'Copy into your project',
    'Paste the fonts into `<head>`',
    'Add this to your CSS',
    'Not installed yet? Getting started',
    'Get code',
    'Fonts',
    'Close',
  ],
  ja: [
    '言語とフォント',
    'プロジェクトにコピー',
    'フォントを `<head>` に貼る',
    'この CSS を追加する',
    'まだインストールしていなければ「はじめに」へ',
    'コードを取得',
    'フォント',
    '閉じる',
  ],
  ko: [
    '언어와 글꼴',
    '프로젝트에 복사',
    '글꼴을 `<head>`에 붙여 넣기',
    '이 CSS 추가하기',
    '아직 설치하지 않았다면 시작하기 보기',
    '코드 받기',
    '글꼴',
    '닫기',
  ],
};
const HEIGHT = 41;
const GROUPS = ['colors', 'fonts', 'shape'];
const TEXT = {
  'zh-Hant': ['顏色', '字距', '粗糙度', '控制項高度', '重設', '預覽', '形狀'],
  en: ['Colours', 'Letter spacing', 'Roughness', 'Control height', 'Reset', 'Preview', 'Shape'],
  ja: ['色', '字間', 'ラフさ', 'コントロールの高さ', 'リセット', 'プレビュー', '形'],
  ko: ['색상', '자간', '거칠기', '컨트롤 높이', '초기화', '미리보기', '모양'],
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
  // the colour whose value was just copied
  const [copiedVar, setCopiedVar] = useState('');
  // narrow screens: which group of settings is unfolded
  const [open, setOpen] = useState('');
  const [langs, setLangs] = useState<Lang[]>([lang]);
  // only the languages given another face than tokens.css gives them
  const [fonts, setFonts] = useState<Partial<Record<Lang, Font>>>({});
  const [spacing, setSpacing] = useState<number | null>(null);
  const [rough, setRough] = useState<1 | 2 | 3>(3);
  const [height, setHeight] = useState(HEIGHT);
  const [colorsT, spacingT, roughT, heightT, resetT, previewT, shapeT] = TEXT[lang];

  const [langsT, outputT, linkT, cssT, installT, getT, fontsT, closeT] = OUTPUT[lang];
  const faceOf = (l: Lang) => fonts[l] ?? DEFAULTS[l].font;
  const tracking = spacing !== null && {
    '--sk-letter-spacing': spacing ? `${spacing}em` : 'normal',
  };
  // the colour inputs speak hex; what is shown and copied is OKLCH, as in tokens.css
  const tokens = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, oklch(v)]));
  // a changed red colours its text too; untouched, the text keeps tokens.css's lighter one on dark
  if (colors['--sk-bad'] !== (isDark ? DARK : LIGHT)['--sk-bad'])
    tokens['--sk-bad-text'] = tokens['--sk-bad'];
  const vars = {
    ...tokens,
    '--sk-control-height': `${height}px`,
    ...(fonts[lang] && { '--sk-font': FONTS[faceOf(lang)] }),
    ...tracking,
  } as CSSProperties;
  const reset = (nextDark: boolean) => {
    setDark(nextDark);
    setColors(nextDark ? DARK : LIGHT);
    setFonts({});
    setSpacing(null);
    setRough(3);
    setHeight(HEIGHT);
  };
  const block = (selector: string, values: object) =>
    `${selector} {\n${Object.entries(values)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n')}\n}`;
  const css = [
    block(':root', { ...tokens, '--sk-control-height': `${height}px` }),
    // these outweigh the per-language defaults in tokens.css
    ...langs
      .filter((l) => faceOf(l) !== DEFAULTS[l].font)
      .map((l) => block(SELECTOR[l], { '--sk-font': FONTS[faceOf(l)] })),
    tracking ? block(':root,\n[lang]', tracking) : '',
    // roughness is an attribute, not a variable
    rough === 3 ? '' : `/* <html data-rough="${rough}"> */`,
  ]
    .filter(Boolean)
    .join('\n\n');
  const families = [
    ...new Set(langs.flatMap((l) => [GOOGLE[faceOf(l)], HEADING[l]?.google]).filter(Boolean)),
  ];
  const faces = langs.flatMap((l) => HEADING[l]?.face ?? []).join('\n');
  const sheet = `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&')}&display=swap"
/>`;
  const link = [families.length ? sheet : '', faces && `<style>\n${faces}\n</style>`]
    .filter(Boolean)
    .join('\n');

  return (
    // the variables apply to this whole page, controls and focus rings included
    <div
      className={`theme${isDark ? ' dark' : ''}`}
      data-rough={rough === 3 ? undefined : rough}
      style={vars}
    >
      {/* the other languages' faces, which the rest of the site leaves out */}
      <link rel="stylesheet" href={allFontsSheet} precedence="default" />
      <Separator orientation="vertical" className="theme__edge" aria-hidden="true" />
      <aside className="theme__side">
        <h1>{title}</h1>
        <p>
          <InlineCode text={text} />
        </p>
        <div className="row">
          <Button onClick={() => reset(false)}>{light}</Button>
          <Button onClick={() => reset(true)}>{dark}</Button>
          <Button variant="ghost" onClick={() => reset(isDark)}>
            {resetT}
          </Button>
        </div>
        <div className="playground__controls theme__dock">
          <div className="theme__bar">
            {/* narrow screens only */}
            <ToggleGroup
              aria-label={title}
              className="theme__tabs"
              value={[open]}
              onValueChange={([next]) => setOpen(next ?? '')}
            >
              {[colorsT, fontsT, shapeT].map((name, i) => (
                <Toggle key={name} value={GROUPS[i]} size="sm">
                  {name}
                </Toggle>
              ))}
            </ToggleGroup>
            <Dialog>
              <DialogTrigger render={<Button variant="primary" size="sm" />}>{getT}</DialogTrigger>
              <DialogContent className="theme__code" closeLabel={closeT}>
                <DialogTitle>{outputT}</DialogTitle>
                <div className="theme__code-body">
                  {link && (
                    <>
                      <p>
                        <InlineCode text={linkT} />
                      </p>
                      <CodeBlock code={link} label="html" copy={copy} copied={copied} />
                    </>
                  )}
                  <p>{cssT}</p>
                  <CodeBlock code={css} label="css" copy={copy} copied={copied} />
                  <p>
                    <Link href={`/${lang}/installation`}>{installT} →</Link>
                  </p>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          <div className="theme__group" data-open={open === 'colors' || undefined}>
            <span>{colorsT}</span>
            <div className="theme__colors">
              {Object.entries(colors).map(([k, v]) => (
                <div key={k} className="theme__color">
                  <span className="swatch" style={{ '--swatch': v } as CSSProperties}>
                    <input
                      type="color"
                      id={k}
                      value={v}
                      onChange={(e) => setColors({ ...colors, [k]: e.target.value })}
                    />
                  </span>
                  <label htmlFor={k}>
                    {COLOR_USE[k as keyof typeof LIGHT][lang]}
                    <code>{k}</code>
                  </label>
                  <Button
                    variant="ghost"
                    size="sm"
                    aria-label={`${copiedVar === k ? copied : copy} ${tokens[k]}`}
                    title={tokens[k]}
                    onClick={async () => {
                      await navigator.clipboard.writeText(tokens[k]);
                      setCopiedVar(k);
                      setTimeout(() => setCopiedVar(''), 1500);
                    }}
                  >
                    {copiedVar === k ? <CheckIcon /> : <CopyIcon />}
                  </Button>
                </div>
              ))}
            </div>
          </div>
          <div className="theme__group" data-open={open === 'fonts' || undefined}>
            <span>{langsT}</span>
            <div className="theme__langs">
              {(Object.keys(DEFAULTS) as Lang[]).map((l) => (
                <div key={l} className="theme__lang">
                  <label>
                    <Checkbox
                      checked={langs.includes(l)}
                      // at least one language stays on
                      disabled={langs.length === 1 && langs[0] === l}
                      onCheckedChange={(on) =>
                        setLangs((old) => (on ? [...old, l] : old.filter((x) => x !== l)))
                      }
                    />
                    {DEFAULTS[l].name}
                  </label>
                  {langs.includes(l) && (
                    <Select
                      value={faceOf(l)}
                      onValueChange={(face) => setFonts({ ...fonts, [l]: face as Font })}
                    >
                      <SelectTrigger aria-label={DEFAULTS[l].name} />
                      {/* the list opens outside this page's box, so it needs the variables too */}
                      <SelectContent className={isDark ? 'dark' : ''} style={vars}>
                        {CHOICES[l].map((face) => (
                          <SelectItem key={face} value={face}>
                            {face}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="theme__group" data-open={open === 'shape' || undefined}>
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
        </div>
      </aside>
      <div className="theme__main">
        <div className="theme__preview" role="group" aria-label={previewT}>
          <div className="theme__samples">
            {langs.map((l) => (
              <p
                key={l}
                lang={l}
                style={{ '--sk-font': sampleFace(faceOf(l)), ...tracking } as CSSProperties}
              >
                {DEFAULTS[l].sample}
              </p>
            ))}
          </div>
          <ThemeSamples lang={lang} />
        </div>
      </div>
    </div>
  );
}
