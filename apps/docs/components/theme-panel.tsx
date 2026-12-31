'use client';
import { ArrowRightIcon, CheckIcon, CopyIcon } from '@jiumaru-ui/icons';
import Link from 'next/link';
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  Toggle,
  ToggleGroup,
  Separator,
} from '@jiumaru-ui/react';
import { useEffect, useState, type CSSProperties } from 'react';
import { allFontsSheet } from '../lib/fonts';
import { oklch } from '../lib/oklch';
import { InlineCode } from './inline-code';
import { ModeSwitch } from './mode-switch';
import { ThemeSamples } from './theme-samples';
import { copyText } from '../lib/copy';
import { isLang, type Lang } from '../lib/i18n';
import { readStored, store } from '../lib/storage';
import { CodeBlock } from './code-block';

const LIGHT = {
  '--sk-ink': '#111111',
  '--sk-on-ink': '#f5f5f5',
  '--sk-fill': '#e0e0e0',
  '--sk-highlight': '#ffd23f',
  '--sk-focus': '#6892ee',
  '--sk-bg': '#f5f5f5',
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
    ja: '濃い塗りの上の文字',
    ko: '진한 배경 위의 글자',
  },
  '--sk-fill': {
    'zh-Hant': '淺色底（按住、頭像）',
    en: 'Soft fill (pressed, avatar)',
    ja: '薄い塗り（押下、アバター）',
    ko: '연한 배경(눌린 상태, 아바타)',
  },
  '--sk-highlight': {
    'zh-Hant': '螢光筆（目前這頁）',
    en: 'Highlighter (current page)',
    ja: '蛍光ペン（現在のページ）',
    ko: '형광펜(현재 페이지)',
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
  '--sk-on-ink': '#1a1a1a',
  '--sk-fill': '#353535',
  '--sk-highlight': '#e0a800',
  '--sk-focus': '#6892ee',
  '--sk-bg': '#1a1a1a',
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
  ja: { google: 'Yusei+Magic' },
  ko: { google: 'Gamja+Flower' },
};
// the face tokens.css gives each language
const DEFAULTS: Record<Lang, { font: Font; name: string }> = {
  'zh-Hant': { font: 'LXGW WenKai', name: '中文' },
  en: { font: 'Shantell Sans', name: 'English' },
  ja: { font: 'Klee One', name: '日本語' },
  ko: { font: 'Gowun Dodum', name: '한국어' },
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
    '你的網站有哪些語言？各用什麼內文字型？',
    '複製到你的專案',
    '把字型貼到 `<head>`',
    '把這段加進你的 CSS',
    '還沒裝套件？看開始使用',
    '取得程式碼',
    '內文字型',
    '關閉',
    '不使用',
    '分享這個主題',
  ],
  en: [
    'Which languages is your site in, and with what body font?',
    'Copy into your project',
    'Paste the fonts into `<head>`',
    'Add this to your CSS',
    'Not installed yet? Getting started',
    'Get code',
    'Body font',
    'Close',
    'Not used',
    'Share this theme',
  ],
  ja: [
    'サイトで使う言語と本文フォントは？',
    'プロジェクトにコピー',
    'フォントを `<head>` に貼る',
    'この CSS を追加する',
    'まだインストールしていなければ「はじめに」へ',
    'コードを取得',
    '本文フォント',
    '閉じる',
    '使わない',
    'このテーマを共有',
  ],
  ko: [
    '사이트에서 쓰는 언어와 본문 글꼴은?',
    '프로젝트에 복사',
    '글꼴을 `<head>`에 붙여 넣기',
    '이 CSS 추가하기',
    '아직 설치 전이라면 ‘시작하기’ 참고',
    '코드 받기',
    '본문 글꼴',
    '닫기',
    '사용 안 함',
    '이 테마 공유',
  ],
};
const GROUPS = ['rough', 'fonts', 'colors'];
const RESET = {
  'zh-Hant': ['要全部重設嗎？', '粗糙度、語言、字型和顏色都會回到預設', '取消'],
  en: [
    'Reset everything?',
    'Roughness, languages, fonts and colours go back to the defaults',
    'Cancel',
  ],
  ja: ['すべてリセットしますか？', 'ラフさ、言語、フォント、色が初期設定に戻ります', 'キャンセル'],
  ko: ['모두 초기화할까요?', '거칠기, 언어, 글꼴, 색상이 기본값으로 돌아갑니다', '취소'],
};
const TEXT = {
  'zh-Hant': ['顏色', '粗糙度', '全部重設', '預覽'],
  en: ['Colours', 'Roughness', 'Reset all', 'Preview'],
  ja: ['色', 'ラフさ', 'すべてリセット', 'プレビュー'],
  ko: ['색상', '거칠기', '모두 초기화', '미리보기'],
};

const SAVED = 'theme-editor';
type Palettes = { light: typeof LIGHT; dark: typeof DARK };
type Settings = {
  palettes: Palettes;
  langs: Lang[];
  fonts: Partial<Record<Lang, Font>>;
  rough: 1 | 2 | 3;
};

/** Only what differs from the defaults, so a default changed later still reaches everyone. */
function pack({ palettes, langs, fonts, rough }: Settings, lang: Lang) {
  const changed = (now: typeof LIGHT, before: typeof LIGHT) =>
    Object.fromEntries(
      Object.entries(now).filter(([name, value]) => value !== before[name as keyof typeof LIGHT]),
    );
  const light = changed(palettes.light, LIGHT);
  const dark = changed(palettes.dark, DARK);
  const kept = {
    ...(Object.keys(light).length && { light }),
    ...(Object.keys(dark).length && { dark }),
    ...((langs.length !== 1 || langs[0] !== lang) && { langs }),
    ...(Object.keys(fonts).length && { fonts }),
    ...(rough !== 3 && { rough }),
  };
  return JSON.stringify(kept);
}

/** A shared link's settings become the saved ones, and leave the address. */
function takeShared() {
  const url = new URL(location.href);
  const shared = url.searchParams.get('theme');
  if (shared === null) return;
  store(SAVED, shared);
  url.searchParams.delete('theme');
  history.replaceState(history.state, '', url);
}

/** What was saved, leaving out anything this version of the page does not know. */
function load(lang: Lang): Settings {
  let saved: Record<string, unknown> = {};
  try {
    saved = Object(JSON.parse(readStored(SAVED) ?? '{}'));
  } catch {
    // not ours: start from the defaults
  }
  const colours = (before: typeof LIGHT, own: unknown) => ({
    ...before,
    ...Object.fromEntries(
      Object.entries(Object(own)).filter(
        ([name, value]) => Object.hasOwn(before, name) && /^#[\da-f]{6}$/i.test(String(value)),
      ),
    ),
  });
  const langs = Array.isArray(saved.langs)
    ? saved.langs.filter((l): l is Lang => isLang(String(l)))
    : [];
  const fonts = Object.fromEntries(
    Object.entries(Object(saved.fonts)).filter(
      ([l, face]) => isLang(l) && CHOICES[l].includes(face as Font),
    ),
  );
  return {
    palettes: { light: colours(LIGHT, saved.light), dark: colours(DARK, saved.dark) },
    langs: langs.length ? langs : [lang],
    fonts,
    rough: saved.rough === 1 || saved.rough === 2 ? saved.rough : 3,
  };
}

/** Copies one colour. */
function CopyColor({
  name,
  value,
  copy,
  copied,
}: {
  name: string;
  value: string;
  copy: string;
  copied: string;
}) {
  const [done, setDone] = useState(false);
  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={done ? `${copied} ${name}` : `${copy} ${name} ${value}`}
      title={value}
      onClick={async ({ currentTarget }) => {
        if (!(await copyText(value, currentTarget.previousElementSibling!))) return;
        setDone(true);
        setTimeout(() => setDone(false), 1500);
      }}
    >
      {done ? <CheckIcon /> : <CopyIcon />}
    </Button>
  );
}

export function ThemePanel({
  lang,
  title,
  text,
  dark,
  copy,
  copied,
}: {
  lang: Lang;
  title: string;
  text: string;
  dark: string;
  copy: string;
  copied: string;
}) {
  // unknown until mounted: till then the page keeps the site's colours, so a dark site never
  // gets a light flash
  const [isDark, setDark] = useState<boolean>();
  // start in the site's mode and follow its switch; the one here then previews the other
  useEffect(() => {
    const root = document.documentElement;
    const follow = () => setDark(root.classList.contains('dark'));
    follow();
    const observer = new MutationObserver(follow);
    observer.observe(root, { attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);
  // each mode keeps its own changes, so the switch loses nothing
  const [palettes, setPalettes] = useState({ light: LIGHT, dark: DARK });
  const mode = isDark ? 'dark' : 'light';
  const colors = palettes[mode];
  // narrow screens: which group of settings is unfolded
  const [open, setOpen] = useState('');
  // a press anywhere else folds it back; a choice list opened from it lies outside, in a portal
  useEffect(() => {
    if (!open) return;
    const press = (event: MouseEvent) => {
      if (!(event.target as Element).closest('.theme__dock, [data-base-ui-portal]')) setOpen('');
    };
    document.addEventListener('click', press);
    return () => document.removeEventListener('click', press);
  }, [open]);
  const [langs, setLangs] = useState<Lang[]>([lang]);
  // only the languages given another face than tokens.css gives them
  const [fonts, setFonts] = useState<Partial<Record<Lang, Font>>>({});
  const [rough, setRough] = useState<1 | 2 | 3>(3);
  // what was set here last time; known only in the browser, so after the first render
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    takeShared();
    const last = load(lang);
    setPalettes(last.palettes);
    setLangs(last.langs);
    setFonts(last.fonts);
    setRough(last.rough);
    setLoaded(true);
  }, [lang]);
  useEffect(() => {
    if (!loaded) return;
    const packed = pack({ palettes, langs, fonts, rough }, lang);
    store(SAVED, packed === '{}' ? null : packed);
  }, [loaded, palettes, langs, fonts, rough, lang]);
  const [colorsT, roughT, resetT, previewT] = TEXT[lang];
  const [resetTitleT, resetTextT, cancelT] = RESET[lang];

  const [askT, outputT, linkT, cssT, installT, getT, fontsT, closeT, unusedT, shareT] =
    OUTPUT[lang];
  const faceOf = (l: Lang) => fonts[l] ?? DEFAULTS[l].font;
  // the colour inputs speak hex; what is shown and copied is OKLCH, as in tokens.css
  const tokens = Object.fromEntries(Object.entries(colors).map(([k, v]) => [k, oklch(v)]));
  // a changed red or blue colours its text too; untouched, the text keeps tokens.css's clearer one
  for (const name of ['--sk-bad', '--sk-info'] as const)
    if (colors[name] !== (isDark ? DARK : LIGHT)[name]) tokens[`${name}-text`] = tokens[name];
  const vars = {
    ...(isDark !== undefined && tokens),
    ...(fonts[lang] && { '--sk-font': FONTS[faceOf(lang)] }),
  } as CSSProperties;
  const reset = () => {
    setPalettes({ light: LIGHT, dark: DARK });
    setLangs([lang]);
    setFonts({});
    setRough(3);
  };
  const block = (selector: string, values: object) =>
    `${selector} {\n${Object.entries(values)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n')}\n}`;
  const css = [
    block(':root', tokens),
    // these outweigh the per-language defaults in tokens.css
    ...langs
      .filter((l) => faceOf(l) !== DEFAULTS[l].font)
      .map((l) => block(SELECTOR[l], { '--sk-font': FONTS[faceOf(l)] })),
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

  // in the browser only; the dialog that shows it opens after mount
  const share = loaded
    ? `${location.origin}${location.pathname}?${new URLSearchParams({
        theme: pack({ palettes, langs, fonts, rough }, lang),
      })}`
    : '';

  return (
    <>
      <div className="theme">
        {/* the other languages' faces, which the rest of the site leaves out */}
        <link rel="stylesheet" href={allFontsSheet} precedence="default" />
        <Separator orientation="vertical" className="theme__edge" aria-hidden="true" />
        <aside className="theme__side">
          <div className="theme__settings">
            <div className="theme__head">
              <h1>{title}</h1>
              <ModeSwitch dark={isDark ?? false} onChange={setDark} label={dark} />
            </div>
            <p>
              <InlineCode text={text} />
            </p>
            <div className="playground__controls theme__dock">
              <div className="theme__bar">
                {/* narrow screens only */}
                <ToggleGroup
                  aria-label={title}
                  className="theme__tabs"
                  value={[open]}
                  onValueChange={([next]) => setOpen(next ?? '')}
                >
                  {[roughT, fontsT, colorsT].map((name, i) => (
                    <Toggle key={name} value={GROUPS[i]} size="sm">
                      {name}
                    </Toggle>
                  ))}
                </ToggleGroup>
                <div className="theme__buttons">
                  <AlertDialog>
                    {/* red in the bar of a narrow screen; on top of the settings it would outshine the code */}
                    <AlertDialogTrigger render={<Button size="sm" className="theme__reset" />}>
                      {resetT}
                    </AlertDialogTrigger>
                    <AlertDialogTrigger
                      render={
                        <Button variant="destructive" size="sm" className="theme__reset--narrow" />
                      }
                    >
                      {resetT}
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogTitle>{resetTitleT}</AlertDialogTitle>
                      <AlertDialogDescription>{resetTextT}</AlertDialogDescription>
                      <AlertDialogFooter>
                        <AlertDialogClose render={<Button />}>{cancelT}</AlertDialogClose>
                        <AlertDialogClose render={<Button variant="destructive" />} onClick={reset}>
                          {resetT}
                        </AlertDialogClose>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  <Dialog>
                    <DialogTrigger render={<Button variant="primary" size="sm" />}>
                      {getT}
                    </DialogTrigger>
                    <DialogContent className="theme__code" closeLabel={closeT}>
                      <DialogTitle>{outputT}</DialogTitle>
                      <div className="theme__code-body">
                        {/* decides which fonts the code below loads */}
                        <p id="theme-langs">{askT}</p>
                        <div className="theme__langs" role="group" aria-labelledby="theme-langs">
                          {(Object.keys(DEFAULTS) as Lang[]).map((l) => (
                            <div key={l}>
                              <label htmlFor={`font-${l}`}>{DEFAULTS[l].name}</label>
                              <Select
                                items={{ none: unusedT }}
                                value={langs.includes(l) ? faceOf(l) : 'none'}
                                onValueChange={(face) => {
                                  if (face === 'none') {
                                    setLangs((old) => old.filter((x) => x !== l));
                                    return;
                                  }
                                  setFonts({ ...fonts, [l]: face as Font });
                                  setLangs((old) => (old.includes(l) ? old : [...old, l]));
                                }}
                              >
                                <SelectTrigger id={`font-${l}`} />
                                <SelectContent>
                                  {CHOICES[l].map((face) => (
                                    <SelectItem key={face} value={face}>
                                      {face}
                                    </SelectItem>
                                  ))}
                                  {/* at least one language stays on */}
                                  <SelectItem
                                    value="none"
                                    disabled={langs.length === 1 && langs[0] === l}
                                  >
                                    {unusedT}
                                  </SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          ))}
                        </div>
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
                        <p>{shareT}</p>
                        <CodeBlock code={share} label="url" copy={copy} copied={copied} />
                        <p>
                          <Link href={`/${lang}/installation`}>
                            {installT}
                            <ArrowRightIcon className="external" />
                          </Link>
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
              <div className="theme__group" data-open={open === 'rough' || undefined}>
                <span>{roughT}</span>
                <ToggleGroup
                  aria-label={roughT}
                  className="row"
                  value={[String(rough)]}
                  onValueChange={([next]) =>
                    next !== undefined && setRough(Number(next) as 1 | 2 | 3)
                  }
                >
                  {['1', '2', '3'].map((n) => (
                    <Toggle key={n} value={n} size="sm">
                      {n}
                    </Toggle>
                  ))}
                </ToggleGroup>
              </div>
              <div className="theme__group" data-open={open === 'fonts' || undefined}>
                <span>{fontsT}</span>
                {/* the face of the language the page is in; the header switches it */}
                <Select
                  value={faceOf(lang)}
                  onValueChange={(face) => {
                    setFonts({ ...fonts, [lang]: face as Font });
                    // a chosen face belongs in the code
                    setLangs((old) => (old.includes(lang) ? old : [...old, lang]));
                  }}
                >
                  <SelectTrigger aria-label={fontsT} />
                  <SelectContent>
                    {CHOICES[lang].map((face) => (
                      <SelectItem key={face} value={face}>
                        {face}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
                          onChange={(e) =>
                            setPalettes({ ...palettes, [mode]: { ...colors, [k]: e.target.value } })
                          }
                        />
                        {/* its focus frame */}
                        <i aria-hidden="true" />
                      </span>
                      <label htmlFor={k}>
                        {COLOR_USE[k as keyof typeof LIGHT][lang]}
                        <code>{k}</code>
                      </label>
                      <CopyColor
                        name={COLOR_USE[k as keyof typeof LIGHT][lang]}
                        value={tokens[k]}
                        copy={copy}
                        copied={copied}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </aside>
        {/* only what is being looked at changes: the settings stay readable whatever is chosen */}
        <div
          className={`theme__main${isDark ? ' dark' : ''}`}
          data-rough={rough === 3 ? undefined : rough}
          style={vars}
        >
          <div className="theme__preview" role="group" aria-label={previewT}>
            <ThemeSamples lang={lang} />
          </div>
        </div>
      </div>
    </>
  );
}
