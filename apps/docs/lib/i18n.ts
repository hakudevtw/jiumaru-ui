export const LANGS = ['zh-Hant', 'en', 'ja'] as const;
export type Lang = (typeof LANGS)[number];
export const LANG_NAMES: Record<Lang, string> = { 'zh-Hant': '中文', en: 'English', ja: '日本語' };
export const isLang = (value: string): value is Lang =>
  (LANGS as readonly string[]).includes(value);

const zh = {
  tagline: '手繪風格的 React 元件庫，建立在 Base UI 上。',
  status: '還沒有發布。圖是手繪原作，未經同意不可使用，也不可商用。',
  components: '元件',
  icons: 'Icon',
  groups: { forms: '表單', display: '顯示', navigation: '導覽', overlays: '彈出' },
  code: '程式碼',
  copy: '複製',
  copied: '已複製',
  styles: '需要的樣式',
  theme: '主題',
  light: '淺色',
  dark: '深色',
  copyCss: '複製 CSS',
  themeText: '顏色、字型、字距和尺寸都是 CSS 變數，在 :root 覆寫即可；深色模式加上 .dark。',
  fonts: '字型',
  fontsText:
    '套件不內含也不下載字型。建議中文用 LXGW WenKai Mono TC、日文用 Klee One、英文用 Shantell Sans，依 lang 屬性自動切換。',
  limits: '手繪做不到的地方',
  limitList: [
    '便利貼的粗糙度只有兩種圖，3 和 2 一樣。',
    '幽靈、連結按鈕沒有外框，看不出粗糙度差別。',
    '分隔線沒有粗糙度，只有實線、虛線、點線。',
    '滑桿只有水平方向。',
    '膠帶顏色固定。',
    '尺寸改太多時，線條會被拉伸變形。',
  ],
  iconCount: (n: number) => `${n} 個手繪 icon`,
  iconText: '大小跟著 font-size，顏色跟著 color。',
  search: '搜尋（英文名稱）',
  searchLabel: '搜尋 icon',
  noIcon: '沒有符合的 icon',
  weights: { thin: '細', regular: '一般', thick: '粗' },
  close: '關閉',
  download: '下載 SVG',
  usage: '用法',
};
export type Strings = typeof zh;

const en: Strings = {
  tagline: 'Hand-drawn React components, built on Base UI.',
  status:
    'Not released yet. The drawings are original art: no use without permission, no commercial use.',
  components: 'Components',
  icons: 'Icons',
  groups: { forms: 'Forms', display: 'Display', navigation: 'Navigation', overlays: 'Overlays' },
  code: 'Code',
  copy: 'Copy',
  copied: 'Copied',
  styles: 'Stylesheets',
  theme: 'Theme',
  light: 'Light',
  dark: 'Dark',
  copyCss: 'Copy CSS',
  themeText:
    'Colours, fonts, letter spacing and sizes are CSS variables: override them on :root. Add .dark for dark mode.',
  fonts: 'Fonts',
  fontsText:
    'No font is bundled or downloaded. We suggest LXGW WenKai Mono TC for Chinese, Klee One for Japanese and Shantell Sans for English; the lang attribute picks between them.',
  limits: 'What hand-drawn art cannot do',
  limitList: [
    'The sticky note has two outline drawings, so roughness 3 looks like 2.',
    'Ghost and link buttons have no outline, so roughness makes no difference.',
    'Separators have no roughness, only solid, dashed and dotted.',
    'The slider is horizontal only.',
    'Tape colours are fixed.',
    'Changing sizes a lot stretches and distorts the lines.',
  ],
  iconCount: (n) => `${n} hand-drawn icons`,
  iconText: 'Size follows font-size, colour follows color.',
  search: 'Search by name',
  searchLabel: 'Search icons',
  noIcon: 'No icon matches',
  weights: { thin: 'Thin', regular: 'Regular', thick: 'Thick' },
  close: 'Close',
  download: 'Download SVG',
  usage: 'Usage',
};

const ja: Strings = {
  tagline: 'Base UI で作った、手描き風の React コンポーネント。',
  status: 'まだ公開していません。絵は手描きのオリジナルです。無断使用と商用利用はできません。',
  components: 'コンポーネント',
  icons: 'アイコン',
  groups: {
    forms: 'フォーム',
    display: '表示',
    navigation: 'ナビゲーション',
    overlays: 'オーバーレイ',
  },
  code: 'コード',
  copy: 'コピー',
  copied: 'コピーしました',
  styles: '必要なスタイルシート',
  theme: 'テーマ',
  light: 'ライト',
  dark: 'ダーク',
  copyCss: 'CSS をコピー',
  themeText:
    '色、フォント、字間、サイズは CSS 変数です。:root で上書きできます。ダークモードは .dark を付けます。',
  fonts: 'フォント',
  fontsText:
    'フォントは同梱もダウンロードもしません。中国語は LXGW WenKai Mono TC、日本語は Klee One、英語は Shantell Sans がおすすめです。lang 属性で切り替わります。',
  limits: '手描きではできないこと',
  limitList: [
    '付箋の枠の絵は 2 種類なので、粗さ 3 は 2 と同じです。',
    'ゴーストとリンクのボタンは枠がないため、粗さは変わりません。',
    '区切り線に粗さはなく、実線、破線、点線だけです。',
    'スライダーは横方向のみです。',
    'テープの色は固定です。',
    'サイズを大きく変えると線が伸びて歪みます。',
  ],
  iconCount: (n) => `手描きアイコン ${n} 個`,
  iconText: '大きさは font-size、色は color に従います。',
  search: '英語名で検索',
  searchLabel: 'アイコンを検索',
  noIcon: '一致するアイコンがありません',
  weights: { thin: '細', regular: '標準', thick: '太' },
  close: '閉じる',
  download: 'SVG をダウンロード',
  usage: '使い方',
};

export const STRINGS: Record<Lang, Strings> = { 'zh-Hant': zh, en, ja };
