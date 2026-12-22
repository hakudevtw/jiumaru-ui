import type { Lang } from './i18n';

export const GROUPS = ['forms', 'display', 'navigation', 'overlays'] as const;
export type Group = (typeof GROUPS)[number];

export type Component = {
  slug: string;
  name: string;
  group: Group;
  text: Record<Lang, string>;
};

export const COMPONENTS: Component[] = [
  {
    slug: 'button',
    name: 'Button',
    group: 'forms',
    text: {
      'zh-Hant': '按鈕，六種樣式、三種大小、載入中。',
      en: 'Six looks, three sizes, and a loading state.',
      ja: '6 種類の見た目、3 サイズ、読み込み中の状態。',
    },
  },
  {
    slug: 'field',
    name: 'Field / Form',
    group: 'forms',
    text: {
      'zh-Hant': '表單欄位、說明與錯誤訊息。',
      en: 'Fields with labels, help text and errors.',
      ja: 'ラベル、説明、エラーを持つ入力欄。',
    },
  },
  {
    slug: 'input',
    name: 'Input',
    group: 'forms',
    text: {
      'zh-Hant': '單行輸入框。',
      en: 'A single line of text.',
      ja: '1 行の入力欄。',
    },
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    group: 'forms',
    text: {
      'zh-Hant': '多行輸入框，隨內容長高。',
      en: 'Multi-line text that grows as you type.',
      ja: '入力に合わせて伸びる複数行の入力欄。',
    },
  },
  {
    slug: 'select',
    name: 'Select',
    group: 'forms',
    text: {
      'zh-Hant': '下拉單選。',
      en: 'Pick one from a list.',
      ja: 'リストから 1 つ選ぶ。',
    },
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    group: 'forms',
    text: {
      'zh-Hant': '可以打字搜尋的下拉選單。',
      en: 'A list you can search by typing.',
      ja: '入力して絞り込めるリスト。',
    },
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    group: 'forms',
    text: {
      'zh-Hant': '勾選框，含部分勾選。',
      en: 'On, off, or partly on.',
      ja: 'オン、オフ、一部選択。',
    },
  },
  {
    slug: 'radio',
    name: 'Radio',
    group: 'forms',
    text: {
      'zh-Hant': '單選鈕。',
      en: 'One choice out of a few.',
      ja: '少数の選択肢から 1 つ。',
    },
  },
  {
    slug: 'switch',
    name: 'Switch',
    group: 'forms',
    text: {
      'zh-Hant': '開關。',
      en: 'Turns one setting on or off.',
      ja: '設定のオン・オフ。',
    },
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'forms',
    text: {
      'zh-Hant': '單頭或雙頭滑桿。',
      en: 'One thumb, or two for a range.',
      ja: '1 つまみ、または範囲指定の 2 つまみ。',
    },
  },
  {
    slug: 'toggle',
    name: 'Toggle',
    group: 'forms',
    text: {
      'zh-Hant': '按下去會停住的按鈕。',
      en: 'Buttons that stay pressed.',
      ja: '押した状態を保つボタン。',
    },
  },
  {
    slug: 'card',
    name: 'Card',
    group: 'display',
    text: {
      'zh-Hant': '手繪外框的卡片。',
      en: 'A hand-drawn frame for content.',
      ja: '手描きの枠のカード。',
    },
  },
  {
    slug: 'sticky-note',
    name: 'Sticky Note',
    group: 'display',
    text: {
      'zh-Hant': '便利貼。',
      en: 'A note with a folded corner.',
      ja: '角が折れた付箋。',
    },
  },
  {
    slug: 'tape',
    name: 'Tape',
    group: 'display',
    text: {
      'zh-Hant': '貼在任何元件上的膠帶。',
      en: 'Tape to stick on anything.',
      ja: 'どこにでも貼れるテープ。',
    },
  },
  {
    slug: 'badge',
    name: 'Badge',
    group: 'display',
    text: {
      'zh-Hant': '標籤。',
      en: 'A small tag.',
      ja: '小さなタグ。',
    },
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    group: 'display',
    text: {
      'zh-Hant': '頭像。',
      en: 'A picture or an initial.',
      ja: '画像またはイニシャル。',
    },
  },
  {
    slug: 'separator',
    name: 'Separator',
    group: 'display',
    text: {
      'zh-Hant': '分隔線：實線、虛線、點線。',
      en: 'Solid, dashed or dotted lines.',
      ja: '実線、破線、点線の区切り。',
    },
  },
  {
    slug: 'skeleton',
    name: 'Skeleton',
    group: 'display',
    text: {
      'zh-Hant': '載入中的佔位塊。',
      en: 'A placeholder while loading.',
      ja: '読み込み中のプレースホルダー。',
    },
  },
  {
    slug: 'progress',
    name: 'Progress',
    group: 'display',
    text: {
      'zh-Hant': '進度條。',
      en: 'How far along something is.',
      ja: '進み具合を表示する。',
    },
  },
  {
    slug: 'table',
    name: 'Table',
    group: 'display',
    text: {
      'zh-Hant': '表格，太寬時在框內捲動。',
      en: 'Scrolls inside its frame when wide.',
      ja: '幅が広いときは枠内でスクロール。',
    },
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    group: 'navigation',
    text: {
      'zh-Hant': '頁籤，選中的用螢光筆標示。',
      en: 'The active tab is marked with a highlighter.',
      ja: '選択中のタブは蛍光ペンで示す。',
    },
  },
  {
    slug: 'accordion',
    name: 'Accordion',
    group: 'navigation',
    text: {
      'zh-Hant': '可展開的段落。',
      en: 'Sections that open and close.',
      ja: '開閉できるセクション。',
    },
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    group: 'navigation',
    text: {
      'zh-Hant': '目前位置。',
      en: 'Where you are.',
      ja: '現在位置の表示。',
    },
  },
  {
    slug: 'pagination',
    name: 'Pagination',
    group: 'navigation',
    text: {
      'zh-Hant': '分頁。',
      en: 'Move between pages.',
      ja: 'ページの移動。',
    },
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    group: 'overlays',
    text: {
      'zh-Hant': '對話框。',
      en: 'A window over the page.',
      ja: 'ページの上に開くウィンドウ。',
    },
  },
  {
    slug: 'alert-dialog',
    name: 'Alert Dialog',
    group: 'overlays',
    text: {
      'zh-Hant': '需要確認的對話框。',
      en: 'Asks before something irreversible.',
      ja: '取り消せない操作の前の確認。',
    },
  },
  {
    slug: 'sheet',
    name: 'Sheet',
    group: 'overlays',
    text: {
      'zh-Hant': '從左右滑出的面板。',
      en: 'A panel from the left or right.',
      ja: '左右から出るパネル。',
    },
  },
  {
    slug: 'drawer',
    name: 'Drawer',
    group: 'overlays',
    text: {
      'zh-Hant': '從底部拉出、可往下拖關閉。',
      en: 'Comes up from the bottom; drag to close.',
      ja: '下から出て、ドラッグで閉じる。',
    },
  },
  {
    slug: 'popover',
    name: 'Popover',
    group: 'overlays',
    text: {
      'zh-Hant': '點擊後的彈出框。',
      en: 'A small panel opened by a press.',
      ja: '押すと開く小さなパネル。',
    },
  },
  {
    slug: 'hover-card',
    name: 'Hover Card',
    group: 'overlays',
    text: {
      'zh-Hant': '滑過時的小卡。觸控裝置沒有滑過。',
      en: 'Preview on hover. Touch screens have no hover.',
      ja: 'ホバーで表示。タッチ端末にはホバーがない。',
    },
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    group: 'overlays',
    text: {
      'zh-Hant': '提示泡泡。觸控裝置沒有滑過。',
      en: 'A hint on hover. Touch screens have no hover.',
      ja: 'ホバーで出るヒント。タッチ端末にはホバーがない。',
    },
  },
  {
    slug: 'dropdown-menu',
    name: 'Dropdown Menu',
    group: 'overlays',
    text: {
      'zh-Hant': '下拉選單，含勾選、單選與子選單。',
      en: 'With checkboxes, radios and submenus.',
      ja: 'チェック、ラジオ、サブメニューに対応。',
    },
  },
  {
    slug: 'context-menu',
    name: 'Context Menu',
    group: 'overlays',
    text: {
      'zh-Hant': '右鍵選單。',
      en: 'The menu on right-click.',
      ja: '右クリックメニュー。',
    },
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'overlays',
    text: {
      'zh-Hant': '通知，可堆疊、可滑掉。',
      en: 'Stacked notices you can swipe away.',
      ja: '重なって表示され、スワイプで消せる通知。',
    },
  },
];
