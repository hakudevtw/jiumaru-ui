import type { Lang } from './i18n';

/** One release, newest first. Its new components come from their `since` in components.ts. */
type Release = {
  version: string;
  date: string;
  /** Major changes, in words for the people using the library. */
  notes?: Record<Lang, string[]>;
};

export const RELEASES: Release[] = [
  {
    version: '0.1.1',
    date: '2026-12-31',
    notes: {
      'zh-Hant': [
        'Avatar 預設是圓形，原本的方形折角改用 `variant="sticker"`',
        '有設寬度的 Card 現在連內距一起算，手機上不再超出畫面',
        '手機上的 DatePicker、長按選單、分頁、側滑面板和 Meter 的修正',
      ],
      en: [
        'Avatar is a circle by default; the folded square is now `variant="sticker"`',
        'A width set on a Card now includes its padding, so it no longer overflows on a phone',
        'Fixes for DatePicker, the long-press menu, Tabs, Sheet and Meter',
      ],
      ja: [
        'Avatar は丸が標準に。角を折った四角は `variant="sticker"`',
        'Card に指定した幅は余白込みになり、スマホではみ出さなくなりました',
        'DatePicker、長押しメニュー、Tabs、Sheet、Meter の修正',
      ],
      ko: [
        'Avatar 는 원형이 기본. 모서리를 접은 사각형은 `variant="sticker"`',
        'Card 에 지정한 너비에 안쪽 여백이 포함되어 휴대폰에서 넘치지 않음',
        'DatePicker, 길게 누르기 메뉴, Tabs, Sheet, Meter 수정',
      ],
    },
  },
  {
    version: '0.1.0',
    date: '2026-12-31',
    notes: {
      'zh-Hant': ['第一版：手繪風格的 React 元件、圖表、icon 和 Mermaid 圖'],
      en: ['First release: hand-drawn React components, charts, icons and Mermaid diagrams'],
      ja: ['最初のバージョン：手描き風の React コンポーネント、グラフ、アイコン、Mermaid 図'],
      ko: ['첫 버전: 손그림 스타일의 React 컴포넌트, 차트, 아이콘, Mermaid 다이어그램'],
    },
  },
];

export const CHANGELOG: Record<
  Lang,
  { title: string; intro: string; empty: string; emptyText: string; added: string }
> = {
  'zh-Hant': {
    title: '更新紀錄',
    intro: '每一版的新元件和重大改動',
    empty: '第一版還沒發布',
    emptyText: '再等等 啾！',
    added: '新元件',
  },
  en: {
    title: 'Changelog',
    intro: 'New components and major changes in each release',
    empty: 'The first release isn’t out yet',
    emptyText: 'Chirp! Hang on a little',
    added: 'New components',
  },
  ja: {
    title: '更新履歴',
    intro: '各バージョンの新しいコンポーネントと大きな変更',
    empty: '最初のバージョンはまだだよ',
    emptyText: 'もう少し待っててね ちゅん！',
    added: '新しいコンポーネント',
  },
  ko: {
    title: '변경 기록',
    intro: '버전별 새 컴포넌트와 주요 변경 사항',
    empty: '첫 버전은 아직이야',
    emptyText: '조금만 기다려 줘 쮸!',
    added: '새 컴포넌트',
  },
};
