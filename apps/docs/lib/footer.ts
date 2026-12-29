import type { Lang } from './i18n';

const zh = {
  intro: '手繪風格的 React 元件、圖表和 icon',
  explore: '逛逛',
  work: '喜歡我們的畫風嗎？',
  workText:
    '我們接網站、手繪元件、icon 和角色插畫\n想拿掉署名也歡迎寫信來問\n或是請我們喝杯咖啡 支持我們繼續畫～！',
  coffee: '請我們喝杯咖啡',
  drawings: '圖',
  code: '程式',
};

export const FOOTER: Record<Lang, typeof zh> = {
  'zh-Hant': zh,
  en: {
    intro: 'Hand-drawn style React components, charts and icons',
    explore: 'Explore',
    work: 'Like how we draw?',
    workText:
      'We make websites, drawn components, icons and characters\nWant the credit line gone? Write to us\nOr buy us a coffee to keep us drawing!',
    coffee: 'Buy us a coffee',
    drawings: 'Drawings by',
    code: 'Code by',
  },
  ja: {
    intro: '手描き風の React コンポーネント、グラフ、アイコン',
    explore: '見てまわる',
    work: 'この絵が好きですか？',
    workText:
      'サイト、手描きコンポーネント、アイコン、キャラクターを作ります\nクレジット表記を外したい方もメールでどうぞ\nコーヒー一杯の応援もうれしいです～！',
    coffee: 'コーヒーをおごる',
    drawings: 'イラスト',
    code: 'コード',
  },
  ko: {
    intro: '손그림 스타일의 React 컴포넌트, 차트, 아이콘',
    explore: '둘러보기',
    work: '그림이 마음에 드시나요?',
    workText:
      '웹사이트, 손그림 컴포넌트, 아이콘, 캐릭터를 만들어 드려요\n출처 표시를 빼고 싶을 때도 메일로 문의해 주세요\n커피 한 잔으로 응원해 주셔도 좋아요~!',
    coffee: '커피 한 잔 사주기',
    drawings: '그림',
    code: '코드',
  },
};
